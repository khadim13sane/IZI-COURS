export const LESSONS_TLE_PC_PART2 = [
  {
    id: 'tle-pc-16-alcools',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Les alcools',
    subtitle: 'Classes d’alcools, nomenclature, hydratation d’alcènes, oxydation ménagée et estérification',
    duration: '50 min',
    difficulty: 'Moyen',
    objectives: [
      'Nommer un alcool et identifier sa classe (primaire, secondaire ou tertiaire)',
      'Prévoir les produits de l’oxydation ménagée d’un alcool selon sa classe et l’excès d’oxydant',
      'Identifier les aldéhydes et les cétones par des tests chimiques (DNPH, Fehling, Tollens)'
    ],
    memo: [
      'Formule générale d’un monoalcool saturé : C_n H_(2n+1) OH (ou R-OH).',
      'Trois classes selon le nombre de carbones liés au carbone fonctionnel C-OH : primaire (I), secondaire (II), tertiaire (III).',
      'Oxydation ménagée : Alcool I -> Aldéhyde (oxydant en défaut) -> Acide carboxylique (oxydant en excès).',
      'Alcool II -> Cétone. Alcool III -> Pas d’oxydation ménagée.',
      'Tests : DNPH positive (précipité jaune-orange) pour aldéhydes et cétones ; Fehling (rouge brique) et Tollens (miroir d’argent) positifs uniquement pour les aldéhydes.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-16-nomenclature',
        title: '1. Structure, nomenclature et classes d’alcools',
        paragraphs: [
          'Un alcool est un composé organique dans lequel un groupe hydroxyle -OH est fixé sur un atome de carbone tétragonal (lié uniquement par des liaisons simples). Sa formule brute pour un monoalcool saturé est C_n H_(2n+2) O.',
          'Le nom d’un alcool dérive de celui de l’alcane correspondant en remplaçant le -e final par le suffixe -ol précédé du plus petit indice de position possible pour le carbone portant le groupe -OH (ex : propan-2-ol).',
          'On distingue trois classes d’alcools selon le nombre d’atomes de carbone liés au carbone fonctionnel : primaire (0 ou 1 carbone, ex : éthanol), secondaire (2 carbones, ex : propan-2-ol) et tertiaire (3 carbones, ex : 2-méthylpropan-2-ol).'
        ]
      },
      {
        id: 'sec-tle-pc-16-proprietes',
        title: '2. Réactions chimiques caractéristiques des alcools',
        paragraphs: [
          'L’hydratation d’un alcène en milieu acide donne un alcool : majoritairement l’alcool de classe la plus élevée (règle de Markovnikov). Inversement, la déshydratation intramoléculaire d’un alcool sur alumine à 350 degrés C donne un alcène.',
          'L’oxydation ménagée (conservation du squelette carboné) par le permanganate de potassium (MnO4-) ou le dichromate de potassium (Cr2O7^2-) en milieu acide permet de différencier les classes : un alcool primaire s’oxyde en aldéhyde puis en acide carboxylique ; un alcool secondaire s’oxyde en cétone ; un alcool tertiaire ne réagit pas.',
          'Avec le sodium métallique (Na), tout alcool réagit en dégageant du dihydrogène H2 et en formant un alcoolate R-O- + Na+.'
        ],
        table: {
          headers: ['Classe de l’alcool', 'Produit d’oxydation ménagée', 'Réaction avec le sodium'],
          rows: [
            ['Primaire (R-CH2-OH)', 'Aldéhyde puis acide carboxylique', 'Oui (dégagement de H2)'],
            ['Secondaire (R1-CHOH-R2)', 'Cétone', 'Oui (dégagement de H2)'],
            ['Tertiaire', 'Aucune oxydation ménagée', 'Oui (dégagement de H2)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-16-1',
        title: 'Exercice 1 : Identification d’un alcool',
        statement: 'Un monoalcool saturé A a une masse molaire M = 74 g/mol. Son oxydation ménagée par Cr2O7^2- en milieu acide donne un composé B qui réagit avec la DNPH mais pas avec la liqueur de Fehling. Identifier A et B.',
        solution: 'M(C_n H_(2n+2) O) = 14n + 18 = 74 => 14n = 56 => n = 4 (C4H10O).\nB réagit avec la DNPH (donc aldéhyde ou cétone) mais pas avec Fehling : B est donc une cétone (butanone : CH3-CO-CH2-CH3).\nDonc A est un alcool secondaire à 4 carbones : le butan-2-ol (CH3-CHOH-CH2-CH3).'
      }
    ],
    quiz: [
      {
        question: 'L’oxydation ménagée d’un alcool secondaire donne :',
        options: ['Un aldéhyde', 'Une cétone', 'Un acide carboxylique', 'Un ester'],
        correctIndex: 1,
        explanation: 'Un alcool secondaire possède un seul hydrogène sur le carbone fonctionnel et s’oxyde en cétone.'
      },
      {
        question: 'Le réactif permettant de distinguer un aldéhyde d’une cétone est :',
        options: ['La DNPH', 'Le bleu de bromothymol', 'La liqueur de Fehling', 'Le sodium'],
        correctIndex: 2,
        explanation: 'La liqueur de Fehling donne un précipité rouge brique uniquement avec les aldéhydes (test négatif avec les cétones).'
      }
    ],
    lexicon: [
      { term: 'Oxydation ménagée', definition: 'Oxydation d’un composé organique qui modifie le groupe fonctionnel sans rompre la chaîne carbonée.' },
      { term: 'Carbone fonctionnel', definition: 'Atome de carbone portant directement le groupe caractéristique -OH dans un alcool.' }
    ]
  },
  {
    id: 'tle-pc-17-amines',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Les amines',
    subtitle: 'Classes d’amines, nomenclature, caractère basique et caractère nucléophile',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Distinguer les amines primaires, secondaires et tertiaires et les nommer',
      'Expliquer les propriétés basiques des amines par le doublet non liant de l’azote',
      'Écrire la réaction d’une amine avec un dérivé halogéné (réaction d’Hoffmann)'
    ],
    memo: [
      'Formule brute d’une monoamine aliphatique saturée : C_n H_(2n+3) N.',
      'Classes : primaire R-NH2, secondaire R1-NH-R2, tertiaire R1-N(R2)-R3.',
      'Caractère basique : le doublet non liant de l’azote capte un proton H+ pour former un ion alkylammonium R-NH3+.',
      'Caractère nucléophile : réaction avec un halogénoalcane R’-X donnant un sel d’ammonium.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-17-structure',
        title: '1. Structure, classes et nomenclature des amines',
        paragraphs: [
          'Les amines dérivent de l’ammoniac NH3 par remplacement d’un, deux ou trois atomes d’hydrogène par des groupes alkyles (ou aryles). On distingue donc : les amines primaires (R-NH2), les amines secondaires (R1-NH-R2) et les amines tertiaires (R1-N(R2)-R3).',
          'Pour nommer une amine primaire, on ajoute le suffixe -amine au nom du radical alkyle (ex : éthanamine, CH3-CH2-NH2). Pour une amine secondaire ou tertiaire, la chaîne la plus longue donne le nom principal et les autres groupes alkyles sont placés en préfixe précédés de la lettre N- (ex : N-méthyléthanamine).'
        ]
      },
      {
        id: 'sec-tle-pc-17-proprietes',
        title: '2. Propriétés basiques et nucléophiles',
        paragraphs: [
          'L’atome d’azote d’une amine possède un doublet d’électrons non liant. Il peut capter un proton H+ provenant de l’eau ou d’un acide : R-NH2 + H2O <=> R-NH3+ + OH-. Les solutions aqueuses d’amines sont donc basiques (pH > 7, bleuissent le BBT).',
          'Grâce à ce même doublet non liant, les amines sont des nucléophiles : elles attaquent les atomes de carbone déficitaires en électrons des dérivés halogénés R’-X (réaction d’alkylation d’Hoffmann) ou des chlorures d’acyle pour former des amides.'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-17-1',
        title: 'Exercice 1 : Formule et isomères d’une amine',
        statement: 'Une monoamine aliphatique saturée contient 23,73 % en masse d’azote. Déterminer sa formule brute et donner les trois classes possibles d’isomères.',
        solution: 'M(C_n H_(2n+3) N) = 14n + 17.\n%N = 14 / (14n + 17) = 0,2373 => 14n + 17 = 59 => 14n = 42 => n = 3 (C3H9N).\nIsomères : propan-1-amine (primaire), N-méthyléthanamine (secondaire), N,N-diméthylméthanamine ou triméthylamine (tertiaire).'
      }
    ],
    quiz: [
      {
        question: 'La N-méthyléthanamine est une amine :',
        options: ['Primaire', 'Secondaire', 'Tertiaire', 'Quaternaire'],
        correctIndex: 1,
        explanation: 'L’azote est lié à deux groupes alkyles (méthyle et éthyle) et un hydrogène : c’est une amine secondaire.'
      },
      {
        question: 'Les amines ont un caractère basique en solution aqueuse parce que :',
        options: ['Elles libèrent des ions H3O+', 'L’azote possède un doublet non liant qui capte un proton H+', 'Elles contiennent du carbone', 'Elles sont insolubles dans l’eau'],
        correctIndex: 1,
        explanation: 'La base capte un proton H+ de l’eau, formant R-NH3+ et des ions hydroxyde OH-.'
      }
    ],
    lexicon: [
      { term: 'Nucléophile', definition: 'Espèce chimique riche en électrons (portant un doublet non liant ou une charge négative) attirée par les sites déficitaires en électrons.' },
      { term: 'Ion alkylammonium', definition: 'Cation issu de la protonation d’une amine (ex : CH3-NH3+).' }
    ]
  },
  {
    id: 'tle-pc-18-acides-carboxyliques-derives',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Acides carboxyliques et dérivés',
    subtitle: 'Estérification, hydrolyse, chlorures d’acyle, anhydrides d’acide, amides et saponification',
    duration: '60 min',
    difficulty: 'Difficile',
    objectives: [
      'Écrire l’équation de la réaction d’estérification et connaître ses caractéristiques (lente, limitée, athermique)',
      'Utiliser des dérivés d’acides (anhydrides ou chlorures d’acyle) pour obtenir une synthèse rapide et totale',
      'Écrire l’équation de la saponification d’un ester et calculer le rendement d’une synthèse'
    ],
    memo: [
      'Estérification directe : Acide + Alcool <=> Ester + Eau (lente, réversible, limitée, athermique).',
      'Rendement limite pour un mélange équimolaire : environ 67 % (alcool I), 60 % (alcool II), 5 % (alcool III).',
      'Synthèse rapide et totale d’ester : Chlorure d’acyle (R-COCl) + Alcool -> Ester + HCl ; ou Anhydride + Alcool -> Ester + Acide.',
      'Saponification (hydrolyse basique) : Ester + OH- -> Ion carboxylate R-COO- + Alcool (totale, lente à froid, rapide à chaud).'
    ],
    sections: [
      {
        id: 'sec-tle-pc-18-esterification',
        title: '1. Acides carboxyliques, estérification et hydrolyse',
        paragraphs: [
          'Les acides carboxyliques portent le groupe carboxyle -COOH (formule générale C_n H_(2n) O2). En solution aqueuse, ce sont des acides faibles : R-COOH + H2O <=> R-COO- + H3O+.',
          'La réaction entre un acide carboxylique et un alcool donne un ester R-COO-R’ et de l’eau : R-COOH + R’-OH <=> R-COO-R’ + H2O. C’est une réaction lente, limitée par la réaction inverse (l’hydrolyse de l’ester) et pratiquement athermique.',
          'Pour augmenter la vitesse, on chauffe (chauffage à reflux) et on ajoute un catalyseur acide (H2SO4). Pour améliorer le rendement, on utilise l’un des réactifs en excès ou on élimine l’eau au fur et à mesure.'
        ]
      },
      {
        id: 'sec-tle-pc-18-derives-saponification',
        title: '2. Dérivés d’acides et saponification',
        paragraphs: [
          'Pour contourner la limite de l’estérification, on remplace l’acide par un dérivé plus réactif : un chlorure d’acyle (R-COCl) ou un anhydride d’acide (R-CO-O-CO-R). La réaction avec un alcool est alors rapide, exothermique et totale.',
          'Avec l’ammoniac ou une amine (primaire ou secondaire), les chlorures d’acyle et anhydrides forment des amides (R-CO-NH2 ou R-CO-NH-R’).',
          'La saponification est l’action d’une base forte (NaOH ou KOH) sur un ester, notamment sur les triesters (corps gras comme l’huile d’arachide ou le beurre de karité) pour fabriquer du savon (carboxylate de sodium) et du glycérol. La réaction est totale.'
        ],
        table: {
          headers: ['Réaction', 'Vitesse', 'Bilan (totale / limitée)'],
          rows: [
            ['Acide + Alcool', 'Lente (catalysée par H+)', 'Limitée (équilibre)'],
            ['Anhydride + Alcool', 'Rapide', 'Totale'],
            ['Chlorure d’acyle + Alcool', 'Très rapide (vive)', 'Totale'],
            ['Ester + OH- (saponification)', 'Lente à froid, rapide à chaud', 'Totale']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-18-1',
        title: 'Exercice 1 : Rendement d’une estérification',
        statement: 'On fait réagir 0,50 mol d’acide éthanoïque avec 0,50 mol d’éthanol. À l’équilibre, on dose l’acide restant et on trouve 0,17 mol. Calculer le rendement de la réaction.',
        solution: 'n_reactif_consomme = 0,50 - 0,17 = 0,33 mol, donc n_ester_obtenu = 0,33 mol.\nSi la réaction était totale, n_max = 0,50 mol.\nRendement r = 0,33 / 0,50 = 0,66 = 66 %.'
      }
    ],
    quiz: [
      {
        question: 'Pour rendre la synthèse d’un ester rapide et totale, on fait réagir un alcool avec :',
        options: ['De l’eau', 'Un anhydride d’acide ou un chlorure d’acyle', 'Un autre alcool', 'De la soude'],
        correctIndex: 1,
        explanation: 'Les anhydrides et chlorures d’acyle sont beaucoup plus réactifs que les acides carboxyliques et réagissent totalement.'
      },
      {
        question: 'La saponification d’un corps gras (triester du glycérol) par la soude produit :',
        options: ['Un acide carboxylique et de l’eau', 'Un savon (carboxylate de sodium) et du glycérol', 'Un alcool et un alcène', 'Une amine et du savon'],
        correctIndex: 1,
        explanation: 'La saponification libère les ions carboxylates (savon) et le trialcool (glycérol).'
      }
    ],
    lexicon: [
      { term: 'Chauffage à reflux', definition: 'Montage permettant de chauffer un mélange réactionnel à ébullition sans perte de matière grâce à un réfrigérant vertical.' },
      { term: 'Saponification', definition: 'Hydrolyse basique totale d’un ester produisant un ion carboxylate et un alcool.' }
    ]
  },
  {
    id: 'tle-pc-19-cinetique-chimique',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Cinétique chimique',
    subtitle: 'Vitesse de réaction, temps de demi-réaction et facteurs cinétiques (concentration, température, catalyseur)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir et calculer graphiquement la vitesse volumique de formation ou de disparition et la vitesse de réaction',
      'Déterminer le temps de demi-réaction t1/2 à partir d’une courbe cinétique',
      'Expliquer l’influence de la température, des concentrations initiales et d’un catalyseur'
    ],
    memo: [
      'Vitesse volumique d’apparition d’un produit P : v_P(t) = d[P]/dt (en mol.L-1.s-1).',
      'Vitesse volumique de disparition d’un réactif R : v_R(t) = -d[R]/dt.',
      'Temps de demi-réaction t1/2 : durée au bout de laquelle l’avancement vaut x(t1/2) = x_max / 2.',
      'Facteurs cinétiques : une hausse de température, une hausse de concentration des réactifs ou l’ajout d’un catalyseur accélèrent la réaction.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-19-vitesses',
        title: '1. Vitesse de réaction et temps de demi-réaction',
        paragraphs: [
          'Une transformation chimique peut être rapide (précipitation, dosage acido-basique) ou lente (oxydation des ions iodure par l’eau oxygénée, estérification). La cinétique chimique étudie la vitesse d’évolution des systèmes.',
          'Pour une réaction en solution de volume V, on définit la vitesse volumique d’apparition d’un produit P par la dérivée temporelle de sa concentration : v_P(t) = d[P]/dt. Graphiquement, c’est le coefficient directeur de la tangente à la courbe [P] = f(t) à l’instant t.',
          'Le temps de demi-réaction t1/2 est la durée nécessaire pour que l’avancement x atteigne la moitié de sa valeur finale x_f (ou x_max). Comme les réactifs sont consommés au fil du temps, la vitesse diminue généralement jusqu’à s’annuler.'
        ]
      },
      {
        id: 'sec-tle-pc-19-facteurs',
        title: '2. Les facteurs cinétiques',
        paragraphs: [
          'La vitesse d’une réaction augmente lorsque : 1) la concentration initiale des réactifs augmente (plus de chocs efficaces par unité de temps) ; 2) la température augmente (l’agitation thermique et l’énergie des chocs augmentent) ; 3) on introduit un catalyseur adapté.',
          'Un catalyseur est une substance qui augmente la vitesse d’une réaction chimique sans figurer dans l’équation bilan et sans modifier l’état d’équilibre final. On distingue la catalyse homogène, hétérogène et enzymatique (dans le vivant).',
          'Pour arrêter une réaction chimique avant un dosage (exemple : suivi par titrage), on effectue une trempe (refroidissement brutal dans l’eau glacée et dilution).'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-19-1',
        title: 'Exercice 1 : Lecture graphique d’une vitesse',
        statement: 'On suit la formation de diiode I2 lors d’une réaction lente. À t = 0, la tangente à la courbe [I2] = f(t) passe par l’origine et par le point (t = 4 min ; [I2] = 0,020 mol/L). Calculer la vitesse volumique initiale d’apparition de I2.',
        solution: 'v(0) = (Delta [I2]) / (Delta t) = (0,020 - 0) / (4 - 0) = 5,0*10^-3 mol.L-1.min-1 (soit 8,33*10^-5 mol.L-1.s-1).'
      }
    ],
    quiz: [
      {
        question: 'Un catalyseur modifie :',
        options: ['L’état final d’équilibre', 'La vitesse d’évolution vers l’état final', 'Les réactifs consommés', 'La formule du produit'],
        correctIndex: 1,
        explanation: 'Un catalyseur accélère la réaction (ou oriente sélectivement vers un produit) sans changer l’état final thermodynamique.'
      },
      {
        question: 'La trempe d’un prélèvement réactionnel consiste à :',
        options: ['Chauffer fortement', 'Ajouter un catalyseur', 'Refroidir brutalement et diluer pour bloquer la réaction', 'Filtrer le mélange'],
        correctIndex: 2,
        explanation: 'En diminuant simultanément la température et les concentrations, on fige la réaction pour pouvoir doser.'
      }
    ],
    lexicon: [
      { term: 'Catalyseur', definition: 'Espèce chimique qui accélère une transformation sans être consommée dans le bilan global.' },
      { term: 'Trempe', definition: 'Opération qui bloque l’évolution cinétique d’un prélèvement par refroidissement et dilution rapides.' }
    ]
  },
  {
    id: 'tle-pc-20-autoprotolyse-ph',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Autoprotolyse de l’eau, pH et indicateurs colorés',
    subtitle: 'Produit ionique Ke, définition du pH, solutions acides/basiques/neutres et zone de virage',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Écrire l’équation d’autoprotolyse de l’eau et utiliser le produit ionique Ke = [H3O+][OH-]',
      'Calculer le pH d’une solution à partir de [H3O+] ou [OH-] et réciproquement',
      'Choisir un indicateur coloré adapté grâce à sa zone de virage'
    ],
    memo: [
      'Autoprotolyse de l’eau : 2 H2O <=> H3O+ + OH-.',
      'Produit ionique de l’eau à 25 degrés C : Ke = [H3O+] * [OH-] = 10^-14 (pKe = 14).',
      'Définition du pH : pH = -log([H3O+]) <=> [H3O+] = 10^-pH (valable pour les solutions diluées).',
      'À 25 degrés C : solution neutre si pH = 7 ; acide si pH < 7 ; basique si pH > 7.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-20-eau',
        title: '1. Autoprotolyse de l’eau et pH',
        paragraphs: [
          'Même pure, l’eau contient en très faible quantité des ions hydronium H3O+ et hydroxyde OH- issus de l’équilibre d’autoprotolyse : 2 H2O <=> H3O+ + OH-.',
          'Dans toute solution aqueuse, le produit des concentrations molaires Ke = [H3O+] * [OH-] ne dépend que de la température. À 25 degrés C, Ke = 1,0*10^-14, soit pKe = -log(Ke) = 14.',
          'Le pH d’une solution aqueuse diluée (concentrations inférieures à 0,1 mol/L) est défini par pH = -log([H3O+]), ou de manière équivalente [H3O+] = 10^-pH. On en déduit pH + pOH = pKe = 14 à 25 degrés C.'
        ]
      },
      {
        id: 'sec-tle-pc-20-indicateurs',
        title: '2. Indicateurs colorés acido-basiques',
        paragraphs: [
          'Un indicateur coloré (HIn / In-) est un couple acide-base faible dont la forme acide HIn et la forme basique In- n’ont pas la même couleur.',
          'Sa zone de virage (environ [pKa - 1 ; pKa + 1]) est l’intervalle de pH où les deux couleurs coexistent (teinte sensible). Par exemple : hélianthine (3,1 - 4,4), bleu de bromothymol (6,0 - 7,6), phénolphtaléine (8,2 - 10,0).'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-20-1',
        title: 'Exercice 1 : Concentrations dans une solution à 25 degrés C',
        statement: 'Une solution aqueuse a un pH = 10,5 à 25 degrés C. Calculer [H3O+] et [OH-].',
        solution: '[H3O+] = 10^-10,5 = 3,16*10^-11 mol/L.\n[OH-] = Ke / [H3O+] = 10^-14 / 3,16*10^-11 = 3,16*10^-4 mol/L.'
      }
    ],
    quiz: [
      {
        question: 'Si le pH d’une solution passe de 3 à 5, la concentration en ions H3O+ :',
        options: ['Augmente d’un facteur 2', 'Diminue d’un facteur 100', 'Augmente d’un facteur 100', 'Diminue d’un facteur 2'],
        correctIndex: 1,
        explanation: 'Le pH est une échelle logarithmique : +2 unités de pH divise [H3O+] par 10^2 = 100.'
      },
      {
        question: 'À 25 degrés C, une solution contenant [OH-] = 10^-3 mol/L a un pH égal à :',
        options: ['3', '7', '11', '14'],
        correctIndex: 2,
        explanation: '[H3O+] = 10^-14 / 10^-3 = 10^-11 mol/L, donc pH = 11.'
      }
    ],
    lexicon: [
      { term: 'Autoprotolyse', definition: 'Réaction acido-basique réversible entre deux molécules identiques (ici deux molécules d’eau).' },
      { term: 'Zone de virage', definition: 'Domaine de pH dans lequel un indicateur coloré change progressivement de couleur.' }
    ]
  },
  {
    id: 'tle-pc-21-acide-fort-base-forte',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Acide fort, base forte et dosage',
    subtitle: 'Dissociation totale, calcul du pH, réaction acide fort / base forte et titrage pH-métrique',
    duration: '50 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer le pH d’une solution d’acide fort ou de base forte',
      'Écrire l’équation de la réaction entre un acide fort et une base forte',
      'Exploiter une courbe de dosage pH-métrique (méthode des tangentes, équivalence à pH = 7)'
    ],
    memo: [
      'Acide fort (ex : HCl, HNO3) totalement dissocié dans l’eau : pH = -log(C_a) (pour C_a >= 10^-6 mol/L).',
      'Base forte (ex : NaOH, KOH) totalement dissociée : pH = 14 + log(C_b) à 25 degrés C.',
      'Réaction acide fort / base forte : H3O+ + OH- -> 2 H2O (totale et exothermique).',
      'À l’équivalence : n(H3O+) = n(OH-) => C_a*V_a = C_b*V_bE et pH_E = 7,0 (à 25 degrés C).'
    ],
    sections: [
      {
        id: 'sec-tle-pc-21-forts',
        title: '1. Acides forts et bases fortes en solution',
        paragraphs: [
          'Un acide fort (comme le chlorure d’hydrogène HCl) réagit totalement avec l’eau : HCl + H2O -> H3O+ + Cl-. Si la concentration apportée C_a n’est pas trop faible (C_a >= 10^-6 mol/L), [H3O+] = C_a et pH = -log(C_a).',
          'Une base forte (comme l’hydroxyde de sodium NaOH) se dissocie totalement dans l’eau : NaOH -> Na+ + OH-. On a alors [OH-] = C_b, d’où [H3O+] = Ke / C_b et pH = 14 + log(C_b) à 25 degrés C.'
        ]
      },
      {
        id: 'sec-tle-pc-21-dosage',
        title: '2. Dosage d’un acide fort par une base forte',
        paragraphs: [
          'Lorsqu’on verse une solution de soude (C_b) dans un volume V_a d’acide chlorhydrique (C_a), la réaction support du titrage est : H3O+ + OH- -> 2 H2O. Cette réaction est rapide et totale.',
          'La courbe pH = f(V_b) présente un saut de pH très net autour de l’équivalence. Par la méthode des tangentes parallèles (ou courbe dérivée dpH/dV), on lit le volume équivalent V_bE et le pH à l’équivalence pH_E = 7,0 (à 25 degrés C), car il ne reste que des ions spectateurs Na+ et Cl- dans l’eau.',
          'L’indicateur coloré idéal pour ce dosage est le bleu de bromothymol (BBT, zone de virage 6,0 - 7,6) qui contient pH_E = 7,0.'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-21-1',
        title: 'Exercice 1 : Titrage d’un acide chlorhydrique',
        statement: 'On dose V_a = 20 mL d’une solution de HCl par une solution de NaOH de concentration C_b = 0,10 mol/L. L’équivalence est atteinte pour V_bE = 15 mL. Calculer C_a et le pH initial de la solution d’acide.',
        solution: 'À l’équivalence : C_a * V_a = C_b * V_bE => C_a = (0,10 * 15) / 20 = 0,075 mol/L.\npH initial = -log(0,075) = 1,12.'
      }
    ],
    quiz: [
      {
        question: 'Le pH d’une solution d’acide chlorhydrique de concentration 10^-2 mol/L vaut :',
        options: ['1', '2', '12', '7'],
        correctIndex: 1,
        explanation: 'HCl est un acide fort : pH = -log(10^-2) = 2.'
      },
      {
        question: 'Lors du dosage d’un acide fort par une base forte à 25 degrés C, le pH à l’équivalence est égal à :',
        options: ['5,0', '7,0', '8,5', '10,0'],
        correctIndex: 1,
        explanation: 'Les ions apportés étant spectateurs, la solution à l’équivalence est neutre (pH = 7,0).'
      }
    ],
    lexicon: [
      { term: 'Équivalence acido-basique', definition: 'État du mélange où les réactifs titrant et titré ont été introduits exactement dans les proportions stœchiométriques.' },
      { term: 'Ion spectateur', definition: 'Ion présent en solution qui ne participe pas à la réaction chimique étudiée.' }
    ]
  },
  {
    id: 'tle-pc-22-acides-bases-faibles',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Acides et bases faibles, Ka et pKa',
    subtitle: 'Dissociation partielle, constante d’acidité Ka, relation d’Henderson-Hasselbalch et domaines de prédominance',
    duration: '50 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer un acide faible d’un acide fort par son taux d’avancement final et la valeur de son pH',
      'Utiliser la constante d’acidité Ka et la relation pH = pKa + log([A-]/[AH])',
      'Tracer et exploiter un diagramme de prédominance des espèces d’un couple acide/base'
    ],
    memo: [
      'Couple AH / A- : Ka = ([A-] * [H3O+]) / [AH] ; pKa = -log(Ka).',
      'Relation fondamentale : pH = pKa + log([A-] / [AH]).',
      'Prédominance : si pH < pKa, [AH] > [A-] ; si pH > pKa, [A-] > [AH] ; si pH = pKa, [AH] = [A-].',
      'Plus un acide est fort (au sein des acides faibles), plus son Ka est grand et son pKa est petit.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-22-faibles',
        title: '1. Réaction limitée avec l’eau et constante d’acidité Ka',
        paragraphs: [
          'Un acide faible AH (comme l’acide éthanoïque CH3COOH) réagit partiellement avec l’eau : AH + H2O <=> A- + H3O+. À concentration égale C, son pH est supérieur à -log(C) et son taux d’avancement final tau = [H3O+]/C est strictement inférieur à 1.',
          'La force d’un couple acide/base faible est caractérisée par sa constante d’acidité Ka = ([A-] * [H3O+]) / [AH] (sans unité), qui ne dépend que de la température, ou par son pKa = -log(Ka).'
        ]
      },
      {
        id: 'sec-tle-pc-22-predominance',
        title: '2. Diagramme de prédominance et classement des couples',
        paragraphs: [
          'En prenant le logarithme de Ka, on obtient la relation pH = pKa + log([A-] / [AH]). Cette relation permet immédiatement de déterminer quelle espèce prédomine en solution à un pH donné : pour pH < pKa, la forme acide AH prédomine ; pour pH > pKa, la forme basique A- prédomine.',
          'Sur l’échelle des pKa, plus le pKa est petit, plus l’acide du couple est fort ; inversement, plus le pKa est grand, plus la base conjuguée est forte.'
        ],
        table: {
          headers: ['Condition sur le pH', 'Rapport [A-] / [AH]', 'Espèce prédominante'],
          rows: [
            ['pH < pKa', '< 1', 'Forme acide AH'],
            ['pH = pKa', '= 1', 'Équipartition ([AH] = [A-])'],
            ['pH > pKa', '> 1', 'Forme basique A-']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-22-1',
        title: 'Exercice 1 : Taux de dissociation de l’acide éthanoïque',
        statement: 'Une solution d’acide éthanoïque de concentration C = 1,0*10^-2 mol/L a un pH = 3,4 à 25 degrés C. Montrer qu’il s’agit d’un acide faible et calculer le pKa du couple CH3COOH / CH3COO-.',
        solution: '[H3O+] = 10^-3,4 = 3,98*10^-4 mol/L << C (10^-2 mol/L) : l’acide est faible (tau = 4 %).\n[CH3COO-] = [H3O+] = 3,98*10^-4 mol/L.\n[CH3COOH] = C - [H3O+] = 10^-2 - 3,98*10^-4 = 9,60*10^-3 mol/L.\nKa = (3,98*10^-4)^2 / (9,60*10^-3) = 1,65*10^-5 => pKa = -log(Ka) = 4,78 (environ 4,8).'
      }
    ],
    quiz: [
      {
        question: 'Entre l’acide éthanoïque (pKa = 4,8) et l’acide méthanoïque (pKa = 3,8), l’acide le plus fort est :',
        options: ['L’acide éthanoïque', 'L’acide méthanoïque', 'Ils ont la même force', 'On ne peut pas savoir'],
        correctIndex: 1,
        explanation: 'Plus le pKa est petit, plus Ka est grand et plus l’acide est fort.'
      },
      {
        question: 'À pH = 7,0, pour le couple NH4+ / NH3 (pKa = 9,2), l’espèce majoritaire est :',
        options: ['NH3', 'NH4+', 'Les deux sont égales', 'Aucune'],
        correctIndex: 1,
        explanation: 'pH = 7,0 < pKa = 9,2, donc c’est la forme acide NH4+ qui prédomine.'
      }
    ],
    lexicon: [
      { term: 'Constante d’acidité (Ka)', definition: 'Constante d’équilibre de la réaction d’un acide faible avec l’eau.' },
      { term: 'Domaine de prédominance', definition: 'Intervalle de pH dans lequel une espèce (acide ou base) est en concentration supérieure à sa forme conjuguée.' }
    ]
  },
  {
    id: 'tle-pc-23-dosage-faible-tampon',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Réaction acide faible / base forte et effet tampon',
    subtitle: 'Courbe de dosage d’un acide faible par une base forte, demi-équivalence et solution tampon',
    duration: '50 min',
    difficulty: 'Difficile',
    objectives: [
      'Expliquer l’allure de la courbe de dosage d’un acide faible par une base forte (2 points d’inflexion)',
      'Déterminer le pKa d’un couple à la demi-équivalence (pH = pKa pour V = V_E/2)',
      'Définir une solution tampon, ses propriétés et ses modes de préparation'
    ],
    memo: [
      'Réaction de dosage : AH + OH- -> A- + H2O (totale).',
      'À la demi-équivalence (V_b = V_bE / 2) : [AH] = [A-], donc pH = pKa.',
      'À l’équivalence (V_b = V_bE) : il reste la base faible A-, donc pH_E > 7 (milieu basique).',
      'Solution tampon : mélange équimolaire (ou voisin) d’un acide faible et de sa base conjuguée (pH = pKa). Son pH varie très peu par dilution ou ajout modéré d’acide/base.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-23-dosage',
        title: '1. Titrage d’un acide faible par une base forte',
        paragraphs: [
          'Lorsqu’on verse de la soude (OH-) dans un acide faible AH, la réaction AH + OH- -> A- + H2O est quasi totale. La courbe pH = f(V_b) présente deux points d’inflexion : le premier à la demi-équivalence (V_b = V_bE / 2) et le second à l’équivalence (V_b = V_bE).',
          'À la demi-équivalence, la moitié de l’acide AH a été transformée en base A- : on a donc [AH] = [A-] et la relation pH = pKa + log([A-]/[AH]) donne immédiatement pH = pKa.',
          'À l’équivalence, tout l’acide AH a été consommé et transformé en sa base conjuguée A- : la solution est donc basique (pH_E > 7). On choisit un indicateur coloré dont la zone de virage contient pH_E, comme la phénolphtaléine (8,2 - 10,0).'
        ]
      },
      {
        id: 'sec-tle-pc-23-tampon',
        title: '2. Solution tampon : propriétés et préparation',
        paragraphs: [
          'Autour de la demi-équivalence, la courbe pH = f(V_b) est très plate : c’est une zone tampon. Une solution tampon est une solution dont le pH varie très peu lors d’un ajout modéré d’acide fort, de base forte ou lors d’une dilution modérée.',
          'Pour préparer une solution tampon de pH voisin du pKa choisi, on peut : 1) mélanger des quantités voisines d’acide faible AH et de sa base conjuguée A- ; 2) verser une demi-équivalence de base forte dans un acide faible ; 3) verser une demi-équivalence d’acide fort dans une base faible.'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-23-1',
        title: 'Exercice 1 : Préparation d’un tampon',
        statement: 'On veut préparer 100 mL d’une solution tampon de pH = 4,8 à partir d’acide éthanoïque (pKa = 4,8, C_a = 0,20 mol/L) et d’éthanoate de sodium (C_b = 0,20 mol/L). Quel volume de chaque solution doit-on mélanger ?',
        solution: 'Pour obtenir pH = pKa = 4,8, il faut [CH3COOH] = [CH3COO-]. Comme C_a = C_b, il faut mélanger des volumes égaux : V_a = 50 mL et V_b = 50 mL.'
      }
    ],
    quiz: [
      {
        question: 'Lors du dosage d’un acide faible par la soude, le pH à l’équivalence est :',
        options: ['Inférieur à 7', 'Égal à 7', 'Supérieur à 7', 'Égal au pKa'],
        correctIndex: 2,
        explanation: 'À l’équivalence, la solution ne contient que la base faible conjuguée A-, donc pH_E > 7.'
      },
      {
        question: 'Quelle propriété caractérise une solution tampon ?',
        options: ['Son pH vaut toujours 7', 'Son pH varie très peu lors d’une dilution modérée', 'Elle ne contient aucun ion', 'Elle réagit violemment avec l’eau'],
        correctIndex: 1,
        explanation: 'Un tampon maintient son pH presque constant grâce à la réserve simultanée d’acide faible et de base faible.'
      }
    ],
    lexicon: [
      { term: 'Demi-équivalence', definition: 'Instant d’un dosage où la moitié du réactif titré initial a été consommée (V = V_E / 2).' },
      { term: 'Solution tampon', definition: 'Solution qui résiste aux variations de pH lors de l’ajout modéré d’acide, de base ou d’eau.' }
    ]
  },
  {
    id: 'tle-pc-24-acides-amines-stereochimie',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Les acides alpha-aminés et stéréochimie',
    subtitle: 'Structure, amphion (zwitterion), chiralité, représentation de Fischer et liaison peptidique',
    duration: '50 min',
    difficulty: 'Moyen',
    objectives: [
      'Identifier un acide alpha-aminé et ses trois formes acido-basiques (cation, amphion, anion)',
      'Reconnaître un carbone asymétrique (chiralité) et représenter les énantiomères D et L en projection de Fischer',
      'Écrire la formation d’un dipeptide par liaison peptidique et expliquer le blocage des fonctions'
    ],
    memo: [
      'Formule générale d’un acide alpha-aminé : R - CH(NH2) - COOH.',
      'En solution neutre, il existe sous forme d’amphion (zwitterion) : R - CH(NH3+) - COO-.',
      'Chiralité : tout acide alpha-aminé (sauf la glycine, R = H) possède au moins un carbone asymétrique C*.',
      'Projection de Fischer : chaîne carbonée verticale (COOH en haut, R en bas) ; série L si NH2 est à gauche, série D si NH2 est à droite.',
      'Liaison peptidique : -CO-NH- obtenue par condensation entre le groupe -COOH d’un acide aminé et -NH2 d’un autre.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-24-structure',
        title: '1. Structure, amphion et chiralité',
        paragraphs: [
          'Un acide alpha-aminé possède à la fois un groupe carboxyle -COOH et un groupe amine -NH2 portés par le même atome de carbone (dit carbone alpha) : R-CH(NH2)-COOH. Ce sont les briques élémentaires des protéines.',
          'En solution aqueuse, le groupe -COOH transfère un proton vers -NH2 pour former un ion dipolaire appelé amphion ou zwitterion : R-CH(NH3+)-COO-. Cet amphion est amphotère (il possède deux pKa : pKa1 autour de 2,3 et pKa2 autour de 9,7).',
          'Si le radical R est différent de H (cas de tous les acides alpha-aminés naturels sauf la glycine), le carbone alpha est lié à quatre groupes différents : c’est un carbone asymétrique C*. La molécule est chirale et existe sous forme de deux énantiomères images l’un de l’autre dans un miroir (série L et série D en représentation de Fischer).'
        ]
      },
      {
        id: 'sec-tle-pc-24-peptide',
        title: '2. Liaison peptidique et synthèse de dipeptides',
        paragraphs: [
          'Deux acides alpha-aminés peuvent réagir par condensation avec élimination d’une molécule d’eau pour former un dipeptide comportant une liaison peptidique -CO-NH- (fonction amide).',
          'Si l’on mélange deux acides aminés différents A et B sans précaution, on obtient quatre dipeptides (A-A, B-B, A-B, B-A). Pour synthétiser sélectivement un seul dipeptide (par exemple A-B), il faut protéger (bloquer) la fonction amine de A et la fonction acide de B, puis activer la fonction acide de A avant de déprotéger.'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-24-1',
        title: 'Exercice 1 : Formes de l’alanine selon le pH',
        statement: 'L’alanine (R = CH3) a pour constantes pKa1 = 2,3 et pKa2 = 9,7. Indiquer l’espèce prédominante à pH = 1, pH = 6 et pH = 12.',
        solution: 'À pH = 1 (< 2,3) : forme cationique CH3-CH(NH3+)-COOH.\nÀ pH = 6 (entre 2,3 et 9,7) : amphion CH3-CH(NH3+)-COO-.\nÀ pH = 12 (> 9,7) : forme anionique CH3-CH(NH2)-COO-.'
      }
    ],
    quiz: [
      {
        question: 'Quel est le seul acide alpha-aminé naturel qui ne possède pas de carbone asymétrique ?',
        options: ['L’alanine', 'La glycine', 'La valine', 'La sérine'],
        correctIndex: 1,
        explanation: 'Pour la glycine (R = H), le carbone alpha porte deux atomes d’hydrogène identiques : il n’est pas asymétrique.'
      },
      {
        question: 'La liaison peptidique correspond à une fonction chimique de type :',
        options: ['Ester', 'Amide', 'Éther', 'Cétone'],
        correctIndex: 1,
        explanation: 'La condensation entre -COOH et -NH2 forme le groupe -CO-NH-, caractéristique d’un amide.'
      }
    ],
    lexicon: [
      { term: 'Amphion (zwitterion)', definition: 'Espèce chimique globalement neutre portant simultanément une charge positive et une charge négative.' },
      { term: 'Chiralité', definition: 'Propriété d’un objet ou d’une molécule de ne pas être superposable à son image dans un miroir plan.' }
    ]
  },
  {
    id: 'tle-pc-25-l2-energie-electrique',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'L2',
    title: 'Production, transport et utilisation de l’énergie électrique',
    subtitle: 'Alternateur, transformateur, pertes par effet Joule et sécurité électrique',
    duration: '45 min',
    difficulty: 'Facile',
    objectives: [
      'Expliquer le principe de production d’électricité par un alternateur (hydroélectricité, thermique, solaire)',
      'Justifier le transport de l’électricité sous haute tension grâce aux transformateurs',
      'Calculer la puissance électrique et les pertes par effet Joule sur une ligne'
    ],
    memo: [
      'Un alternateur convertit l’énergie mécanique de rotation d’une turbine en énergie électrique alternative.',
      'Pertes par effet Joule sur une ligne de résistance R : P_J = R * I2 = R * (P / U)^2.',
      'Transporter à très haute tension U permet de réduire fortement l’intensité I et donc les pertes thermiques.',
      'Transformateur idéal : U2 / U1 = N2 / N1 = m (rapport de transformation).'
    ],
    sections: [
      {
        id: 'sec-tle-pc-25-production',
        title: '1. Production d’électricité et mix énergétique au Sénégal',
        paragraphs: [
          'La majorité de l’électricité produite dans le monde et au Sénégal (centrales de la SENELEC, barrage hydroélectrique de Manantali, centrales solaires de Bokhol ou Mékhé, parc éolien de Taïba Ndiaye) repose sur deux grandes voies : les centrales à turbine entraînant un alternateur (thermique, hydraulique, éolien) et les panneaux photovoltaïques (conversion directe du rayonnement solaire).',
          'Dans un alternateur, la rotation d’un aimant (rotor) devant des bobines fixes (stator) crée par induction électromagnétique une tension alternative sinusoïdale de fréquence 50 Hz au Sénégal.'
        ]
      },
      {
        id: 'sec-tle-pc-25-transport',
        title: '2. Transport haute tension et transformateurs',
        paragraphs: [
          'Pour acheminer une puissance électrique P = U * I sur de longues distances (par exemple de Manantali vers Dakar) à travers des câbles de résistance R, une partie de l’énergie est perdue sous forme de chaleur par effet Joule : P_J = R * I2 = R * P2 / U2.',
          'Pour limiter ces pertes, on élève la tension U à l’aide d’un transformateur élévateur à la sortie de la centrale (lignes haute tension de 90 kV ou 225 kV), puis on l’abaisse près des villes et des habitations jusqu’à 220-230 V grâce à des transformateurs abaisseurs.'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-25-1',
        title: 'Exercice 1 : Intérêt de la haute tension',
        statement: 'On transporte une puissance P = 10 MW sur une ligne de résistance R = 10 ohms. Comparer les pertes par effet Joule si le transport se fait sous U1 = 20 kV ou sous U2 = 200 kV.',
        solution: 'Sous 20 kV : I1 = 10*10^6 / 20*10^3 = 500 A => P_J1 = 10 * 500^2 = 2,5 MW (25 % de pertes).\nSous 200 kV (tension 10 fois plus grande) : I2 = 50 A => P_J2 = 10 * 50^2 = 25 kW = 0,025 MW (0,25 % de pertes, 100 fois moins).'
      }
    ],
    quiz: [
      {
        question: 'On transporte l’électricité sous haute tension principalement pour :',
        options: ['Augmenter la vitesse des électrons', 'Diminuer les pertes par effet Joule dans les câbles', 'Éviter l’utilisation de transformateurs', 'Produire du courant continu'],
        correctIndex: 1,
        explanation: 'À puissance égale P = UI, augmenter U diminue I, ce qui réduit les pertes R*I2.'
      },
      {
        question: 'Un transformateur fonctionne uniquement avec :',
        options: ['Du courant continu', 'Du courant alternatif (variable)', 'Des piles alcalines', 'De la lumière'],
        correctIndex: 1,
        explanation: 'Le transformateur repose sur l’induction électromagnétique, qui nécessite une variation du flux magnétique.'
      }
    ],
    lexicon: [
      { term: 'Alternateur', definition: 'Machine tournante qui transforme l’énergie mécanique en énergie électrique sous forme de tension alternative.' },
      { term: 'Effet Joule', definition: 'Dégagement de chaleur provoqué par le passage d’un courant électrique dans un conducteur possédant une résistance.' }
    ]
  },
  {
    id: 'tle-pc-26-l2-plastiques-textiles',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'L2',
    title: 'Matières plastiques et textiles',
    subtitle: 'Polymérisation par addition et condensation, thermoplastiques, thermodurcissables, fibres naturelles et synthétiques',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Définir un polymère, un monomère et le degré de polymérisation',
      'Distinguer polyaddition et polycondensation ainsi que thermoplastiques et thermodurcissables',
      'Identifier les principales matières plastiques (PE, PVC, PET, PS) et fibres textiles (coton, laine, nylon, polyester)'
    ],
    memo: [
      'Polymère : macromolécule formée par l’enchaînement d’un grand nombre de motifs identiques (monomères).',
      'Degré de polymérisation : n = M_polymere / M_monomere.',
      'Thermoplastique : ramollit à la chaleur et peut être refondu/recyclé (PE, PVC, PET).',
      'Thermodurcissable : durcit définitivement au chauffage et ne fond pas (bakélite, résines époxy).',
      'Fibres naturelles : végétales (coton, cellulose) et animales (laine, soie, protéines). Fibres synthétiques : nylon (polyamide), tergal (polyester).'
    ],
    sections: [
      {
        id: 'sec-tle-pc-26-plastiques',
        title: '1. Polymères et matières plastiques',
        paragraphs: [
          'Les matières plastiques sont constituées de macromolécules appelées polymères, obtenues à partir de petites molécules (les monomères) issues le plus souvent de la pétrochimie. On distingue la polyaddition (ouverture de doubles liaisons sans perte de matière, ex : éthylène -> polyéthylène PE) et la polycondensation (réaction avec élimination d’une petite molécule comme H2O, ex : nylon, PET).',
          'Les thermoplastiques (polyéthylène des sachets, PVC des tuyaux, PET des bouteilles) peuvent être chauffés, moulés et recyclés plusieurs fois. Les thermodurcissables forment un réseau tridimensionnel rigide impossible à refondre.'
        ]
      },
      {
        id: 'sec-tle-pc-26-textiles',
        title: '2. Fibres textiles naturelles, artificielles et synthétiques',
        paragraphs: [
          'L’industrie textile utilise trois grandes familles de fibres : les fibres naturelles végétales (coton, lin, constitués de cellulose) ou animales (laine, soie, constituées de kératine ou fibroïne) ; les fibres artificielles obtenues par transformation chimique de la cellulose (viscose, rayonne) ; et les fibres synthétiques produites par synthèse chimique (polyamides comme le nylon, polyesters comme le tergal).',
          'Chaque type de fibre possède des propriétés spécifiques (absorption de l’humidité, tenue au froissement, résistance mécanique) et se reconnaît par des tests simples (test à la flamme, solubilité).'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-26-1',
        title: 'Exercice 1 : Degré de polymérisation du PVC',
        statement: 'Un échantillon de polychlorure de vinyle (PVC), de motif -[CH2-CHCl]-, a une masse molaire moyenne M = 62 500 g/mol. Calculer le degré moyen de polymérisation n. (C = 12, H = 1, Cl = 35,5).',
        solution: 'M_motif = 2*12 + 3*1 + 35,5 = 62,5 g/mol.\nn = M / M_motif = 62 500 / 62,5 = 1 000.'
      }
    ],
    quiz: [
      {
        question: 'Quel type de matière plastique peut être fondu et recyclé plusieurs fois ?',
        options: ['Thermodurcissable', 'Thermoplastique', 'Élastomère vulcanisé', 'Résine phénolique'],
        correctIndex: 1,
        explanation: 'Les thermoplastiques ont des chaînes linéaires qui glissent les unes sur les autres à chaud, permettant le recyclage.'
      },
      {
        question: 'Le coton est une fibre :',
        options: ['Synthétique (polyamide)', 'Naturelle d’origine animale', 'Naturelle d’origine végétale (cellulosique)', 'Artificielle'],
        correctIndex: 2,
        explanation: 'Le coton est constitué presque entièrement de cellulose végétale.'
      }
    ],
    lexicon: [
      { term: 'Monomère', definition: 'Petite molécule réactive capable de s’unir à d’autres pour former un polymère.' },
      { term: 'Thermoplastique', definition: 'Polymère qui ramollit sous l’effet de la chaleur et durcit en refroidissant de manière réversible.' }
    ]
  },
  {
    id: 'tle-pc-27-l2-savons-antiseptiques',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'L2',
    title: 'Savons, lessives, antiseptiques et désinfectants',
    subtitle: 'Structure amphiphile, pouvoir lavant, eau dure, détergents synthétiques et hygiène',
    duration: '45 min',
    difficulty: 'Facile',
    objectives: [
      'Expliquer le mode d’action d’un savon grâce à sa structure amphiphile (tête hydrophile, queue lipophile)',
      'Distinguer un savon d’un détergent synthétique (lessive) notamment en eau dure ou acide',
      'Différencier un antiseptique d’un désinfectant et citer des exemples courants'
    ],
    memo: [
      'Un ion carboxylate de savon R-COO- possède une tête hydrophile (-COO-) et une queue lipophile/hydrophobe (chaîne carbonée R).',
      'En eau dure (riche en Ca2+ et Mg2+), le savon précipite et perd son pouvoir moussant ; les détergents synthétiques restent efficaces.',
      'Antiseptique : substance appliquée sur les tissus vivants (peau, muqueuses) pour éliminer les micro-organismes (ex : Bétadine, alcool à 70 degrés).',
      'Désinfectant : substance appliquée sur les objets et surfaces inertes (ex : eau de Javel).'
    ],
    sections: [
      {
        id: 'sec-tle-pc-27-savons',
        title: '1. Savons et détergents synthétiques',
        paragraphs: [
          'Un savon est fabriqué par saponification d’un corps gras (huile d’arachide, huile de palme, beurre de karité) par la soude ou la potasse. L’ion carboxylate R-COO- est un tensioactif amphiphile : sa longue chaîne carbonée lipophile se fixe aux graisses, tandis que sa tête ionique hydrophile reste dans l’eau, formant des micelles qui détachent la saleté.',
          'Cependant, dans une eau dure (calcaire, contenant des ions Ca2+ et Mg2+) ou acide, le savon forme un précipité insoluble. Les lessives modernes utilisent des détergents synthétiques qui restent solubles et actifs même en eau dure.'
        ]
      },
      {
        id: 'sec-tle-pc-27-hygiene',
        title: '2. Antiseptiques et désinfectants',
        paragraphs: [
          'Bien que les deux détruisent ou inhibent les micro-organismes (bactéries, virus, champignons), l’antiseptique est formulé pour être toléré par les tissus vivants (peau saine, plaies) : alcool modifié à 70 degrés, polyvidone iodée (Bétadine), eau oxygénée, chlorhexidine.',
          'Le désinfectant est réservé aux surfaces inertes (sols, instruments médicaux, sanitaires) car il peut être irritant ou toxique pour la peau : eau de Javel (hypochlorite de sodium NaClO), formol, crésyl. Il ne faut jamais mélanger l’eau de Javel avec un acide (dégagement de dichlore toxique).'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-27-1',
        title: 'Exercice 1 : Rôle des deux parties d’un savon',
        statement: 'Expliquer pourquoi le lavage à l’eau pure ne suffit pas pour enlever une tache d’huile sur un tissu, contrairement à l’eau savonneuse.',
        solution: 'L’huile est apolaire (hydrophobe) et ne se mélange pas à l’eau polaire. Les ions du savon possèdent une queue lipophile qui pénètre dans la gouttelette d’huile et une tête hydrophile orientée vers l’eau, permettant de disperser l’huile en micelles entraînables au rinçage.'
      }
    ],
    quiz: [
      {
        question: 'Dans une eau calcaire (dure), un savon traditionnel perd son efficacité parce qu’il :',
        options: ['S’évapore', 'Précipite avec les ions Ca2+ et Mg2+', 'Devient trop basique', 'Se transforme en huile'],
        correctIndex: 1,
        explanation: 'Les ions Ca2+ et Mg2+ forment avec les ions carboxylates un précipité insoluble (écume).'
      },
      {
        question: 'L’eau de Javel est principalement utilisée comme :',
        options: ['Antiseptique cutané sur une plaie ouverte', 'Désinfectant pour les surfaces inertes', 'Détergent doux pour la laine', 'Engrais'],
        correctIndex: 1,
        explanation: 'L’eau de Javel est corrosive pour les tissus vivants ; c’est un désinfectant puissant des surfaces et de l’eau.'
      }
    ],
    lexicon: [
      { term: 'Amphiphile', definition: 'Molécule ou ion comportant à la fois une partie hydrophile (soluble dans l’eau) et une partie lipophile (soluble dans les graisses).' },
      { term: 'Eau dure', definition: 'Eau contenant une concentration élevée d’ions calcium Ca2+ et magnésium Mg2+.' }
    ]
  },
  {
    id: 'tle-pc-28-l2-pollution-air-eau',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'L2',
    title: 'Pollution de l’air et de l’eau',
    subtitle: 'Gaz à effet de serre, pluies acides, couche d’ozone, eutrophisation et traitement des eaux',
    duration: '45 min',
    difficulty: 'Facile',
    objectives: [
      'Identifier les principaux polluants atmosphériques et leurs effets (effet de serre, pluies acides, ozone)',
      'Expliquer les causes et conséquences de la pollution des eaux (eutrophisation, nitrates, métaux lourds)',
      'Décrire les étapes du traitement de l’eau potable et de l’épuration des eaux usées'
    ],
    memo: [
      'Gaz à effet de serre (GES) : CO2, CH4, N2O, H2O (réchauffement climatique).',
      'Pluies acides : dues au SO2 et aux oxydes d’azote NOx formant H2SO4 et HNO3.',
      'Couche d’ozone stratosphérique (O3) : protège des UV ; dégradée par les CFC (chlorofluorocarbures).',
      'Eutrophisation : prolifération d’algues due à un excès de nitrates et phosphates, entraînant l’asphyxie du milieu aquatique.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-28-air',
        title: '1. Pollution atmosphérique et grands équilibres',
        paragraphs: [
          'L’atmosphère subit des pollutions d’origine naturelle et anthropique (transports à Dakar, industries, feux de brousse). Les principaux effets globaux sont : le renforcement de l’effet de serre par accumulation de CO2 et de méthane CH4 ; les pluies acides liées aux rejets de SO2 et NOx ; l’appauvrissement de la couche d’ozone stratosphérique par les CFC.',
          'Au niveau local, les particules fines (PM10, PM2,5) et l’ozone troposphérique provoquent des troubles respiratoires et cardiovasculaires.'
        ]
      },
      {
        id: 'sec-tle-pc-28-eau',
        title: '2. Pollution et traitement de l’eau',
        paragraphs: [
          'Les eaux de surface et nappes phréatiques sont menacées par les rejets domestiques, les engrais agricoles (nitrates et phosphates provoquant l’eutrophisation des lacs comme le lac de Guiers), les pesticides et les métaux lourds.',
          'Pour rendre une eau potable, les stations de traitement enchaînent plusieurs étapes : dégrillage, floculation-décantation, filtration sur sable et charbon actif, puis désinfection (chloration ou ozonation). Les eaux usées passent en station d’épuration (traitement physique puis biologique par des bactéries).'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-28-1',
        title: 'Exercice 1 : Protéger le lac de Guiers',
        statement: 'Expliquer comment l’utilisation excessive d’engrais phosphatés et azotés autour d’un lac peut entraîner la mort des poissons.',
        solution: 'Les nitrates et phosphates ruissellent vers le lac et provoquent une prolifération rapide d’algues et de végétaux aquatiques (eutrophisation). Lorsque ces algues meurent, leur décomposition par les bactéries consomme massivement le dioxygène dissous dans l’eau, asphyxiant les poissons.'
      }
    ],
    quiz: [
      {
        question: 'Les pluies acides sont principalement provoquées par les rejets de :',
        options: ['Dioxygène et diazote', 'Dioxyde de soufre (SO2) et oxydes d’azote (NOx)', 'Argon et hélium', 'Vapeur d’eau pure'],
        correctIndex: 1,
        explanation: 'SO2 et NOx se transforment dans l’atmosphère en acide sulfurique et acide nitrique.'
      },
      {
        question: 'La dernière étape du traitement de l’eau potable avant distribution est généralement :',
        options: ['Le dégrillage', 'La décantation', 'La désinfection (chloration)', 'Le salage'],
        correctIndex: 2,
        explanation: 'La chloration (ou ozonation) élimine les micro-organismes pathogènes et protège l’eau dans les canalisations.'
      }
    ],
    lexicon: [
      { term: 'Eutrophisation', definition: 'Enrichissement excessif d’un milieu aquatique en nutriments (nitrates, phosphates) entraînant une baisse du dioxygène dissous.' },
      { term: 'Effet de serre', definition: 'Phénomène naturel de piégeage du rayonnement infrarouge par certains gaz atmosphériques, amplifié par les activités humaines.' }
    ]
  }
];
