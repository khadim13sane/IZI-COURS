// FICHIER GÉNÉRÉ par scripts/split-td-corriges.mjs : ne pas éditer à la main.
// TD du dossier et TD rédigé à la main, sans corrigés : ceux-ci sont servis par izikit
// (GET /api/daraji/corriges/td/:id, Pass actif exigé).
export const TD_FOLDER_DOCUMENTS = [
 {
  "id": "td-6eme-mathematiques-nombres-decimaux-arithmetiques",
  "lessonId": "6eme-maths-01-nombres-decimaux",
  "classId": "6eme",
  "subjectId": "mathematiques",
  "classe": "6ème",
  "matiere": "Mathématiques",
  "leconNumero": 1,
  "leconTitre": "Nombres décimaux arithmétiques",
  "duration": "1 h 30",
  "intro": "Ce cahier de Travaux Dirigés te permet de consolider la leçon sur les nombres décimaux arithmétiques après avoir relu ton cours. Traite d'abord les 10 exercices guidés de la Partie A pour maîtriser les écritures, comparaisons et opérations, puis résous les 6 problèmes concrets de la Partie B au brouillon avant de vérifier tes rédactions avec les corrigés.",
  "rappels": [
   "Un nombre décimal arithmétique s'écrit avec une partie entière et une partie décimale séparées par une virgule (ex. $47{,}308$ : partie entière $47$, partie décimale $0{,}308$).",
   "Dans la partie décimale, le premier chiffre après la virgule est celui des dixièmes ($10^{-1}$), le deuxième celui des centièmes ($10^{-2}$), le troisième celui des millièmes ($10^{-3}$).",
   "On ne change pas la valeur d'un nombre décimal en supprimant ou en ajoutant des zéros à gauche de la partie entière ou à droite de la partie décimale (ex. $045{,}700 = 45{,}7$).",
   "Pour comparer deux nombres décimaux, on compare d'abord leurs parties entières ; si elles sont égales, on compare chiffre par chiffre à partir des dixièmes.",
   "Multiplier un nombre décimal par $10$, $100$ ou $1\\,000$ décale la virgule de $1$, $2$ ou $3$ rangs vers la droite ; multiplier par $0{,}1$ ou $0{,}01$ la décale de $1$ ou $2$ rangs vers la gauche.",
   "Dans une suite d'opérations sans parenthèses, la multiplication et la division sont prioritaires sur l'addition et la soustraction ; en présence de parenthèses, on calcule d'abord l'intérieur des parenthèses."
  ],
  "methode": [
   "Lire attentivement l'énoncé et repérer les unités (FCFA, kg, m, L) ainsi que le rang demandé (unité, dixième, centième).",
   "Pour additionner ou soustraire des nombres décimaux, aligner verticalement les virgules et compléter au besoin par des zéros.",
   "Pour multiplier deux décimaux, effectuer le produit sans virgule puis placer la virgule au résultat en comptant le nombre total de chiffres après la virgule.",
   "Vérifier la vraisemblance du résultat par un ordre de grandeur et rédiger une phrase de conclusion claire avec l’unité."
  ],
  "partieA": [
   {
    "numero": 1,
    "theme": "Écriture et rang des chiffres",
    "niveau": 1,
    "enonce": "On considère le nombre décimal $N = 47{,}308$.",
    "questions": [
     "1) Quelle est la partie entière et quelle est la partie décimale de $N$ ?",
     "2) Quel est le chiffre des dizaines ? Quel est le chiffre des millièmes ?",
     "3) Écrire $N$ en toutes lettres.",
     "4) Décomposer $N$ selon ses rangs décimaux sous la forme $47 + \\dots$"
    ]
   },
   {
    "numero": 2,
    "theme": "Zéros utiles et zéros inutiles",
    "niveau": 1,
    "enonce": "Certains zéros dans l'écriture d'un nombre décimal peuvent être supprimés sans changer sa valeur.",
    "questions": [
     "1) Écrire plus simplement $045{,}700$.",
     "2) Écrire plus simplement $008{,}050$.",
     "3) Écrire plus simplement $120{,}00$.",
     "4) Écrire plus simplement $0{,}040$."
    ]
   },
   {
    "numero": 3,
    "theme": "Écritures décimale et fractionnaire",
    "niveau": 1,
    "enonce": "Un élève de 6ème au CEM de Thiès passe d'une fraction décimale à l'écriture à virgule et inversement.",
    "questions": [
     "1) Donner l’écriture décimale de $3 + \\frac{4}{10} + \\frac{7}{100}$.",
     "2) Écrire $12{,}05$ sous forme d'une fraction décimale de dénominateur $100$.",
     "3) Écrire $0{,}8$ sous forme d'une fraction décimale de dénominateur $10$.",
     "4) Donner l’écriture décimale de $\\frac{25}{1\\,000}$."
    ]
   },
   {
    "numero": 4,
    "theme": "Comparaison et rangement",
    "niveau": 1,
    "enonce": "On souhaite comparer et ranger plusieurs nombres décimaux.",
    "questions": [
     "1) Comparer $14{,}5$ et $14{,}49$ en justifiant.",
     "2) Comparer $0{,}305$ et $0{,}35$ en justifiant.",
     "3) Ranger dans l'ordre croissant les nombres : $7{,}2$ ; $7{,}08$ ; $7{,}205$ ; $7{,}19$ ; $7{,}8$.",
     "4) Trouver un nombre décimal compris strictement entre $5{,}4$ et $5{,}5$."
    ]
   },
   {
    "numero": 5,
    "theme": "Encadrement et arrondi",
    "niveau": 2,
    "enonce": "On donne la mesure d'une longueur relevée en travaux pratiques : $L = 18{,}647\\text{ m}$.",
    "questions": [
     "1) Encadrer $L$ à l'unité près et donner son arrondi à l'unité.",
     "2) Encadrer $L$ au dixième près et donner son arrondi au dixième.",
     "3) Encadrer $L$ au centième près et donner son arrondi au centième.",
     "4) Quelle est la troncature au dixième de $L$ ?"
    ]
   },
   {
    "numero": 6,
    "theme": "Addition et soustraction de décimaux",
    "niveau": 1,
    "enonce": "Calculer en posant ou en alignant mentalement les rangs décimaux.",
    "questions": [
     "1) Calculer $24{,}75 + 8{,}6$.",
     "2) Calculer $105{,}4 + 9{,}87$.",
     "3) Calculer $50 - 17{,}35$.",
     "4) Calculer $42{,}3 - 18{,}75$."
    ]
   },
   {
    "numero": 7,
    "theme": "Multiplication par 10, 100, 0,1 et 0,01",
    "niveau": 1,
    "enonce": "Effectuer les calculs suivants sans poser d'opération.",
    "questions": [
     "1) Calculer $3{,}45 \\times 10$.",
     "2) Calculer $0{,}08 \\times 1\\,000$.",
     "3) Calculer $64{,}2 \\times 0{,}1$.",
     "4) Calculer $125 \\times 0{,}01$."
    ]
   },
   {
    "numero": 8,
    "theme": "Multiplication de deux nombres décimaux",
    "niveau": 2,
    "enonce": "Calculer les produits suivants en vérifiant la position de la virgule.",
    "questions": [
     "1) Calculer $4{,}5 \\times 2{,}4$.",
     "2) Calculer $0{,}35 \\times 1{,}2$.",
     "3) Calculer $12{,}5 \\times 0{,}8$.",
     "4) Calculer $3{,}14 \\times 2{,}5$."
    ]
   },
   {
    "numero": 9,
    "theme": "Division décimale",
    "niveau": 2,
    "enonce": "Calculer les quotients exacts suivants.",
    "questions": [
     "1) Calculer $46{,}8 \\div 4$.",
     "2) Calculer $15{,}75 \\div 5$.",
     "3) Calculer $9{,}6 \\div 0{,}8$ en transformant d'abord le diviseur en entier.",
     "4) Calculer $7{,}5 \\div 1{,}5$."
    ]
   },
   {
    "numero": 10,
    "theme": "Priorités opératoires et calcul astucieux",
    "niveau": 2,
    "enonce": "Calculer les expressions suivantes en respectant les règles de priorité ou en regroupant astucieusement les termes.",
    "questions": [
     "1) Calculer $A = 12{,}5 + 3{,}5 \\times 2$.",
     "2) Calculer $B = (8{,}4 - 2{,}4) \\times 3{,}5$.",
     "3) Calculer astucieusement $C = 17{,}8 + 6{,}4 + 2{,}2 + 3{,}6$.",
     "4) Calculer astucieusement $D = 25 \\times 7{,}3 \\times 0{,}4$."
    ]
   }
  ],
  "partieB": [
   {
    "numero": 11,
    "theme": "Fournitures scolaires à Dakar",
    "niveau": 2,
    "bareme": "5 points",
    "enonce": "À la librairie du Plateau à Dakar, Fatou achète $4$ cahiers à $450\\text{ FCFA}$ l'unité, $3$ stylos à $150\\text{ FCFA}$ l'unité et une règle graduée à $350\\text{ FCFA}$. Elle paie avec un billet de $5\\,000\\text{ FCFA}$.",
    "questions": [
     "1) Calculer le montant total des achats de Fatou.",
     "2) Quelle somme le libraire doit-il lui rendre ?",
     "3) Son frère Moussa souhaite acheter avec cette monnaie la moitié d'un sac scolaire qui coûte $4\\,700\\text{ FCFA}$. La monnaie rendue suffit-elle ? Justifier."
    ]
   },
   {
    "numero": 12,
    "theme": "Transport sur l'axe Dakar–Thiès",
    "niveau": 2,
    "bareme": "4 points",
    "enonce": "La distance entre Dakar et Thiès est de $70{,}5\\text{ km}$. Un minibus de transport effectue $2$ allers-retours complets dans la journée. Il consomme $0{,}1\\text{ L}$ de carburant par kilomètre et le litre de carburant coûte $755\\text{ FCFA}$.",
    "questions": [
     "1) Quelle distance totale le minibus parcourt-il dans la journée ?",
     "2) Quelle quantité de carburant consomme-t-il et quel est le coût du carburant ?",
     "3) Sachant que $18$ passagers ont payé chacun $3\\,000\\text{ FCFA}$ par aller-retour (soit $2$ allers-retours à $18$ passagers), calculer la recette totale puis le bénéfice brut après déduction du carburant."
    ]
   },
   {
    "numero": 13,
    "theme": "Vente de poisson à Saint-Louis",
    "niveau": 2,
    "bareme": "5 points",
    "enonce": "Au quai de pêche de Guet-Ndar à Saint-Louis, une vendeuse écoule $12{,}5\\text{ kg}$ de thiof à $2\\,800\\text{ FCFA}$ le kilogramme et $8{,}4\\text{ kg}$ de yaboye à $1\\,250\\text{ FCFA}$ le kilogramme. Elle dépense ensuite $2\\,500\\text{ FCFA}$ pour la glace et $1\\,200\\text{ FCFA}$ pour le transport.",
    "questions": [
     "1) Calculer la recette totale issue de la vente des deux sortes de poissons.",
     "2) Calculer le bénéfice net de la vendeuse après déduction de ses frais.",
     "3) Elle répartit ce bénéfice net en $4$ parts égales pour ses caisses d'épargne. Quel montant met-elle dans chaque caisse ?"
    ]
   },
   {
    "numero": 14,
    "theme": "Récolte d'arachide à Kaolack",
    "niveau": 3,
    "bareme": "6 points",
    "enonce": "Un agriculteur de la région de Kaolack récolte de l'arachide sur trois parcelles : $145{,}8\\text{ kg}$ sur la première, $210{,}45\\text{ kg}$ sur la deuxième et $193{,}75\\text{ kg}$ sur la troisième. Il garde $35\\text{ kg}$ pour la consommation familiale et met le reste dans des sacs de $25\\text{ kg}$ chacun.",
    "questions": [
     "1) Calculer la masse totale d'arachide récoltée.",
     "2) Quelle masse reste-t-il après avoir prélevé la part familiale ?",
     "3) Combien de sacs pleins de $25\\text{ kg}$ peut-il remplir et quelle masse reste-t-il hors sac ?",
     "4) Il vend chaque sac plein à $12\\,500\\text{ FCFA}$. Quelle somme d'argent reçoit-il ?"
    ]
   },
   {
    "numero": 15,
    "theme": "Terrain de sport à Ziguinchor",
    "niveau": 2,
    "bareme": "4 points",
    "enonce": "Le terrain rectangulaire du lycée Djignabo de Ziguinchor mesure $92{,}5\\text{ m}$ de longueur et $54{,}8\\text{ m}$ de largeur.",
    "questions": [
     "1) Calculer le périmètre de ce terrain en mètres.",
     "2) Lors de l'échauffement, l'équipe de football fait $5$ tours complets du terrain. Quelle distance parcourt-elle en mètres puis en kilomètres ?",
     "3) Tracer le contour du terrain à la chaux coûte $250\\text{ FCFA}$ par mètre. Calculer le coût d'un traçage complet."
    ]
   },
   {
    "numero": 16,
    "theme": "Coopérative scolaire à Touba",
    "niveau": 3,
    "bareme": "6 points",
    "enonce": "La coopérative d'une classe de 6ème à Touba dispose d'une caisse de $48\\,000\\text{ FCFA}$. Elle achète $15$ paquets de craie à $650\\text{ FCFA}$ le paquet et $12$ manuels de mathématiques à $2\\,450\\text{ FCFA}$ l'unité.",
    "questions": [
     "1) Calculer le montant dépensé pour les paquets de craie puis pour les manuels.",
     "2) Quelle somme reste-t-il dans la caisse après ces deux achats ?",
     "3) Avec le reste de la caisse, la coopérative veut acheter des boîtes de géométrie à $1\\,200\\text{ FCFA}$ pièce. Combien de boîtes au maximum peut-elle acheter et quelle somme lui restera-t-il ?"
    ]
   }
  ],
  "corrigesServeur": true
 },
 {
  "id": "td-6eme-mathematiques-addition-deux-nombres-decimaux",
  "lessonId": "6eme-maths-02-addition-decimaux",
  "classId": "6eme",
  "subjectId": "mathematiques",
  "classe": "6ème",
  "matiere": "Mathématiques",
  "leconNumero": 2,
  "leconTitre": "Addition de deux nombres décimaux",
  "duration": "1 h 15",
  "intro": "Ce TD accompagne la deuxième leçon du programme de 6ème sur l'addition des nombres décimaux. Travaille les 10 exercices guidés de la Partie A pour automatiser l'alignement des virgules et le calcul astucieux, puis résous les 6 problèmes sénégalais de la Partie B avant de consulter les corrigés détaillés.",
  "rappels": [
   "Dans une addition $a + b = s$, les nombres $a$ et $b$ sont appelés les termes et le résultat $s$ est la somme.",
   "Pour poser une addition de nombres décimaux, on aligne verticalement les virgules (les unités sous les unités, les dixièmes sous les dixièmes, etc.).",
   "L'addition est commutative : on peut changer l'ordre des termes sans changer la somme ($a + b = b + a$).",
   "L'addition est associative : dans une somme de plusieurs termes, on peut regrouper les termes de son choix ($a + b + c = (a + c) + b$).",
   "Ajouter $0$ à un nombre ne change pas ce nombre ($a + 0 = a$).",
   "Un ordre de grandeur permet de contrôler rapidement le résultat d'une addition en remplaçant chaque terme par une valeur proche facile à additionner."
  ],
  "methode": [
   "Estimer un ordre de grandeur avant de calculer pour détecter toute erreur de virgule.",
   "Aligner les virgules en colonne et compléter les rangs manquants avec des zéros si nécessaire.",
   "Lorsqu’il y a plusieurs termes, repérer d’abord ceux dont les parties décimales s’additionnent pour donner un entier (ex. $0{,}4 + 0{,}6 = 1$).",
   "Rédiger une phrase réponse claire avec la bonne unité (FCFA, kg, km, m, s)."
  ],
  "partieA": [
   {
    "numero": 1,
    "theme": "Vocabulaire et ordre de grandeur",
    "niveau": 1,
    "enonce": "On considère les deux sommes $S_1 = 14{,}8 + 25{,}1$ et $S_2 = 102{,}4 + 49{,}7$.",
    "questions": [
     "1) Comment appelle-t-on les nombres $14{,}8$ et $25{,}1$ dans $S_1$ ?",
     "2) Donner un ordre de grandeur à l'unité de $S_1$, puis calculer sa valeur exacte.",
     "3) Donner un ordre de grandeur à l'unité de $S_2$, puis calculer sa valeur exacte.",
     "4) Vérifier si les résultats exacts sont cohérents avec les ordres de grandeur."
    ]
   },
   {
    "numero": 2,
    "theme": "Additions simples sans retenue",
    "niveau": 1,
    "enonce": "Effectuer les additions suivantes.",
    "questions": [
     "1) Calculer $12{,}3 + 4{,}5$.",
     "2) Calculer $20{,}14 + 3{,}62$.",
     "3) Calculer $0{,}41 + 0{,}58$.",
     "4) Calculer $103{,}2 + 24{,}7$."
    ]
   },
   {
    "numero": 3,
    "theme": "Additions avec retenues",
    "niveau": 1,
    "enonce": "Poser et effectuer les additions suivantes en faisant attention aux retenues.",
    "questions": [
     "1) Calculer $18{,}7 + 6{,}5$.",
     "2) Calculer $34{,}68 + 17{,}54$.",
     "3) Calculer $0{,}85 + 0{,}47$.",
     "4) Calculer $129{,}6 + 84{,}75$."
    ]
   },
   {
    "numero": 4,
    "theme": "Alignement des virgules (entiers et décimaux)",
    "niveau": 1,
    "enonce": "Calculer les sommes suivantes en alignant correctement les unités.",
    "questions": [
     "1) Calculer $15 + 4{,}35$.",
     "2) Calculer $100 + 0{,}08$.",
     "3) Calculer $27{,}4 + 13$.",
     "4) Calculer $6 + 0{,}95 + 1{,}05$."
    ]
   },
   {
    "numero": 5,
    "theme": "Calcul astucieux (commutativité et associativité)",
    "niveau": 2,
    "enonce": "Regrouper astucieusement les termes pour calculer mentalement chaque somme.",
    "questions": [
     "1) Calculer $A = 13{,}4 + 8{,}7 + 6{,}6$.",
     "2) Calculer $B = 24{,}25 + 15{,}8 + 5{,}75 + 4{,}2$.",
     "3) Calculer $C = 0{,}35 + 12{,}9 + 0{,}65$.",
     "4) Calculer $D = 19{,}1 + 7{,}4 + 0{,}9 + 2{,}6$."
    ]
   },
   {
    "numero": 6,
    "theme": "Additions à trous",
    "niveau": 2,
    "enonce": "Trouver le nombre décimal manquant dans chaque égalité.",
    "questions": [
     "1) $\\dots + 4{,}5 = 12$.",
     "2) $18{,}4 + \\dots = 25{,}9$.",
     "3) $\\dots + 0{,}75 = 1$.",
     "4) $32{,}6 + \\dots = 50$."
    ]
   },
   {
    "numero": 7,
    "theme": "Addition et périmètres",
    "niveau": 1,
    "enonce": "On mesure les côtés de deux figures tracées dans le cahier de géométrie.",
    "questions": [
     "1) Calculer le périmètre d'un triangle dont les côtés mesurent $4{,}5\\text{ cm}$, $6{,}8\\text{ cm}$ et $5{,}7\\text{ cm}$.",
     "2) Calculer le périmètre d'un quadrilatère dont les côtés mesurent $2{,}4\\text{ cm}$, $3{,}6\\text{ cm}$, $1{,}8\\text{ cm}$ et $4{,}2\\text{ cm}$.",
     "3) Quelle est la somme des deux périmètres ?",
     "4) Convertir cette somme en millimètres."
    ]
   },
   {
    "numero": 8,
    "theme": "Additions de masses et de contenances",
    "niveau": 2,
    "enonce": "À la cuisine, on mélange plusieurs ingrédients pesés et mesurés.",
    "questions": [
     "1) Calculer la masse totale de $1{,}25\\text{ kg} + 2{,}4\\text{ kg} + 0{,}35\\text{ kg}$.",
     "2) Calculer la contenance totale de $1{,}5\\text{ L} + 0{,}75\\text{ L} + 2{,}25\\text{ L}$.",
     "3) On ajoute $0{,}85\\text{ L}$ d’eau au mélange précédent : quelle nouvelle contenance obtient-on ?",
     "4) Exprimer cette nouvelle contenance en millilitres."
    ]
   },
   {
    "numero": 9,
    "theme": "Somme et encadrement",
    "niveau": 2,
    "enonce": "On pose $E = 14{,}38 + 27{,}85$.",
    "questions": [
     "1) Calculer la valeur exacte de $E$.",
     "2) Encadrer $E$ à l'unité près.",
     "3) Encadrer $E$ au dixième près.",
     "4) Donner l'arrondi de $E$ à l'unité."
    ]
   },
   {
    "numero": 10,
    "theme": "Programme de calcul",
    "niveau": 2,
    "enonce": "On considère le programme suivant : « Choisir un nombre, lui ajouter $4{,}8$, puis ajouter $2{,}7$ au résultat ».",
    "questions": [
     "1) Appliquer ce programme au nombre $7{,}5$.",
     "2) Appliquer ce programme au nombre $12{,}6$.",
     "3) Quel nombre obtient-on si on part de $0$ ?",
     "4) Expliquer pourquoi ce programme revient à ajouter $7{,}5$ en une seule étape."
    ]
   }
  ],
  "partieB": [
   {
    "numero": 11,
    "theme": "Achats de tissu à Sandaga (Dakar)",
    "niveau": 2,
    "bareme": "5 points",
    "enonce": "Au marché Sandaga à Dakar, Sokhna achète $3{,}5\\text{ m}$ de tissu wax pour $14\\,500\\text{ FCFA}$, $2{,}25\\text{ m}$ de bazin pour $9\\,250\\text{ FCFA}$ et des boutons pour $1\\,250\\text{ FCFA}$.",
    "questions": [
     "1) Quelle longueur totale de tissu Sokhna a-t-elle achetée ?",
     "2) Calculer le montant total de ses achats en FCFA.",
     "3) Elle achète en plus du fil à $750\\text{ FCFA}$ : quelle devient sa dépense totale ?"
    ]
   },
   {
    "numero": 12,
    "theme": "Budget mensuel d’une famille à Thiès",
    "niveau": 2,
    "bareme": "5 points",
    "enonce": "Une famille de Thiès paie ce mois-ci $8\\,450\\text{ FCFA}$ pour l'eau, $14\\,750\\text{ FCFA}$ pour l'électricité et $5\\,800\\text{ FCFA}$ pour le téléphone et internet.",
    "questions": [
     "1) Calculer le total des trois factures.",
     "2) La famille dépense également $12\\,500\\text{ FCFA}$ pour le transport scolaire. Quel est le montant global de ces dépenses ?",
     "3) Le mois suivant, la facture d’électricité augmente de $1\\,650\\text{ FCFA}$. Quel sera le nouveau montant global si les autres dépenses ne changent pas ?"
    ]
   },
   {
    "numero": 13,
    "theme": "Récolte de mangues en Casamance",
    "niveau": 2,
    "bareme": "4 points",
    "enonce": "Dans un verger près de Ziguinchor, trois paniers de mangues pèsent respectivement $48{,}5\\text{ kg}$, $62{,}75\\text{ kg}$ et $38{,}75\\text{ kg}$.",
    "questions": [
     "1) Calculer la masse totale des trois paniers.",
     "2) On ajoute un quatrième panier de $15{,}4\\text{ kg}$. Quelle est la nouvelle masse totale ?",
     "3) Ce total dépasse-t-il $160\\text{ kg}$ ? De combien ?"
    ]
   },
   {
    "numero": 14,
    "theme": "Tournée de livraison entre Kaolack et Fatick",
    "niveau": 2,
    "bareme": "5 points",
    "enonce": "Un livreur part de Kaolack, parcourt $45{,}6\\text{ km}$ jusqu’à Fatick, puis $18{,}4\\text{ km}$ jusqu’à Foundiougne et enfin $32{,}25\\text{ km}$ jusqu’à un village voisin.",
    "questions": [
     "1) Calculer la distance totale parcourue à l'aller.",
     "2) Il revient par le même itinéraire en sens inverse. Quelle distance totale parcourt-il aller-retour ?",
     "3) S’il effectue le lendemain un trajet supplémentaire de $7{,}5\\text{ km}$, quelle distance aura-t-il parcourue sur les deux jours ?"
    ]
   },
   {
    "numero": 15,
    "theme": "Bibliothèque scolaire à Saint-Louis",
    "niveau": 2,
    "bareme": "5 points",
    "enonce": "Pour enrichir sa bibliothèque, un collège de Saint-Louis reçoit trois dons : $15\\,500\\text{ FCFA}$ de l'association des parents, $22\\,750\\text{ FCFA}$ d'anciens élèves et $11\\,750\\text{ FCFA}$ de la mairie.",
    "questions": [
     "1) Calculer le montant total des dons reçus.",
     "2) La bibliothèque commande des romans pour $18\\,400\\text{ FCFA}$ et des manuels pour $24\\,600\\text{ FCFA}$. Calculer le montant total de la commande.",
     "3) Les dons reçus couvrent-ils cette commande ?"
    ]
   },
   {
    "numero": 16,
    "theme": "Relais d’athlétisme à Louga",
    "niveau": 3,
    "bareme": "6 points",
    "enonce": "Lors d’une compétition scolaire à Louga, les quatre coureurs d’un relais $4 \\times 100\\text{ m}$ réalisent les temps suivants : Aminata $12{,}45\\text{ s}$, Babacar $11{,}8\\text{ s}$, Coumba $12{,}15\\text{ s}$ et Daouda $11{,}6\\text{ s}$.",
    "questions": [
     "1) En regroupant astucieusement les temps, calculer le temps total de l’équipe.",
     "2) Le record régional était de $47{,}5\\text{ s}$. L’équipe a-t-elle battu le record ?",
     "3) Quelle est la somme des temps des deux premiers coureurs ? Et celle des deux derniers ?"
    ]
   }
  ],
  "corrigesServeur": true
 },
 {
  "id": "td-6eme-mathematiques-soustraction-deux-nombres-decimaux",
  "lessonId": "6eme-maths-03-soustraction-decimaux",
  "classId": "6eme",
  "subjectId": "mathematiques",
  "classe": "6ème",
  "matiere": "Mathématiques",
  "leconNumero": 3,
  "leconTitre": "Soustraction de deux nombres décimaux arithmétiques",
  "duration": "1 h 15",
  "intro": "Ce TD accompagne la troisième leçon de 6ème sur la soustraction des nombres décimaux arithmétiques. Commence par les 10 exercices guidés de la Partie A pour maîtriser la pose en colonne, les retenues et la vérification par l'addition, puis résous les 6 problèmes concrets de la Partie B.",
  "rappels": [
   "Dans la soustraction $a - b = d$, $a$ et $b$ sont les termes et $d$ est la différence.",
   "Dans les nombres décimaux arithmétiques, la différence $a - b$ existe uniquement si $a \\ge b$.",
   "La soustraction n’est pas commutative : en général, $a - b \\neq b - a$.",
   "Égalité fondamentale : $a - b = d$ équivaut à $b + d = a$, ce qui permet de vérifier toute soustraction par une addition.",
   "On ne change pas la différence de deux nombres si on ajoute ou si on retranche le même nombre aux deux termes : $a - b = (a + k) - (b + k)$.",
   "Pour poser une soustraction décimale, on aligne les virgules et on complète si besoin la partie décimale avec des zéros."
  ],
  "methode": [
   "Vérifier d'abord que le premier terme est supérieur ou égal au second.",
   "Aligner les virgules verticalement et ajouter des zéros inutiles à droite pour avoir le même nombre de décimales.",
   "Effectuer la soustraction colonne par colonne de la droite vers la gauche en gérant soigneusement les retenues.",
   "Contrôler le résultat en additionnant la différence trouvée et le second terme : on doit retrouver le premier terme."
  ],
  "partieA": [
   {
    "numero": 1,
    "theme": "Vocabulaire et condition d'existence",
    "niveau": 1,
    "enonce": "On considère les expressions $18{,}5 - 7{,}2$ et $6{,}4 - 9{,}1$.",
    "questions": [
     "1) Comment appelle-t-on le résultat de la soustraction $18{,}5 - 7{,}2$ ?",
     "2) Calculer $18{,}5 - 7{,}2$.",
     "3) La soustraction $6{,}4 - 9{,}1$ est-elle possible dans les nombres décimaux arithmétiques ? Justifier.",
     "4) La soustraction est-elle commutative ? Donner un exemple."
    ]
   },
   {
    "numero": 2,
    "theme": "Soustractions simples sans retenue",
    "niveau": 1,
    "enonce": "Effectuer les soustractions suivantes.",
    "questions": [
     "1) Calculer $18{,}9 - 6{,}4$.",
     "2) Calculer $45{,}78 - 12{,}35$.",
     "3) Calculer $9{,}6 - 0{,}2$.",
     "4) Calculer $128{,}5 - 104{,}1$."
    ]
   },
   {
    "numero": 3,
    "theme": "Soustractions avec retenues",
    "niveau": 1,
    "enonce": "Poser et effectuer les soustractions suivantes.",
    "questions": [
     "1) Calculer $23{,}4 - 8{,}7$.",
     "2) Calculer $51{,}23 - 19{,}68$.",
     "3) Calculer $14{,}05 - 6{,}48$.",
     "4) Calculer $102{,}3 - 47{,}85$."
    ]
   },
   {
    "numero": 4,
    "theme": "Soustraire un décimal à un entier",
    "niveau": 1,
    "enonce": "Compléter la partie décimale par des zéros puis calculer.",
    "questions": [
     "1) Calculer $10 - 3{,}45$.",
     "2) Calculer $50 - 18{,}7$.",
     "3) Calculer $100 - 0{,}25$.",
     "4) Calculer $25 - 9{,}08$."
    ]
   },
   {
    "numero": 5,
    "theme": "Soustractions à trous",
    "niveau": 2,
    "enonce": "Compléter chaque égalité avec le nombre décimal qui convient.",
    "questions": [
     "1) $15{,}8 - \\dots = 9{,}3$.",
     "2) $\\dots - 4{,}7 = 12{,}5$.",
     "3) $20 - \\dots = 13{,}45$.",
     "4) $\\dots - 0{,}85 = 3{,}15$."
    ]
   },
   {
    "numero": 6,
    "theme": "Propriété de conservation de la différence",
    "niveau": 2,
    "enonce": "Utiliser la propriété $a - b = (a + k) - (b + k)$ pour calculer mentalement.",
    "questions": [
     "1) Calculer $43{,}7 - 19{,}8$ en ajoutant $0{,}2$ aux deux termes.",
     "2) Calculer $82{,}4 - 29{,}9$ en ajoutant $0{,}1$ aux deux termes.",
     "3) Calculer $65{,}3 - 19{,}7$.",
     "4) Calculer $120{,}5 - 49{,}5$."
    ]
   },
   {
    "numero": 7,
    "theme": "Contrôle par l'addition",
    "niveau": 1,
    "enonce": "On veut vérifier les résultats de deux soustractions posées.",
    "questions": [
     "1) Calculer $41{,}2 - 17{,}65$ puis vérifier par une addition.",
     "2) Un élève affirme que $35{,}4 - 18{,}7 = 17{,}7$. Est-ce exact ? Justifier par une addition.",
     "3) Corriger le résultat de la question 2 si nécessaire.",
     "4) Calculer $60{,}04 - 24{,}8$."
    ]
   },
   {
    "numero": 8,
    "theme": "Suites de calculs avec additions et soustractions",
    "niveau": 2,
    "enonce": "Calculer les expressions suivantes en respectant les parenthèses et l’ordre de gauche à droite.",
    "questions": [
     "1) Calculer $A = 25{,}4 - 8{,}6 + 3{,}2$.",
     "2) Calculer $B = 40 - (12{,}5 + 7{,}5)$.",
     "3) Calculer $C = 18{,}75 - 4{,}25 - 6{,}5$.",
     "4) Calculer $D = 52{,}3 - (19{,}8 - 7{,}5)$."
    ]
   },
   {
    "numero": 9,
    "theme": "Écarts et comparaisons",
    "niveau": 2,
    "enonce": "Calculer les écarts entre grandeurs.",
    "questions": [
     "1) De combien $14{,}6$ est-il supérieur à $9{,}85$ ?",
     "2) Quelle est la différence entre $100{,}2$ et $99{,}85$ ?",
     "3) Quel nombre faut-il retrancher à $27{,}5$ pour obtenir $18{,}9$ ?",
     "4) Quel nombre faut-il ajouter à $13{,}45$ pour obtenir $20$ ?"
    ]
   },
   {
    "numero": 10,
    "theme": "Petites situations de mesure",
    "niveau": 2,
    "enonce": "Résoudre rapidement ces deux courtes situations.",
    "questions": [
     "1) D'une corde de $8{,}5\\text{ m}$, on coupe un morceau de $2{,}75\\text{ m}$. Quelle longueur reste-t-il ?",
     "2) Un sac de $5\\text{ kg}$ de sucre perd $1{,}85\\text{ kg}$ après utilisation. Quelle masse reste-t-il ?",
     "3) On coupe encore $1{,}75\\text{ m}$ sur le reste de la corde : quelle longueur finale reste-t-il ?",
     "4) Convertir cette longueur finale en centimètres."
    ]
   }
  ],
  "partieB": [
   {
    "numero": 11,
    "theme": "Rendu de monnaie au marché de Dakar",
    "niveau": 2,
    "bareme": "5 points",
    "enonce": "Awa va au marché avec un billet de $10\\,000\\text{ FCFA}$. Elle achète du riz pour $4\\,250\\text{ FCFA}$ et de l’huile pour $2\\,850\\text{ FCFA}$.",
    "questions": [
     "1) Calculer le montant total de ses achats.",
     "2) Combien lui reste-t-il après avoir payé ?",
     "3) Sur le chemin du retour, elle paie $350\\text{ FCFA}$ pour le car. Quelle somme rapporte-t-elle à la maison ?"
    ]
   },
   {
    "numero": 12,
    "theme": "Réservoir d'eau à Rufisque",
    "niveau": 2,
    "bareme": "5 points",
    "enonce": "Une cuve d'eau familiale à Rufisque contient $1\\,500\\text{ L}$. Le matin, on utilise $345{,}5\\text{ L}$ et l'après-midi, on utilise $412{,}75\\text{ L}$.",
    "questions": [
     "1) Quelle quantité totale d’eau a été utilisée dans la journée ?",
     "2) Quelle quantité d’eau reste-t-il dans la cuve le soir ?",
     "3) Combien de litres manque-t-il le soir pour remplir de nouveau la cuve à $1\\,500\\text{ L}$ ?"
    ]
   },
   {
    "numero": 13,
    "theme": "Épargne familiale à Thiès",
    "niveau": 2,
    "bareme": "4 points",
    "enonce": "Moussa souhaite économiser $85\\,000\\text{ FCFA}$ à Thiès pour offrir un cadeau familial. Il a déjà économisé $58\\,450\\text{ FCFA}$.",
    "questions": [
     "1) Combien lui manque-t-il encore pour atteindre son objectif ?",
     "2) Il reçoit une prime de $12\\,500\\text{ FCFA}$ qu’il ajoute à son épargne. Quelle somme lui manque-t-il désormais ?",
     "3) S’il économise ensuite $7\\,050\\text{ FCFA}$, atteindra-t-il $85\\,000\\text{ FCFA}$ ? Justifier."
    ]
   },
   {
    "numero": 14,
    "theme": "Atelier de couture à Kaolack",
    "niveau": 2,
    "bareme": "5 points",
    "enonce": "Un tailleur de Kaolack possède un rouleau de tissu neuf de $45\\text{ m}$. Il coupe successivement $12{,}4\\text{ m}$ pour des boubous, $8{,}75\\text{ m}$ pour des chemises et $15{,}6\\text{ m}$ pour des robes.",
    "questions": [
     "1) Calculer la longueur totale de tissu utilisée.",
     "2) Quelle longueur de tissu reste-t-il sur le rouleau ?",
     "3) Peut-il encore couper une pièce de $9\\text{ m}$ dans ce reste ? De combien manque-t-il ?"
    ]
   },
   {
    "numero": 15,
    "theme": "Récolte de riz dans la vallée à Podor",
    "niveau": 3,
    "bareme": "5 points",
    "enonce": "Un producteur de Podor récolte $312{,}4\\text{ kg}$ de riz sur la parcelle A et $278{,}85\\text{ kg}$ sur la parcelle B.",
    "questions": [
     "1) De combien de kilogrammes la récolte de la parcelle A dépasse-t-elle celle de la parcelle B ?",
     "2) Il vend $150{,}5\\text{ kg}$ de la parcelle A. Quelle masse reste-t-il sur la parcelle A ?",
     "3) Quelle est alors la nouvelle différence entre la parcelle B et ce qui reste de la parcelle A ?"
    ]
   },
   {
    "numero": 16,
    "theme": "Budget d’une sortie scolaire à Gorée",
    "niveau": 3,
    "bareme": "6 points",
    "enonce": "Une classe de 6ème dispose d'un budget de $120\\,000\\text{ FCFA}$ pour une excursion pédagogique sur l'île de Gorée. Les billets de chaloupe coûtent $48\\,500\\text{ FCFA}$, les repas $37\\,250\\text{ FCFA}$ et les visites guidées $18\\,400\\text{ FCFA}$.",
    "questions": [
     "1) Calculer la dépense totale de la sortie.",
     "2) Quelle somme reste-t-il dans le budget après la sortie ?",
     "3) La classe veut acheter $3$ albums photos souvenirs à $5\\,000\\text{ FCFA}$ l’unité avec le reste du budget. Aura-t-elle assez d’argent ? Quelle somme restera-t-il après cet achat ?"
    ]
   }
  ],
  "corrigesServeur": true
 }
];

export const CURATED_TD_DOCUMENTS = [
 {
  "id": "3eme-maths-01-racine-carree",
  "lessonId": "3eme-maths-01-racine-carree",
  "classId": "3eme",
  "classLabel": "3ème",
  "subjectId": "maths",
  "subjectLabel": "MATHÉMATIQUES",
  "title": "TD n° 1 — Racines carrées & Calculs sur les radicaux",
  "duration": "1 h 30",
  "howToUse": "Ce cahier de Travaux Dirigés complète la leçon du programme officiel de 3ème (BFEM). Traite d’abord les exercices de la Partie A pour fixer les automatismes, puis aborde les problèmes de la Partie B au brouillon avant de consulter les corrigés regroupés en seconde partie.",
  "summaryTable": {
   "partA": "Exercices guidés (calculs directs, simplifications et expressions conjuguées)",
   "partB": "Problèmes de synthèse (géométrie appliquée et situations concrètes au Sénégal)"
  },
  "rappels": [
   "Pour tout réel positif \\(a \\ge 0\\), \\(\\sqrt{a}\\) est l’unique réel positif dont le carré vaut \\(a\\) : \\((\\sqrt{a})^2 = a\\).",
   "Pour tout réel \\(x\\), \\(\\sqrt{x^2} = |x|\\). En particulier, si \\(x \\ge 0\\), \\(\\sqrt{x^2} = x\\).",
   "Produit et quotient (\\(a \\ge 0, b > 0\\)) : \\(\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b}\\) et \\(\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}\\).",
   "Attention : en général, \\(\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}\\).",
   "Expression conjuguée : \\((\\sqrt{a} - \\sqrt{b})(\\sqrt{a} + \\sqrt{b}) = a - b\\) permet de rendre rationnel un dénominateur."
  ],
  "methode": [
   "Identifier le plus grand carré parfait (4, 9, 16, 25, 36, 49, 64, 81, 100...) qui divise le radicande.",
   "Décomposer le radical avec la propriété \\(\\sqrt{k^2 \\times b} = k\\sqrt{b}\\).",
   "Regrouper les termes semblables contenant le même radical \\(\\sqrt{b}\\).",
   "Pour supprimer un radical au dénominateur, multiplier numérateur et dénominateur par l’expression conjuguée."
  ],
  "partATitle": "Exercices guidés — Automatismes et calculs",
  "partAExercises": [
   {
    "num": 1,
    "theme": "Simplification de radicaux",
    "difficulty": 1,
    "context": "Au tableau du collège de Thiès, le professeur propose trois écritures à réduire.",
    "questions": [
     "1) Écrire \\(A = \\sqrt{45} + \\sqrt{20} - \\sqrt{80}\\) sous la forme \\(a\\sqrt{5}\\).",
     "2) Simplifier \\(B = 3\\sqrt{12} - 2\\sqrt{27} + \\sqrt{75}\\).",
     "3) Calculer la valeur exacte de \\(C = (\\sqrt{7} - 2)(\\sqrt{7} + 2)\\)."
    ]
   },
   {
    "num": 2,
    "theme": "Dénominateur rationnel",
    "difficulty": 2,
    "context": "Dans une épreuve d’entraînement du BFEM à Dakar, on demande de comparer deux quotients.",
    "questions": [
     "1) Rendre rationnel le dénominateur de \\(D = \\frac{4}{\\sqrt{5} - 1}\\).",
     "2) Rendre rationnel le dénominateur de \\(E = \\frac{\\sqrt{3} + 1}{\\sqrt{3} - 1}\\).",
     "3) Vérifier que \\(E - 2 = \\sqrt{3}\\)."
    ]
   }
  ],
  "partBTitle": "Problèmes de synthèse — Contexte sénégalais",
  "partBExercises": [
   {
    "num": 3,
    "theme": "Parcelle maraîchère à Niayes",
    "difficulty": 2,
    "context": "Un maraîcher de la zone des Niayes possède un terrain rectangulaire de longueur \\(L = 6\\sqrt{5}\\text{ m}\\) et de largeur \\(\\ell = 2\\sqrt{5}\\text{ m}\\). Il souhaite l’entourer d’un grillage vendu à 1 500 FCFA le mètre.",
    "questions": [
     "1) Calculer le périmètre exact \\(P\\) du terrain sous la forme \\(a\\sqrt{5}\\).",
     "2) Calculer l’aire exacte \\(\\mathcal{A}\\) du terrain en \\(\\text{m}^2\\).",
     "3) En prenant \\(\\sqrt{5} \\approx 2,24\\), estimer le coût du grillage en FCFA."
    ]
   },
   {
    "num": 4,
    "theme": "Diagonale d’une cour carrée à Saint-Louis",
    "difficulty": 3,
    "context": "Une cour carrée dans le quartier de Sor à Saint-Louis a une aire de \\(98\\text{ m}^2\\). Un élève de 3ème veut calculer la longueur de sa diagonale pour tendre une guirlande.",
    "questions": [
     "1) Exprimer le côté \\(c\\) du carré sous la forme \\(a\\sqrt{2}\\).",
     "2) À l’aide du théorème de Pythagore, montrer que la diagonale \\(d\\) est un nombre entier.",
     "3) Quelle longueur de guirlande faut-il prévoir pour les deux diagonales ?"
    ]
   }
  ],
  "corrigesServeur": true
 }
];
