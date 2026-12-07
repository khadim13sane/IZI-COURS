export default {
  id: 'td-6eme-mathematiques-nombres-decimaux-arithmetiques',
  lessonId: '6eme-maths-01-nombres-decimaux',
  classId: '6eme',
  subjectId: 'mathematiques',
  classe: '6ème',
  matiere: 'Mathématiques',
  leconNumero: 1,
  leconTitre: 'Nombres décimaux arithmétiques',
  duration: '1 h 30',
  intro:
    "Ce cahier de Travaux Dirigés te permet de consolider la leçon sur les nombres décimaux arithmétiques après avoir relu ton cours. Traite d'abord les 10 exercices guidés de la Partie A pour maîtriser les écritures, comparaisons et opérations, puis résous les 6 problèmes concrets de la Partie B au brouillon avant de vérifier tes rédactions avec les corrigés.",
  rappels: [
    "Un nombre décimal arithmétique s'écrit avec une partie entière et une partie décimale séparées par une virgule (ex. $47{,}308$ : partie entière $47$, partie décimale $0{,}308$).",
    'Dans la partie décimale, le premier chiffre après la virgule est celui des dixièmes ($10^{-1}$), le deuxième celui des centièmes ($10^{-2}$), le troisième celui des millièmes ($10^{-3}$).',
    "On ne change pas la valeur d'un nombre décimal en supprimant ou en ajoutant des zéros à gauche de la partie entière ou à droite de la partie décimale (ex. $045{,}700 = 45{,}7$).",
    "Pour comparer deux nombres décimaux, on compare d'abord leurs parties entières ; si elles sont égales, on compare chiffre par chiffre à partir des dixièmes.",
    'Multiplier un nombre décimal par $10$, $100$ ou $1\\,000$ décale la virgule de $1$, $2$ ou $3$ rangs vers la droite ; multiplier par $0{,}1$ ou $0{,}01$ la décale de $1$ ou $2$ rangs vers la gauche.',
    "Dans une suite d'opérations sans parenthèses, la multiplication et la division sont prioritaires sur l'addition et la soustraction ; en présence de parenthèses, on calcule d'abord l'intérieur des parenthèses."
  ],
  methode: [
    "Lire attentivement l'énoncé et repérer les unités (FCFA, kg, m, L) ainsi que le rang demandé (unité, dixième, centième).",
    'Pour additionner ou soustraire des nombres décimaux, aligner verticalement les virgules et compléter au besoin par des zéros.',
    'Pour multiplier deux décimaux, effectuer le produit sans virgule puis placer la virgule au résultat en comptant le nombre total de chiffres après la virgule.',
    'Vérifier la vraisemblance du résultat par un ordre de grandeur et rédiger une phrase de conclusion claire avec l’unité.'
  ],
  partieA: [
    {
      numero: 1,
      theme: 'Écriture et rang des chiffres',
      niveau: 1,
      enonce: 'On considère le nombre décimal $N = 47{,}308$.',
      questions: [
        '1) Quelle est la partie entière et quelle est la partie décimale de $N$ ?',
        '2) Quel est le chiffre des dizaines ? Quel est le chiffre des millièmes ?',
        '3) Écrire $N$ en toutes lettres.',
        '4) Décomposer $N$ selon ses rangs décimaux sous la forme $47 + \\dots$'
      ]
    },
    {
      numero: 2,
      theme: 'Zéros utiles et zéros inutiles',
      niveau: 1,
      enonce: "Certains zéros dans l'écriture d'un nombre décimal peuvent être supprimés sans changer sa valeur.",
      questions: [
        '1) Écrire plus simplement $045{,}700$.',
        '2) Écrire plus simplement $008{,}050$.',
        '3) Écrire plus simplement $120{,}00$.',
        '4) Écrire plus simplement $0{,}040$.'
      ]
    },
    {
      numero: 3,
      theme: 'Écritures décimale et fractionnaire',
      niveau: 1,
      enonce: "Un élève de 6ème au CEM de Thiès passe d'une fraction décimale à l'écriture à virgule et inversement.",
      questions: [
        '1) Donner l’écriture décimale de $3 + \\frac{4}{10} + \\frac{7}{100}$.',
        "2) Écrire $12{,}05$ sous forme d'une fraction décimale de dénominateur $100$.",
        "3) Écrire $0{,}8$ sous forme d'une fraction décimale de dénominateur $10$.",
        '4) Donner l’écriture décimale de $\\frac{25}{1\\,000}$.'
      ]
    },
    {
      numero: 4,
      theme: 'Comparaison et rangement',
      niveau: 1,
      enonce: 'On souhaite comparer et ranger plusieurs nombres décimaux.',
      questions: [
        '1) Comparer $14{,}5$ et $14{,}49$ en justifiant.',
        '2) Comparer $0{,}305$ et $0{,}35$ en justifiant.',
        "3) Ranger dans l'ordre croissant les nombres : $7{,}2$ ; $7{,}08$ ; $7{,}205$ ; $7{,}19$ ; $7{,}8$.",
        '4) Trouver un nombre décimal compris strictement entre $5{,}4$ et $5{,}5$.'
      ]
    },
    {
      numero: 5,
      theme: 'Encadrement et arrondi',
      niveau: 2,
      enonce: "On donne la mesure d'une longueur relevée en travaux pratiques : $L = 18{,}647\\text{ m}$.",
      questions: [
        "1) Encadrer $L$ à l'unité près et donner son arrondi à l'unité.",
        '2) Encadrer $L$ au dixième près et donner son arrondi au dixième.',
        '3) Encadrer $L$ au centième près et donner son arrondi au centième.',
        '4) Quelle est la troncature au dixième de $L$ ?'
      ]
    },
    {
      numero: 6,
      theme: 'Addition et soustraction de décimaux',
      niveau: 1,
      enonce: 'Calculer en posant ou en alignant mentalement les rangs décimaux.',
      questions: [
        '1) Calculer $24{,}75 + 8{,}6$.',
        '2) Calculer $105{,}4 + 9{,}87$.',
        '3) Calculer $50 - 17{,}35$.',
        '4) Calculer $42{,}3 - 18{,}75$.'
      ]
    },
    {
      numero: 7,
      theme: 'Multiplication par 10, 100, 0,1 et 0,01',
      niveau: 1,
      enonce: "Effectuer les calculs suivants sans poser d'opération.",
      questions: [
        '1) Calculer $3{,}45 \\times 10$.',
        '2) Calculer $0{,}08 \\times 1\\,000$.',
        '3) Calculer $64{,}2 \\times 0{,}1$.',
        '4) Calculer $125 \\times 0{,}01$.'
      ]
    },
    {
      numero: 8,
      theme: 'Multiplication de deux nombres décimaux',
      niveau: 2,
      enonce: 'Calculer les produits suivants en vérifiant la position de la virgule.',
      questions: [
        '1) Calculer $4{,}5 \\times 2{,}4$.',
        '2) Calculer $0{,}35 \\times 1{,}2$.',
        '3) Calculer $12{,}5 \\times 0{,}8$.',
        '4) Calculer $3{,}14 \\times 2{,}5$.'
      ]
    },
    {
      numero: 9,
      theme: 'Division décimale',
      niveau: 2,
      enonce: 'Calculer les quotients exacts suivants.',
      questions: [
        '1) Calculer $46{,}8 \\div 4$.',
        '2) Calculer $15{,}75 \\div 5$.',
        "3) Calculer $9{,}6 \\div 0{,}8$ en transformant d'abord le diviseur en entier.",
        '4) Calculer $7{,}5 \\div 1{,}5$.'
      ]
    },
    {
      numero: 10,
      theme: 'Priorités opératoires et calcul astucieux',
      niveau: 2,
      enonce: 'Calculer les expressions suivantes en respectant les règles de priorité ou en regroupant astucieusement les termes.',
      questions: [
        '1) Calculer $A = 12{,}5 + 3{,}5 \\times 2$.',
        '2) Calculer $B = (8{,}4 - 2{,}4) \\times 3{,}5$.',
        '3) Calculer astucieusement $C = 17{,}8 + 6{,}4 + 2{,}2 + 3{,}6$.',
        '4) Calculer astucieusement $D = 25 \\times 7{,}3 \\times 0{,}4$.'
      ]
    }
  ],
  partieB: [
    {
      numero: 11,
      theme: 'Fournitures scolaires à Dakar',
      niveau: 2,
      bareme: '5 points',
      enonce:
        "À la librairie du Plateau à Dakar, Fatou achète $4$ cahiers à $450\\text{ FCFA}$ l'unité, $3$ stylos à $150\\text{ FCFA}$ l'unité et une règle graduée à $350\\text{ FCFA}$. Elle paie avec un billet de $5\\,000\\text{ FCFA}$.",
      questions: [
        '1) Calculer le montant total des achats de Fatou.',
        '2) Quelle somme le libraire doit-il lui rendre ?',
        "3) Son frère Moussa souhaite acheter avec cette monnaie la moitié d'un sac scolaire qui coûte $4\\,700\\text{ FCFA}$. La monnaie rendue suffit-elle ? Justifier."
      ]
    },
    {
      numero: 12,
      theme: "Transport sur l'axe Dakar–Thiès",
      niveau: 2,
      bareme: '4 points',
      enonce:
        'La distance entre Dakar et Thiès est de $70{,}5\\text{ km}$. Un minibus de transport effectue $2$ allers-retours complets dans la journée. Il consomme $0{,}1\\text{ L}$ de carburant par kilomètre et le litre de carburant coûte $755\\text{ FCFA}$.',
      questions: [
        '1) Quelle distance totale le minibus parcourt-il dans la journée ?',
        '2) Quelle quantité de carburant consomme-t-il et quel est le coût du carburant ?',
        '3) Sachant que $18$ passagers ont payé chacun $3\\,000\\text{ FCFA}$ par aller-retour (soit $2$ allers-retours à $18$ passagers), calculer la recette totale puis le bénéfice brut après déduction du carburant.'
      ]
    },
    {
      numero: 13,
      theme: 'Vente de poisson à Saint-Louis',
      niveau: 2,
      bareme: '5 points',
      enonce:
        'Au quai de pêche de Guet-Ndar à Saint-Louis, une vendeuse écoule $12{,}5\\text{ kg}$ de thiof à $2\\,800\\text{ FCFA}$ le kilogramme et $8{,}4\\text{ kg}$ de yaboye à $1\\,250\\text{ FCFA}$ le kilogramme. Elle dépense ensuite $2\\,500\\text{ FCFA}$ pour la glace et $1\\,200\\text{ FCFA}$ pour le transport.',
      questions: [
        '1) Calculer la recette totale issue de la vente des deux sortes de poissons.',
        '2) Calculer le bénéfice net de la vendeuse après déduction de ses frais.',
        "3) Elle répartit ce bénéfice net en $4$ parts égales pour ses caisses d'épargne. Quel montant met-elle dans chaque caisse ?"
      ]
    },
    {
      numero: 14,
      theme: "Récolte d'arachide à Kaolack",
      niveau: 3,
      bareme: '6 points',
      enonce:
        "Un agriculteur de la région de Kaolack récolte de l'arachide sur trois parcelles : $145{,}8\\text{ kg}$ sur la première, $210{,}45\\text{ kg}$ sur la deuxième et $193{,}75\\text{ kg}$ sur la troisième. Il garde $35\\text{ kg}$ pour la consommation familiale et met le reste dans des sacs de $25\\text{ kg}$ chacun.",
      questions: [
        "1) Calculer la masse totale d'arachide récoltée.",
        '2) Quelle masse reste-t-il après avoir prélevé la part familiale ?',
        '3) Combien de sacs pleins de $25\\text{ kg}$ peut-il remplir et quelle masse reste-t-il hors sac ?',
        "4) Il vend chaque sac plein à $12\\,500\\text{ FCFA}$. Quelle somme d'argent reçoit-il ?"
      ]
    },
    {
      numero: 15,
      theme: 'Terrain de sport à Ziguinchor',
      niveau: 2,
      bareme: '4 points',
      enonce:
        'Le terrain rectangulaire du lycée Djignabo de Ziguinchor mesure $92{,}5\\text{ m}$ de longueur et $54{,}8\\text{ m}$ de largeur.',
      questions: [
        '1) Calculer le périmètre de ce terrain en mètres.',
        "2) Lors de l'échauffement, l'équipe de football fait $5$ tours complets du terrain. Quelle distance parcourt-elle en mètres puis en kilomètres ?",
        "3) Tracer le contour du terrain à la chaux coûte $250\\text{ FCFA}$ par mètre. Calculer le coût d'un traçage complet."
      ]
    },
    {
      numero: 16,
      theme: 'Coopérative scolaire à Touba',
      niveau: 3,
      bareme: '6 points',
      enonce:
        "La coopérative d'une classe de 6ème à Touba dispose d'une caisse de $48\\,000\\text{ FCFA}$. Elle achète $15$ paquets de craie à $650\\text{ FCFA}$ le paquet et $12$ manuels de mathématiques à $2\\,450\\text{ FCFA}$ l'unité.",
      questions: [
        '1) Calculer le montant dépensé pour les paquets de craie puis pour les manuels.',
        '2) Quelle somme reste-t-il dans la caisse après ces deux achats ?',
        '3) Avec le reste de la caisse, la coopérative veut acheter des boîtes de géométrie à $1\\,200\\text{ FCFA}$ pièce. Combien de boîtes au maximum peut-elle acheter et quelle somme lui restera-t-il ?'
      ]
    }
  ],
  corrigesA: [
    {
      numero: 1,
      reponses: [
        '1) La partie entière de $N = 47{,}308$ est $47$ et sa partie décimale est $0{,}308$.',
        '2) Le chiffre des dizaines est $4$ et le chiffre des millièmes est $8$.',
        '3) $47{,}308$ se lit : quarante-sept unités et trois cent huit millièmes.',
        '4) $N = 47 + 0{,}3 + 0{,}008$ (ou $47 + \\frac{3}{10} + \\frac{8}{1\\,000}$).'
      ]
    },
    {
      numero: 2,
      reponses: [
        '1) En supprimant le zéro à gauche de la partie entière et les deux zéros finaux : $045{,}700 = 45{,}7$.',
        '2) $008{,}050 = 8{,}05$ (le zéro des dixièmes est utile et reste en place).',
        '3) $120{,}00 = 120$ (le zéro des unités est utile).',
        '4) $0{,}040 = 0{,}04$.'
      ]
    },
    {
      numero: 3,
      reponses: [
        '1) $3 + \\frac{4}{10} + \\frac{7}{100} = 3 + 0{,}4 + 0{,}07 = 3{,}47$.',
        '2) $12{,}05 = \\frac{1\\,205}{100}$.',
        '3) $0{,}8 = \\frac{8}{10}$.',
        '4) $\\frac{25}{1\\,000} = 0{,}025$.'
      ]
    },
    {
      numero: 4,
      reponses: [
        '1) $14{,}5 = 14{,}50$ ; comme $50$ centièmes est supérieur à $49$ centièmes, on a $14{,}5 > 14{,}49$.',
        '2) $0{,}35 = 0{,}350$ ; au rang des centièmes $0 < 5$, donc $0{,}305 < 0{,}35$.',
        '3) Ordre croissant : $7{,}08 < 7{,}19 < 7{,}2 < 7{,}205 < 7{,}8$.',
        '4) Par exemple $5{,}45$ vérifie $5{,}4 < 5{,}45 < 5{,}5$.'
      ]
    },
    {
      numero: 5,
      reponses: [
        "1) À l'unité près : $18 < 18{,}647 < 19$. Comme le chiffre des dixièmes est $6 \\ge 5$, l'arrondi à l'unité est $19$.",
        "2) Au dixième près : $18{,}6 < 18{,}647 < 18{,}7$. Comme le chiffre des centièmes est $4 < 5$, l'arrondi au dixième est $18{,}6$.",
        "3) Au centième près : $18{,}64 < 18{,}647 < 18{,}65$. Comme le chiffre des millièmes est $7 \\ge 5$, l'arrondi au centième est $18{,}65$.",
        '4) La troncature au dixième de $18{,}647$ est $18{,}6$.'
      ]
    },
    {
      numero: 6,
      reponses: [
        '1) $24{,}75 + 8{,}60 = 33{,}35$.',
        '2) $105{,}40 + 9{,}87 = 115{,}27$.',
        '3) $50{,}00 - 17{,}35 = 32{,}65$.',
        '4) $42{,}30 - 18{,}75 = 23{,}55$.'
      ]
    },
    {
      numero: 7,
      reponses: [
        '1) $3{,}45 \\times 10 = 34{,}5$.',
        '2) $0{,}08 \\times 1\\,000 = 80$.',
        '3) $64{,}2 \\times 0{,}1 = 6{,}42$.',
        '4) $125 \\times 0{,}01 = 1{,}25$.'
      ]
    },
    {
      numero: 8,
      reponses: [
        '1) $45 \\times 24 = 1\\,080$, avec $2$ chiffres après la virgule : $4{,}5 \\times 2{,}4 = 10{,}8$.',
        '2) $35 \\times 12 = 420$, avec $3$ chiffres après la virgule : $0{,}35 \\times 1{,}2 = 0{,}42$.',
        '3) $125 \\times 8 = 1\\,000$, avec $2$ chiffres après la virgule : $12{,}5 \\times 0{,}8 = 10$.',
        '4) $314 \\times 25 = 7\\,850$, avec $3$ chiffres après la virgule : $3{,}14 \\times 2{,}5 = 7{,}85$.'
      ]
    },
    {
      numero: 9,
      reponses: [
        '1) $46{,}8 \\div 4 = 11{,}7$.',
        '2) $15{,}75 \\div 5 = 3{,}15$.',
        '3) On multiplie dividende et diviseur par $10$ : $9{,}6 \\div 0{,}8 = 96 \\div 8 = 12$.',
        '4) $7{,}5 \\div 1{,}5 = 75 \\div 15 = 5$.'
      ]
    },
    {
      numero: 10,
      reponses: [
        '1) Priorité à la multiplication : $A = 12{,}5 + 7 = 19{,}5$.',
        '2) Priorité aux parenthèses : $B = 6 \\times 3{,}5 = 21$.',
        '3) Regroupement commutatif et associatif : $C = (17{,}8 + 2{,}2) + (6{,}4 + 3{,}6) = 20 + 10 = 30$.',
        '4) Regroupement : $D = (25 \\times 0{,}4) \\times 7{,}3 = 10 \\times 7{,}3 = 73$.'
      ]
    }
  ],
  corrigesB: [
    {
      numero: 11,
      reponses: [
        '1) Coût des cahiers : $4 \\times 450 = 1\\,800\\text{ FCFA}$. Coût des stylos : $3 \\times 150 = 450\\text{ FCFA}$. Montant total : $1\\,800 + 450 + 350 = 2\\,600\\text{ FCFA}$.',
        '2) Monnaie rendue : $5\\,000 - 2\\,600 = 2\\,400\\text{ FCFA}$.',
        '3) La moitié du prix du sac vaut $4\\,700 \\div 2 = 2\\,350\\text{ FCFA}$. Comme $2\\,400 > 2\\,350$, la monnaie rendue suffit (il reste même $50\\text{ FCFA}$).'
      ]
    },
    {
      numero: 12,
      reponses: [
        '1) Deux allers-retours représentent $4$ trajets simples : $70{,}5 \\times 4 = 282\\text{ km}$.',
        '2) Consommation : $282 \\times 0{,}1 = 28{,}2\\text{ L}$. Coût du carburant : $28{,}2 \\times 755 = 21\\,291\\text{ FCFA}$.',
        '3) Recette pour $2$ allers-retours de $18$ passagers : $2 \\times 18 \\times 3\\,000 = 108\\,000\\text{ FCFA}$. Bénéfice brut : $108\\,000 - 21\\,291 = 86\\,709\\text{ FCFA}$.'
      ]
    },
    {
      numero: 13,
      reponses: [
        '1) Vente de thiof : $12{,}5 \\times 2\\,800 = 35\\,000\\text{ FCFA}$. Vente de yaboye : $8{,}4 \\times 1\\,250 = 10\\,500\\text{ FCFA}$. Recette totale : $35\\,000 + 10\\,500 = 45\\,500\\text{ FCFA}$.',
        '2) Total des frais : $2\\,500 + 1\\,200 = 3\\,700\\text{ FCFA}$. Bénéfice net : $45\\,500 - 3\\,700 = 41\\,800\\text{ FCFA}$.',
        '3) Montant par caisse : $41\\,800 \\div 4 = 10\\,450\\text{ FCFA}$.'
      ]
    },
    {
      numero: 14,
      reponses: [
        '1) Masse totale récoltée : $145{,}8 + 210{,}45 + 193{,}75 = 550\\text{ kg}$.',
        '2) Masse restante après prélèvement familial : $550 - 35 = 515\\text{ kg}$.',
        '3) On effectue la division : $515 = 25 \\times 20 + 15$. Il remplit $20$ sacs pleins de $25\\text{ kg}$ et il reste $15\\text{ kg}$ hors sac.',
        '4) Recette de la vente des sacs pleins : $20 \\times 12\\,500 = 250\\,000\\text{ FCFA}$.'
      ]
    },
    {
      numero: 15,
      reponses: [
        '1) Périmètre du rectangle : $P = 2 \\times (92{,}5 + 54{,}8) = 2 \\times 147{,}3 = 294{,}6\\text{ m}$.',
        '2) Distance pour $5$ tours : $294{,}6 \\times 5 = 1\\,473\\text{ m}$, soit $1{,}473 \\div 1\\,000 = 1{,}473\\text{ km}$.',
        '3) Coût du traçage : $294{,}6 \\times 250 = 73\\,650\\text{ FCFA}$.'
      ]
    },
    {
      numero: 16,
      reponses: [
        '1) Coût des craies : $15 \\times 650 = 9\\,750\\text{ FCFA}$. Coût des manuels : $12 \\times 2\\,450 = 29\\,400\\text{ FCFA}$. Dépense totale : $9\\,750 + 29\\,400 = 39\\,150\\text{ FCFA}$.',
        '2) Somme restante en caisse : $48\\,000 - 39\\,150 = 8\\,850\\text{ FCFA}$.',
        '3) On divise $8\\,850$ par $1\\,200$ : $1\\,200 \\times 7 = 8\\,400$ et $8\\,850 - 8\\,400 = 450$. La coopérative peut acheter au maximum $7$ boîtes de géométrie et il lui restera $450\\text{ FCFA}$.'
      ]
    }
  ]
};
