export default {
  id: 'td-6eme-mathematiques-soustraction-deux-nombres-decimaux',
  lessonId: '6eme-maths-03-soustraction-decimaux',
  classId: '6eme',
  subjectId: 'mathematiques',
  classe: '6ème',
  matiere: 'Mathématiques',
  leconNumero: 3,
  leconTitre: 'Soustraction de deux nombres décimaux arithmétiques',
  duration: '1 h 15',
  intro:
    "Ce TD accompagne la troisième leçon de 6ème sur la soustraction des nombres décimaux arithmétiques. Commence par les 10 exercices guidés de la Partie A pour maîtriser la pose en colonne, les retenues et la vérification par l'addition, puis résous les 6 problèmes concrets de la Partie B.",
  rappels: [
    'Dans la soustraction $a - b = d$, $a$ et $b$ sont les termes et $d$ est la différence.',
    'Dans les nombres décimaux arithmétiques, la différence $a - b$ existe uniquement si $a \\ge b$.',
    'La soustraction n’est pas commutative : en général, $a - b \\neq b - a$.',
    'Égalité fondamentale : $a - b = d$ équivaut à $b + d = a$, ce qui permet de vérifier toute soustraction par une addition.',
    "On ne change pas la différence de deux nombres si on ajoute ou si on retranche le même nombre aux deux termes : $a - b = (a + k) - (b + k)$.",
    'Pour poser une soustraction décimale, on aligne les virgules et on complète si besoin la partie décimale avec des zéros.'
  ],
  methode: [
    "Vérifier d'abord que le premier terme est supérieur ou égal au second.",
    'Aligner les virgules verticalement et ajouter des zéros inutiles à droite pour avoir le même nombre de décimales.',
    'Effectuer la soustraction colonne par colonne de la droite vers la gauche en gérant soigneusement les retenues.',
    "Contrôler le résultat en additionnant la différence trouvée et le second terme : on doit retrouver le premier terme."
  ],
  partieA: [
    {
      numero: 1,
      theme: "Vocabulaire et condition d'existence",
      niveau: 1,
      enonce: 'On considère les expressions $18{,}5 - 7{,}2$ et $6{,}4 - 9{,}1$.',
      questions: [
        '1) Comment appelle-t-on le résultat de la soustraction $18{,}5 - 7{,}2$ ?',
        '2) Calculer $18{,}5 - 7{,}2$.',
        '3) La soustraction $6{,}4 - 9{,}1$ est-elle possible dans les nombres décimaux arithmétiques ? Justifier.',
        '4) La soustraction est-elle commutative ? Donner un exemple.'
      ]
    },
    {
      numero: 2,
      theme: 'Soustractions simples sans retenue',
      niveau: 1,
      enonce: 'Effectuer les soustractions suivantes.',
      questions: [
        '1) Calculer $18{,}9 - 6{,}4$.',
        '2) Calculer $45{,}78 - 12{,}35$.',
        '3) Calculer $9{,}6 - 0{,}2$.',
        '4) Calculer $128{,}5 - 104{,}1$.'
      ]
    },
    {
      numero: 3,
      theme: 'Soustractions avec retenues',
      niveau: 1,
      enonce: 'Poser et effectuer les soustractions suivantes.',
      questions: [
        '1) Calculer $23{,}4 - 8{,}7$.',
        '2) Calculer $51{,}23 - 19{,}68$.',
        '3) Calculer $14{,}05 - 6{,}48$.',
        '4) Calculer $102{,}3 - 47{,}85$.'
      ]
    },
    {
      numero: 4,
      theme: "Soustraire un décimal à un entier",
      niveau: 1,
      enonce: 'Compléter la partie décimale par des zéros puis calculer.',
      questions: [
        '1) Calculer $10 - 3{,}45$.',
        '2) Calculer $50 - 18{,}7$.',
        '3) Calculer $100 - 0{,}25$.',
        '4) Calculer $25 - 9{,}08$.'
      ]
    },
    {
      numero: 5,
      theme: 'Soustractions à trous',
      niveau: 2,
      enonce: 'Compléter chaque égalité avec le nombre décimal qui convient.',
      questions: [
        '1) $15{,}8 - \\dots = 9{,}3$.',
        '2) $\\dots - 4{,}7 = 12{,}5$.',
        '3) $20 - \\dots = 13{,}45$.',
        '4) $\\dots - 0{,}85 = 3{,}15$.'
      ]
    },
    {
      numero: 6,
      theme: 'Propriété de conservation de la différence',
      niveau: 2,
      enonce: 'Utiliser la propriété $a - b = (a + k) - (b + k)$ pour calculer mentalement.',
      questions: [
        '1) Calculer $43{,}7 - 19{,}8$ en ajoutant $0{,}2$ aux deux termes.',
        '2) Calculer $82{,}4 - 29{,}9$ en ajoutant $0{,}1$ aux deux termes.',
        '3) Calculer $65{,}3 - 19{,}7$.',
        '4) Calculer $120{,}5 - 49{,}5$.'
      ]
    },
    {
      numero: 7,
      theme: "Contrôle par l'addition",
      niveau: 1,
      enonce: 'On veut vérifier les résultats de deux soustractions posées.',
      questions: [
        "1) Calculer $41{,}2 - 17{,}65$ puis vérifier par une addition.",
        '2) Un élève affirme que $35{,}4 - 18{,}7 = 17{,}7$. Est-ce exact ? Justifier par une addition.',
        '3) Corriger le résultat de la question 2 si nécessaire.',
        '4) Calculer $60{,}04 - 24{,}8$.'
      ]
    },
    {
      numero: 8,
      theme: 'Suites de calculs avec additions et soustractions',
      niveau: 2,
      enonce: 'Calculer les expressions suivantes en respectant les parenthèses et l’ordre de gauche à droite.',
      questions: [
        '1) Calculer $A = 25{,}4 - 8{,}6 + 3{,}2$.',
        '2) Calculer $B = 40 - (12{,}5 + 7{,}5)$.',
        '3) Calculer $C = 18{,}75 - 4{,}25 - 6{,}5$.',
        '4) Calculer $D = 52{,}3 - (19{,}8 - 7{,}5)$.'
      ]
    },
    {
      numero: 9,
      theme: 'Écarts et comparaisons',
      niveau: 2,
      enonce: 'Calculer les écarts entre grandeurs.',
      questions: [
        '1) De combien $14{,}6$ est-il supérieur à $9{,}85$ ?',
        '2) Quelle est la différence entre $100{,}2$ et $99{,}85$ ?',
        '3) Quel nombre faut-il retrancher à $27{,}5$ pour obtenir $18{,}9$ ?',
        '4) Quel nombre faut-il ajouter à $13{,}45$ pour obtenir $20$ ?'
      ]
    },
    {
      numero: 10,
      theme: 'Petites situations de mesure',
      niveau: 2,
      enonce: 'Résoudre rapidement ces deux courtes situations.',
      questions: [
        "1) D'une corde de $8{,}5\\text{ m}$, on coupe un morceau de $2{,}75\\text{ m}$. Quelle longueur reste-t-il ?",
        '2) Un sac de $5\\text{ kg}$ de sucre perd $1{,}85\\text{ kg}$ après utilisation. Quelle masse reste-t-il ?',
        "3) On coupe encore $1{,}75\\text{ m}$ sur le reste de la corde : quelle longueur finale reste-t-il ?",
        '4) Convertir cette longueur finale en centimètres.'
      ]
    }
  ],
  partieB: [
    {
      numero: 11,
      theme: 'Rendu de monnaie au marché de Dakar',
      niveau: 2,
      bareme: '5 points',
      enonce:
        'Awa va au marché avec un billet de $10\\,000\\text{ FCFA}$. Elle achète du riz pour $4\\,250\\text{ FCFA}$ et de l’huile pour $2\\,850\\text{ FCFA}$.',
      questions: [
        '1) Calculer le montant total de ses achats.',
        '2) Combien lui reste-t-il après avoir payé ?',
        '3) Sur le chemin du retour, elle paie $350\\text{ FCFA}$ pour le car. Quelle somme rapporte-t-elle à la maison ?'
      ]
    },
    {
      numero: 12,
      theme: "Réservoir d'eau à Rufisque",
      niveau: 2,
      bareme: '5 points',
      enonce:
        "Une cuve d'eau familiale à Rufisque contient $1\\,500\\text{ L}$. Le matin, on utilise $345{,}5\\text{ L}$ et l'après-midi, on utilise $412{,}75\\text{ L}$.",
      questions: [
        '1) Quelle quantité totale d’eau a été utilisée dans la journée ?',
        '2) Quelle quantité d’eau reste-t-il dans la cuve le soir ?',
        '3) Combien de litres manque-t-il le soir pour remplir de nouveau la cuve à $1\\,500\\text{ L}$ ?'
      ]
    },
    {
      numero: 13,
      theme: 'Épargne familiale à Thiès',
      niveau: 2,
      bareme: '4 points',
      enonce:
        "Moussa souhaite économiser $85\\,000\\text{ FCFA}$ à Thiès pour offrir un cadeau familial. Il a déjà économisé $58\\,450\\text{ FCFA}$.",
      questions: [
        '1) Combien lui manque-t-il encore pour atteindre son objectif ?',
        '2) Il reçoit une prime de $12\\,500\\text{ FCFA}$ qu’il ajoute à son épargne. Quelle somme lui manque-t-il désormais ?',
        '3) S’il économise ensuite $7\\,050\\text{ FCFA}$, atteindra-t-il $85\\,000\\text{ FCFA}$ ? Justifier.'
      ]
    },
    {
      numero: 14,
      theme: 'Atelier de couture à Kaolack',
      niveau: 2,
      bareme: '5 points',
      enonce:
        'Un tailleur de Kaolack possède un rouleau de tissu neuf de $45\\text{ m}$. Il coupe successivement $12{,}4\\text{ m}$ pour des boubous, $8{,}75\\text{ m}$ pour des chemises et $15{,}6\\text{ m}$ pour des robes.',
      questions: [
        '1) Calculer la longueur totale de tissu utilisée.',
        '2) Quelle longueur de tissu reste-t-il sur le rouleau ?',
        '3) Peut-il encore couper une pièce de $9\\text{ m}$ dans ce reste ? De combien manque-t-il ?'
      ]
    },
    {
      numero: 15,
      theme: 'Récolte de riz dans la vallée à Podor',
      niveau: 3,
      bareme: '5 points',
      enonce:
        'Un producteur de Podor récolte $312{,}4\\text{ kg}$ de riz sur la parcelle A et $278{,}85\\text{ kg}$ sur la parcelle B.',
      questions: [
        '1) De combien de kilogrammes la récolte de la parcelle A dépasse-t-elle celle de la parcelle B ?',
        '2) Il vend $150{,}5\\text{ kg}$ de la parcelle A. Quelle masse reste-t-il sur la parcelle A ?',
        '3) Quelle est alors la nouvelle différence entre la parcelle B et ce qui reste de la parcelle A ?'
      ]
    },
    {
      numero: 16,
      theme: 'Budget d’une sortie scolaire à Gorée',
      niveau: 3,
      bareme: '6 points',
      enonce:
        "Une classe de 6ème dispose d'un budget de $120\\,000\\text{ FCFA}$ pour une excursion pédagogique sur l'île de Gorée. Les billets de chaloupe coûtent $48\\,500\\text{ FCFA}$, les repas $37\\,250\\text{ FCFA}$ et les visites guidées $18\\,400\\text{ FCFA}$.",
      questions: [
        '1) Calculer la dépense totale de la sortie.',
        '2) Quelle somme reste-t-il dans le budget après la sortie ?',
        '3) La classe veut acheter $3$ albums photos souvenirs à $5\\,000\\text{ FCFA}$ l’unité avec le reste du budget. Aura-t-elle assez d’argent ? Quelle somme restera-t-il après cet achat ?'
      ]
    }
  ],
  corrigesA: [
    {
      numero: 1,
      reponses: [
        '1) Le résultat d’une soustraction s’appelle la différence.',
        '2) $18{,}5 - 7{,}2 = 11{,}3$.',
        '3) Non, car $6{,}4 < 9{,}1$ (dans les décimaux arithmétiques, le premier terme doit être supérieur ou égal au second).',
        '4) Non, la soustraction n’est pas commutative : $10 - 4 = 6$ alors que $4 - 10$ est impossible dans les décimaux positifs.'
      ]
    },
    {
      numero: 2,
      reponses: [
        '1) $18{,}9 - 6{,}4 = 12{,}5$.',
        '2) $45{,}78 - 12{,}35 = 33{,}43$.',
        '3) $9{,}6 - 0{,}2 = 9{,}4$.',
        '4) $128{,}5 - 104{,}1 = 24{,}4$.'
      ]
    },
    {
      numero: 3,
      reponses: [
        '1) $23{,}4 - 8{,}7 = 14{,}7$.',
        '2) $51{,}23 - 19{,}68 = 31{,}55$.',
        '3) $14{,}05 - 6{,}48 = 7{,}57$.',
        '4) $102{,}30 - 47{,}85 = 54{,}45$.'
      ]
    },
    {
      numero: 4,
      reponses: [
        '1) $10{,}00 - 3{,}45 = 6{,}55$.',
        '2) $50{,}0 - 18{,}7 = 31{,}3$.',
        '3) $100{,}00 - 0{,}25 = 99{,}75$.',
        '4) $25{,}00 - 9{,}08 = 15{,}92$.'
      ]
    },
    {
      numero: 5,
      reponses: [
        '1) $15{,}8 - 9{,}3 = 6{,}5$.',
        '2) $12{,}5 + 4{,}7 = 17{,}2$.',
        '3) $20 - 13{,}45 = 6{,}55$.',
        '4) $3{,}15 + 0{,}85 = 4$.'
      ]
    },
    {
      numero: 6,
      reponses: [
        '1) $(43{,}7 + 0{,}2) - (19{,}8 + 0{,}2) = 43{,}9 - 20 = 23{,}9$.',
        '2) $(82{,}4 + 0{,}1) - (29{,}9 + 0{,}1) = 82{,}5 - 30 = 52{,}5$.',
        '3) $(65{,}3 + 0{,}3) - (19{,}7 + 0{,}3) = 65{,}6 - 20 = 45{,}6$.',
        '4) $(120{,}5 + 0{,}5) - (49{,}5 + 0{,}5) = 121 - 50 = 71$.'
      ]
    },
    {
      numero: 7,
      reponses: [
        '1) $41{,}20 - 17{,}65 = 23{,}55$. Vérification : $17{,}65 + 23{,}55 = 41{,}20$.',
        '2) Non, car $18{,}7 + 17{,}7 = 36{,}4 \\neq 35{,}4$.',
        '3) Le résultat exact est $35{,}4 - 18{,}7 = 16{,}7$.',
        '4) $60{,}04 - 24{,}80 = 35{,}24$.'
      ]
    },
    {
      numero: 8,
      reponses: [
        '1) $A = (25{,}4 - 8{,}6) + 3{,}2 = 16{,}8 + 3{,}2 = 20$.',
        '2) $B = 40 - 20 = 20$.',
        '3) $C = (18{,}75 - 4{,}25) - 6{,}5 = 14{,}5 - 6{,}5 = 8$.',
        '4) $D = 52{,}3 - 12{,}3 = 40$.'
      ]
    },
    {
      numero: 9,
      reponses: [
        '1) $14{,}60 - 9{,}85 = 4{,}75$.',
        '2) $100{,}20 - 99{,}85 = 0{,}35$.',
        '3) $27{,}5 - 18{,}9 = 8{,}6$.',
        '4) $20{,}00 - 13{,}45 = 6{,}55$.'
      ]
    },
    {
      numero: 10,
      reponses: [
        '1) $8{,}50 - 2{,}75 = 5{,}75\\text{ m}$.',
        '2) $5{,}00 - 1{,}85 = 3{,}15\\text{ kg}$.',
        '3) $5{,}75 - 1{,}75 = 4\\text{ m}$.',
        '4) $4\\text{ m} = 400\\text{ cm}$.'
      ]
    }
  ],
  corrigesB: [
    {
      numero: 11,
      reponses: [
        '1) Montant total des achats : $4\\,250 + 2\\,850 = 7\\,100\\text{ FCFA}$.',
        '2) Somme restante : $10\\,000 - 7\\,100 = 2\\,900\\text{ FCFA}$.',
        '3) Somme rapportée à la maison : $2\\,900 - 350 = 2\\,550\\text{ FCFA}$.'
      ]
    },
    {
      numero: 12,
      reponses: [
        "1) Quantité d'eau utilisée : $345{,}50 + 412{,}75 = 758{,}25\\text{ L}$.",
        "2) Eau restante le soir : $1\\,500{,}00 - 758{,}25 = 741{,}75\\text{ L}$.",
        '3) Il manque la quantité utilisée dans la journée, soit $758{,}25\\text{ L}$.'
      ]
    },
    {
      numero: 13,
      reponses: [
        '1) Il manque : $85\\,000 - 58\\,450 = 26\\,550\\text{ FCFA}$.',
        '2) Il manque désormais : $26\\,550 - 12\\,500 = 14\\,050\\text{ FCFA}$.',
        '3) Non, car $14\\,050 - 7\\,050 = 7\\,000\\text{ FCFA}$ manquants (son épargne vaut $78\\,000\\text{ FCFA}$).'
      ]
    },
    {
      numero: 14,
      reponses: [
        '1) Longueur totale utilisée : $(12{,}4 + 15{,}6) + 8{,}75 = 28 + 8{,}75 = 36{,}75\\text{ m}$.',
        '2) Longueur restante : $45{,}00 - 36{,}75 = 8{,}25\\text{ m}$.',
        '3) Non, car $8{,}25 < 9$ : il manque $9 - 8{,}25 = 0{,}75\\text{ m}$.'
      ]
    },
    {
      numero: 15,
      reponses: [
        '1) Différence : $312{,}40 - 278{,}85 = 33{,}55\\text{ kg}$.',
        '2) Reste sur la parcelle A : $312{,}4 - 150{,}5 = 161{,}9\\text{ kg}$.',
        '3) Nouvelle différence : $278{,}85 - 161{,}90 = 116{,}95\\text{ kg}$.'
      ]
    },
    {
      numero: 16,
      reponses: [
        '1) Dépense totale : $48\\,500 + 37\\,250 + 18\\,400 = 104\\,150\\text{ FCFA}$.',
        '2) Somme restante : $120\\,000 - 104\\,150 = 15\\,850\\text{ FCFA}$.',
        '3) Coût des $3$ albums : $3 \\times 5\\,000 = 15\\,000\\text{ FCFA}$. Comme $15\\,850 > 15\\,000$, oui elle aura assez et il restera $15\\,850 - 15\\,000 = 850\\text{ FCFA}$.'
      ]
    }
  ]
};
