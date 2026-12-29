export default {
  id: 'td-6eme-mathematiques-addition-deux-nombres-decimaux',
  lessonId: '6eme-maths-02-addition-decimaux',
  classId: '6eme',
  subjectId: 'mathematiques',
  classe: '6ème',
  matiere: 'Mathématiques',
  leconNumero: 2,
  leconTitre: 'Addition de deux nombres décimaux',
  duration: '1 h 15',
  intro:
    "Ce TD accompagne la deuxième leçon du programme de 6ème sur l'addition des nombres décimaux. Travaille les 10 exercices guidés de la Partie A pour automatiser l'alignement des virgules et le calcul astucieux, puis résous les 6 problèmes sénégalais de la Partie B avant de consulter les corrigés détaillés.",
  rappels: [
    "Dans une addition $a + b = s$, les nombres $a$ et $b$ sont appelés les termes et le résultat $s$ est la somme.",
    'Pour poser une addition de nombres décimaux, on aligne verticalement les virgules (les unités sous les unités, les dixièmes sous les dixièmes, etc.).',
    "L'addition est commutative : on peut changer l'ordre des termes sans changer la somme ($a + b = b + a$).",
    "L'addition est associative : dans une somme de plusieurs termes, on peut regrouper les termes de son choix ($a + b + c = (a + c) + b$).",
    'Ajouter $0$ à un nombre ne change pas ce nombre ($a + 0 = a$).',
    "Un ordre de grandeur permet de contrôler rapidement le résultat d'une addition en remplaçant chaque terme par une valeur proche facile à additionner."
  ],
  methode: [
    'Estimer un ordre de grandeur avant de calculer pour détecter toute erreur de virgule.',
    'Aligner les virgules en colonne et compléter les rangs manquants avec des zéros si nécessaire.',
    'Lorsqu’il y a plusieurs termes, repérer d’abord ceux dont les parties décimales s’additionnent pour donner un entier (ex. $0{,}4 + 0{,}6 = 1$).',
    'Rédiger une phrase réponse claire avec la bonne unité (FCFA, kg, km, m, s).'
  ],
  partieA: [
    {
      numero: 1,
      theme: 'Vocabulaire et ordre de grandeur',
      niveau: 1,
      enonce: 'On considère les deux sommes $S_1 = 14{,}8 + 25{,}1$ et $S_2 = 102{,}4 + 49{,}7$.',
      questions: [
        '1) Comment appelle-t-on les nombres $14{,}8$ et $25{,}1$ dans $S_1$ ?',
        "2) Donner un ordre de grandeur à l'unité de $S_1$, puis calculer sa valeur exacte.",
        "3) Donner un ordre de grandeur à l'unité de $S_2$, puis calculer sa valeur exacte.",
        '4) Vérifier si les résultats exacts sont cohérents avec les ordres de grandeur.'
      ]
    },
    {
      numero: 2,
      theme: 'Additions simples sans retenue',
      niveau: 1,
      enonce: 'Effectuer les additions suivantes.',
      questions: [
        '1) Calculer $12{,}3 + 4{,}5$.',
        '2) Calculer $20{,}14 + 3{,}62$.',
        '3) Calculer $0{,}41 + 0{,}58$.',
        '4) Calculer $103{,}2 + 24{,}7$.'
      ]
    },
    {
      numero: 3,
      theme: 'Additions avec retenues',
      niveau: 1,
      enonce: 'Poser et effectuer les additions suivantes en faisant attention aux retenues.',
      questions: [
        '1) Calculer $18{,}7 + 6{,}5$.',
        '2) Calculer $34{,}68 + 17{,}54$.',
        '3) Calculer $0{,}85 + 0{,}47$.',
        '4) Calculer $129{,}6 + 84{,}75$.'
      ]
    },
    {
      numero: 4,
      theme: 'Alignement des virgules (entiers et décimaux)',
      niveau: 1,
      enonce: 'Calculer les sommes suivantes en alignant correctement les unités.',
      questions: [
        '1) Calculer $15 + 4{,}35$.',
        '2) Calculer $100 + 0{,}08$.',
        '3) Calculer $27{,}4 + 13$.',
        '4) Calculer $6 + 0{,}95 + 1{,}05$.'
      ]
    },
    {
      numero: 5,
      theme: 'Calcul astucieux (commutativité et associativité)',
      niveau: 2,
      enonce: 'Regrouper astucieusement les termes pour calculer mentalement chaque somme.',
      questions: [
        '1) Calculer $A = 13{,}4 + 8{,}7 + 6{,}6$.',
        '2) Calculer $B = 24{,}25 + 15{,}8 + 5{,}75 + 4{,}2$.',
        '3) Calculer $C = 0{,}35 + 12{,}9 + 0{,}65$.',
        '4) Calculer $D = 19{,}1 + 7{,}4 + 0{,}9 + 2{,}6$.'
      ]
    },
    {
      numero: 6,
      theme: 'Additions à trous',
      niveau: 2,
      enonce: 'Trouver le nombre décimal manquant dans chaque égalité.',
      questions: [
        '1) $\\dots + 4{,}5 = 12$.',
        '2) $18{,}4 + \\dots = 25{,}9$.',
        '3) $\\dots + 0{,}75 = 1$.',
        '4) $32{,}6 + \\dots = 50$.'
      ]
    },
    {
      numero: 7,
      theme: 'Addition et périmètres',
      niveau: 1,
      enonce: 'On mesure les côtés de deux figures tracées dans le cahier de géométrie.',
      questions: [
        "1) Calculer le périmètre d'un triangle dont les côtés mesurent $4{,}5\\text{ cm}$, $6{,}8\\text{ cm}$ et $5{,}7\\text{ cm}$.",
        "2) Calculer le périmètre d'un quadrilatère dont les côtés mesurent $2{,}4\\text{ cm}$, $3{,}6\\text{ cm}$, $1{,}8\\text{ cm}$ et $4{,}2\\text{ cm}$.",
        '3) Quelle est la somme des deux périmètres ?',
        '4) Convertir cette somme en millimètres.'
      ]
    },
    {
      numero: 8,
      theme: 'Additions de masses et de contenances',
      niveau: 2,
      enonce: 'À la cuisine, on mélange plusieurs ingrédients pesés et mesurés.',
      questions: [
        '1) Calculer la masse totale de $1{,}25\\text{ kg} + 2{,}4\\text{ kg} + 0{,}35\\text{ kg}$.',
        '2) Calculer la contenance totale de $1{,}5\\text{ L} + 0{,}75\\text{ L} + 2{,}25\\text{ L}$.',
        '3) On ajoute $0{,}85\\text{ L}$ d’eau au mélange précédent : quelle nouvelle contenance obtient-on ?',
        '4) Exprimer cette nouvelle contenance en millilitres.'
      ]
    },
    {
      numero: 9,
      theme: 'Somme et encadrement',
      niveau: 2,
      enonce: 'On pose $E = 14{,}38 + 27{,}85$.',
      questions: [
        '1) Calculer la valeur exacte de $E$.',
        "2) Encadrer $E$ à l'unité près.",
        '3) Encadrer $E$ au dixième près.',
        "4) Donner l'arrondi de $E$ à l'unité."
      ]
    },
    {
      numero: 10,
      theme: 'Programme de calcul',
      niveau: 2,
      enonce: "On considère le programme suivant : « Choisir un nombre, lui ajouter $4{,}8$, puis ajouter $2{,}7$ au résultat ».",
      questions: [
        '1) Appliquer ce programme au nombre $7{,}5$.',
        '2) Appliquer ce programme au nombre $12{,}6$.',
        '3) Quel nombre obtient-on si on part de $0$ ?',
        '4) Expliquer pourquoi ce programme revient à ajouter $7{,}5$ en une seule étape.'
      ]
    }
  ],
  partieB: [
    {
      numero: 11,
      theme: 'Achats de tissu à Sandaga (Dakar)',
      niveau: 2,
      bareme: '5 points',
      enonce:
        'Au marché Sandaga à Dakar, Sokhna achète $3{,}5\\text{ m}$ de tissu wax pour $14\\,500\\text{ FCFA}$, $2{,}25\\text{ m}$ de bazin pour $9\\,250\\text{ FCFA}$ et des boutons pour $1\\,250\\text{ FCFA}$.',
      questions: [
        '1) Quelle longueur totale de tissu Sokhna a-t-elle achetée ?',
        '2) Calculer le montant total de ses achats en FCFA.',
        '3) Elle achète en plus du fil à $750\\text{ FCFA}$ : quelle devient sa dépense totale ?'
      ]
    },
    {
      numero: 12,
      theme: 'Budget mensuel d’une famille à Thiès',
      niveau: 2,
      bareme: '5 points',
      enonce:
        "Une famille de Thiès paie ce mois-ci $8\\,450\\text{ FCFA}$ pour l'eau, $14\\,750\\text{ FCFA}$ pour l'électricité et $5\\,800\\text{ FCFA}$ pour le téléphone et internet.",
      questions: [
        '1) Calculer le total des trois factures.',
        '2) La famille dépense également $12\\,500\\text{ FCFA}$ pour le transport scolaire. Quel est le montant global de ces dépenses ?',
        '3) Le mois suivant, la facture d’électricité augmente de $1\\,650\\text{ FCFA}$. Quel sera le nouveau montant global si les autres dépenses ne changent pas ?'
      ]
    },
    {
      numero: 13,
      theme: 'Récolte de mangues en Casamance',
      niveau: 2,
      bareme: '4 points',
      enonce:
        'Dans un verger près de Ziguinchor, trois paniers de mangues pèsent respectivement $48{,}5\\text{ kg}$, $62{,}75\\text{ kg}$ et $38{,}75\\text{ kg}$.',
      questions: [
        '1) Calculer la masse totale des trois paniers.',
        "2) On ajoute un quatrième panier de $15{,}4\\text{ kg}$. Quelle est la nouvelle masse totale ?",
        '3) Ce total dépasse-t-il $160\\text{ kg}$ ? De combien ?'
      ]
    },
    {
      numero: 14,
      theme: 'Tournée de livraison entre Kaolack et Fatick',
      niveau: 2,
      bareme: '5 points',
      enonce:
        'Un livreur part de Kaolack, parcourt $45{,}6\\text{ km}$ jusqu’à Fatick, puis $18{,}4\\text{ km}$ jusqu’à Foundiougne et enfin $32{,}25\\text{ km}$ jusqu’à un village voisin.',
      questions: [
        "1) Calculer la distance totale parcourue à l'aller.",
        '2) Il revient par le même itinéraire en sens inverse. Quelle distance totale parcourt-il aller-retour ?',
        '3) S’il effectue le lendemain un trajet supplémentaire de $7{,}5\\text{ km}$, quelle distance aura-t-il parcourue sur les deux jours ?'
      ]
    },
    {
      numero: 15,
      theme: 'Bibliothèque scolaire à Saint-Louis',
      niveau: 2,
      bareme: '5 points',
      enonce:
        "Pour enrichir sa bibliothèque, un collège de Saint-Louis reçoit trois dons : $15\\,500\\text{ FCFA}$ de l'association des parents, $22\\,750\\text{ FCFA}$ d'anciens élèves et $11\\,750\\text{ FCFA}$ de la mairie.",
      questions: [
        '1) Calculer le montant total des dons reçus.',
        '2) La bibliothèque commande des romans pour $18\\,400\\text{ FCFA}$ et des manuels pour $24\\,600\\text{ FCFA}$. Calculer le montant total de la commande.',
        '3) Les dons reçus couvrent-ils cette commande ?'
      ]
    },
    {
      numero: 16,
      theme: 'Relais d’athlétisme à Louga',
      niveau: 3,
      bareme: '6 points',
      enonce:
        'Lors d’une compétition scolaire à Louga, les quatre coureurs d’un relais $4 \\times 100\\text{ m}$ réalisent les temps suivants : Aminata $12{,}45\\text{ s}$, Babacar $11{,}8\\text{ s}$, Coumba $12{,}15\\text{ s}$ et Daouda $11{,}6\\text{ s}$.',
      questions: [
        '1) En regroupant astucieusement les temps, calculer le temps total de l’équipe.',
        '2) Le record régional était de $47{,}5\\text{ s}$. L’équipe a-t-elle battu le record ?',
        '3) Quelle est la somme des temps des deux premiers coureurs ? Et celle des deux derniers ?'
      ]
    }
  ],
  corrigesA: [
    {
      numero: 1,
      reponses: [
        '1) $14{,}8$ et $25{,}1$ sont les termes de la somme $S_1$.',
        "2) Ordre de grandeur : $15 + 25 = 40$. Calcul exact : $14{,}8 + 25{,}1 = 39{,}9$.",
        "3) Ordre de grandeur : $102 + 50 = 152$. Calcul exact : $102{,}4 + 49{,}7 = 152{,}1$.",
        '4) Oui, $39{,}9$ est très proche de $40$ et $152{,}1$ est très proche de $152$.'
      ]
    },
    {
      numero: 2,
      reponses: [
        '1) $12{,}3 + 4{,}5 = 16{,}8$.',
        '2) $20{,}14 + 3{,}62 = 23{,}76$.',
        '3) $0{,}41 + 0{,}58 = 0{,}99$.',
        '4) $103{,}2 + 24{,}7 = 127{,}9$.'
      ]
    },
    {
      numero: 3,
      reponses: [
        '1) $18{,}7 + 6{,}5 = 25{,}2$.',
        '2) $34{,}68 + 17{,}54 = 52{,}22$.',
        '3) $0{,}85 + 0{,}47 = 1{,}32$.',
        '4) $129{,}60 + 84{,}75 = 214{,}35$.'
      ]
    },
    {
      numero: 4,
      reponses: [
        '1) $15{,}00 + 4{,}35 = 19{,}35$.',
        '2) $100{,}00 + 0{,}08 = 100{,}08$.',
        '3) $27{,}4 + 13{,}0 = 40{,}4$.',
        '4) $6 + (0{,}95 + 1{,}05) = 6 + 2 = 8$.'
      ]
    },
    {
      numero: 5,
      reponses: [
        '1) $A = (13{,}4 + 6{,}6) + 8{,}7 = 20 + 8{,}7 = 28{,}7$.',
        '2) $B = (24{,}25 + 5{,}75) + (15{,}8 + 4{,}2) = 30 + 20 = 50$.',
        '3) $C = (0{,}35 + 0{,}65) + 12{,}9 = 1 + 12{,}9 = 13{,}9$.',
        '4) $D = (19{,}1 + 0{,}9) + (7{,}4 + 2{,}6) = 20 + 10 = 30$.'
      ]
    },
    {
      numero: 6,
      reponses: [
        '1) $7{,}5 + 4{,}5 = 12$.',
        '2) $18{,}4 + 7{,}5 = 25{,}9$.',
        '3) $0{,}25 + 0{,}75 = 1$.',
        '4) $32{,}6 + 17{,}4 = 50$.'
      ]
    },
    {
      numero: 7,
      reponses: [
        '1) $4{,}5 + 6{,}8 + 5{,}7 = (4{,}5 + 5{,}7) + 6{,}8 = 10{,}2 + 6{,}8 = 17\\text{ cm}$.',
        '2) $2{,}4 + 3{,}6 + 1{,}8 + 4{,}2 = 6 + 6 = 12\\text{ cm}$.',
        '3) Somme des deux périmètres : $17 + 12 = 29\\text{ cm}$.',
        '4) En millimètres : $29 \\times 10 = 290\\text{ mm}$.'
      ]
    },
    {
      numero: 8,
      reponses: [
        '1) $(1{,}25 + 0{,}35) + 2{,}4 = 1{,}6 + 2{,}4 = 4\\text{ kg}$.',
        '2) $(0{,}75 + 2{,}25) + 1{,}5 = 3 + 1{,}5 = 4{,}5\\text{ L}$.',
        '3) $4{,}5 + 0{,}85 = 5{,}35\\text{ L}$.',
        '4) $5{,}35 \\times 1\\,000 = 5\\,350\\text{ mL}$.'
      ]
    },
    {
      numero: 9,
      reponses: [
        '1) $E = 14{,}38 + 27{,}85 = 42{,}23$.',
        "2) Encadrement à l'unité : $42 < 42{,}23 < 43$.",
        '3) Encadrement au dixième : $42{,}2 < 42{,}23 < 42{,}3$.',
        "4) Comme le chiffre des dixièmes est $2 < 5$, l'arrondi à l'unité est $42$."
      ]
    },
    {
      numero: 10,
      reponses: [
        '1) $7{,}5 + 4{,}8 + 2{,}7 = 7{,}5 + 7{,}5 = 15$.',
        '2) $12{,}6 + 4{,}8 + 2{,}7 = 12{,}6 + 7{,}5 = 20{,}1$.',
        '3) $0 + 4{,}8 + 2{,}7 = 7{,}5$.',
        "4) Par associativité de l'addition, ajouter $4{,}8$ puis $2{,}7$ revient à ajouter $4{,}8 + 2{,}7 = 7{,}5$."
      ]
    }
  ],
  corrigesB: [
    {
      numero: 11,
      reponses: [
        '1) Longueur totale de tissu : $3{,}5 + 2{,}25 = 5{,}75\\text{ m}$.',
        '2) Montant total : $14\\,500 + 9\\,250 + 1\\,250 = 14\\,500 + 10\\,500 = 25\\,000\\text{ FCFA}$.',
        '3) Nouvelle dépense totale : $25\\,000 + 750 = 25\\,750\\text{ FCFA}$.'
      ]
    },
    {
      numero: 12,
      reponses: [
        '1) Total des trois factures : $8\\,450 + 14\\,750 + 5\\,800 = 23\\,200 + 5\\,800 = 29\\,000\\text{ FCFA}$.',
        '2) Montant global : $29\\,000 + 12\\,500 = 41\\,500\\text{ FCFA}$.',
        '3) Nouveau montant global : $41\\,500 + 1\\,650 = 43\\,150\\text{ FCFA}$.'
      ]
    },
    {
      numero: 13,
      reponses: [
        '1) Masse des trois paniers : $48{,}5 + (62{,}75 + 38{,}75) = 48{,}5 + 101{,}5 = 150\\text{ kg}$.',
        '2) Nouvelle masse totale : $150 + 15{,}4 = 165{,}4\\text{ kg}$.',
        '3) Oui, $165{,}4 > 160$ : elle dépasse $160\\text{ kg}$ de $5{,}4\\text{ kg}$.'
      ]
    },
    {
      numero: 14,
      reponses: [
        '1) Distance aller : $(45{,}6 + 18{,}4) + 32{,}25 = 64 + 32{,}25 = 96{,}25\\text{ km}$.',
        '2) Distance aller-retour : $96{,}25 + 96{,}25 = 192{,}5\\text{ km}$.',
        '3) Distance sur les deux jours : $192{,}5 + 7{,}5 = 200\\text{ km}$.'
      ]
    },
    {
      numero: 15,
      reponses: [
        '1) Total des dons : $15\\,500 + (22\\,750 + 11\\,750) = 15\\,500 + 34\\,500 = 50\\,000\\text{ FCFA}$.',
        '2) Total de la commande : $18\\,400 + 24\\,600 = 43\\,000\\text{ FCFA}$.',
        '3) Oui, car $50\\,000 > 43\\,000$ : les dons couvrent largement la commande.'
      ]
    },
    {
      numero: 16,
      reponses: [
        '1) Temps total : $(12{,}45 + 12{,}15) + (11{,}8 + 11{,}6) = 24{,}6 + 23{,}4 = 48\\text{ s}$.',
        "2) Non, car $48\\text{ s} > 47{,}5\\text{ s}$ (il manque $0{,}5\\text{ s}$ pour égaler le record).",
        '3) Deux premiers coureurs : $12{,}45 + 11{,}8 = 24{,}25\\text{ s}$. Deux derniers coureurs : $12{,}15 + 11{,}6 = 23{,}75\\text{ s}$.'
      ]
    }
  ]
};
