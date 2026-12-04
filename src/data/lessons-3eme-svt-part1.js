function buildSvt3Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, diagram, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '3eme', subjectId: 'svt', series: 'Tronc commun (BFEM)',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/3eme/svt', tags, objectives, prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)), quiz, exercises, memo, lexicon
  };
}

export const LESSONS_3EME_SVT_PART1 = [
  buildSvt3Lesson({
    id: '3eme-svt-01-systeme-nerveux',
    part: 'Partie 1 : Thème I — Fonction de relation',
    chapter: 'Chapitre 1 : Le système nerveux',
    title: 'Le fonctionnement du système nerveux',
    description: 'Organisation du système nerveux (encéphale, moelle épinière, nerfs, neurones), comportements volontaires vs réflexes innés (arc réflexe médullaire), et hygiène du système nerveux.',
    duration: '6 h',
    tags: ['Système nerveux', 'Arc réflexe', 'Neurone', 'BFEM'],
    objectives: ['Distinguere mouvement volontaire (cerveau) et réflexe médullaire (moelle épinière).', 'Tracer le trajet de l’influx nerveux dans un arc réflexe (récepteur → nerf sensitif → centre nerveux → nerf moteur → effecteur).'],
    prerequisites: ['Notions d’organes des sens et de muscles.'],
    sections: [
      { id: 'sec-1', title: '1. Centres nerveux, nerfs et neurone', paragraphs: ['Le système nerveux comprend le système central (encéphale : cerveau, cervelet, bulbe rachidien ; et moelle épinière) et le système périphérique (nerfs sensitifs, moteurs et mixtes). La cellule nerveuse s’appelle le neurone.'] },
      { id: 'sec-2', title: '2. Acte volontaire et acte réflexe (arc réflexe)', paragraphs: ['Un acte volontaire est commandé par l’aire motrice du cortex cérébral. Un réflexe (ex. : retirer la main d’un objet brûlant) est involontaire, rapide et prévisible : l’influx passe par le récepteur sensoriel → nerf sensitif (centripète) → moelle épinière → nerf moteur (centrifuge) → muscle effecteur.'] },
      { id: 'sec-3', title: '3. Hygiène du système nerveux', paragraphs: ['Un sommeil suffisant, l’absence d’alcool, de tabac et de drogues (qui altèrent les synapses et ralentissent les réflexes) préservent la santé nerveuse.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel est le centre nerveux d’un réflexe simple de retrait de la main ?', options: ['Le cervelet', 'La moelle épinière', 'L’estomac', 'Le cœur'], correctIndex: 1, explanation: 'Les réflexes médullaires passent par la moelle épinière sans attendre le cerveau.' },
      { id: 'q2', question: 'Comment s’appelle le nerf qui conduit le message du récepteur vers le centre nerveux ?', options: ['Nerf moteur', 'Nerf sensitif', 'Artère', 'Tendon'], correctIndex: 1, explanation: 'Le nerf sensitif conduit l’influx centripète vers le centre.' },
      { id: 'q3', question: 'Comment s’appelle la cellule spécialisée du système nerveux ?', options: ['L’hématie', 'Le neurone', 'Le néphron', 'Le lymphocyte'], correctIndex: 1, explanation: 'Le neurone transmet les messages nerveux.' },
      { id: 'q4', question: 'Quel effet ont l’alcool et les drogues sur les réflexes d’un conducteur ?', options: ['Ils les accélèrent', 'Ils les ralentissent et augmentent le risque d’accident', 'Aucun effet', 'Ils améliorent la vue'], correctIndex: 1, explanation: 'Ils perturbent la transmission synaptique et allongent le temps de réaction.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Chaîne de l’arc réflexe', statement: 'Ordonner les 5 maillons du réflexe lors d’une piqûre au pied.', solution: 'Récepteur (peau) → nerf sensitif → moelle épinière → nerf moteur → effecteur (muscle de la jambe).' },
      { id: 'ex2', title: 'Exercice 2 : Expérience sur la grenouille', statement: 'Une grenouille décérébrée (sans cerveau mais moelle épinière intacte) retire encore sa patte si on la pince ; si on détruit sa moelle épinière, elle ne réagit plus. Conclure.', solution: 'Le réflexe de retrait ne nécessite pas le cerveau mais exige l’intégrité de la moelle épinière.' },
      { id: 'ex3', title: 'Exercice 3 : Sommeil', statement: 'Pourquoi un élève qui dort mal mémorise-t-il moins bien ses cours ?', solution: 'Le sommeil permet la récupération des neurones et la consolidation de la mémoire.' }
    ],
    memo: ['Volontaire → cerveau ; Réflexe médullaire → moelle épinière.', 'Arc réflexe : Récepteur → Nerf sensitif → Centre → Nerf moteur → Effecteur.'],
    lexicon: [{ term: 'Synapse', def: 'Zone de jonction permettant la transmission du message nerveux entre deux neurones (ou neurone et muscle).' }]
  }),
  buildSvt3Lesson({
    id: '3eme-svt-02-vision',
    part: 'Partie 1 : Thème I — Fonction de relation',
    chapter: 'Chapitre 2 : Étude de la vision',
    title: 'Étude de la vision',
    description: 'Anatomie de l’œil (cornée, cristallin, iris/pupille, rétine, nerf optique), formation d’une image renversée sur la rétine, accommodation et anomalies (myopie, hypermétropie, presbytie, daltonisme).',
    duration: '4 h',
    tags: ['Œil', 'Rétine', 'Accommodation', 'Myopie'],
    objectives: ['Annoter les milieux transparents et membranes de l’œil.', 'Expliquer le mécanisme de l’accommodation (cristallin) et de l’adaptation à la lumière (iris/pupille).', 'Expliquer et corriger myopie, hypermétropie et presbytie.'],
    prerequisites: ['Lentilles minces (Physique 3ème).'],
    sections: [
      { id: 'sec-1', title: '1. Structure de l’œil', paragraphs: ['L’œil comprend des membranes (sclérotique protectrice prolongée par la cornée transparente ; choroïde nourricière formant l’iris coloré percé de la pupille ; rétine tapissant le fond avec cônes et bâtonnets reliés au nerf optique) et des milieux transparents (cornée, humeur aqueuse, cristallin, humeur vitrée).'] },
      { id: 'sec-2', title: '2. Image rétinienne et accommodation', paragraphs: ['Le cristallin se comporte comme une lentille convergente qui projette une image réelle, réduite et renversée sur la rétine (le cerveau la remet à l’endroit). Pour voir net de près, les muscles ciliaires bombent le cristallin : c’est l’accommodation.'] },
      { id: 'sec-3', title: '3. Défauts de la vision et corrections', paragraphs: ['Myopie (image devant la rétine, flou de loin → verre divergent) ; Hypermétropie (image derrière la rétine, flou de près → verre convergent) ; Presbytie (perte d’élasticité du cristallin avec l’âge) ; Daltonisme (confusion de couleurs).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Sur quelle membrane de l’œil se forme l’image nette ?', options: ['La cornée', 'La rétine', 'L’iris', 'La sclérotique'], correctIndex: 1, explanation: 'La rétine joue le rôle d’écran sensible relié au nerf optique.' },
      { id: 'q2', question: 'Quel organe change de courbure lors de l’accommodation pour voir net de près ?', options: ['Le cristallin', 'La pupille', 'Le nerf optique', 'L’humeur vitrée'], correctIndex: 0, explanation: 'Le cristallin se bombe pour augmenter sa convergence.' },
      { id: 'q3', question: 'Comment réagit la pupille lorsque l’on passe de l’ombre au grand soleil ?', options: ['Elle se dilate', 'Elle se rétrécit (contraction de l’iris) pour protéger la rétine', 'Elle disparaît', 'Elle devient bleue'], correctIndex: 1, explanation: 'L’iris régule la quantité de lumière entrant dans l’œil.' },
      { id: 'q4', question: 'Quelle anomalie empêche de voir nettement les objets éloignés ?', options: ['La myopie', 'La presbytie', 'Le daltonisme', 'La surdité'], correctIndex: 0, explanation: 'Le myope voit bien de près mais flou de loin.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Ordre des milieux traversés', statement: 'Citer dans l’ordre les 4 milieux transparents traversés par la lumière de l’extérieur jusqu’à la rétine.', solution: 'Cornée → humeur aqueuse → cristallin → humeur vitrée.' },
      { id: 'ex2', title: 'Exercice 2 : Hygiène visuelle', statement: 'Citer deux précautions pour protéger ses yeux.', solution: 'Lire avec un bon éclairage, porter des lunettes de soleil filtrantes et ne pas fixer les écrans de trop près dans le noir.' },
      { id: 'ex3', title: 'Exercice 3 : Image sur la rétine', statement: 'Comment est l’image formée sur la rétine avant l’interprétation du cerveau ?', solution: 'Réelle, plus petite et renversée.' }
    ],
    memo: ['Milieux transparents : cornée → humeur aqueuse → cristallin → humeur vitrée → rétine.', 'Accommodation = bombement du cristallin pour voir de près.'],
    lexicon: [{ term: 'Accommodation', def: 'Modification automatique de la courbure du cristallin permettant de voir nettement à différentes distances.' }]
  }),
  buildSvt3Lesson({
    id: '3eme-svt-03-respiration-humaine',
    part: 'Partie 2 : Thème II — Fonctions de nutrition',
    chapter: 'Chapitre 3 : La respiration chez l’espèce humaine',
    title: 'La respiration chez l’espèce humaine',
    description: 'Anatomie de l’appareil respiratoire (voies aériennes, bronches, bronchioles, alvéoles pulmonaires), mécanique ventilatoire (inspiration/expiration) et échanges gazeux alvéolaires.',
    duration: '4 h',
    tags: ['Poumons', 'Alvéoles', 'Ventilation', 'Échanges gazeux'],
    objectives: ['Annoter l’appareil respiratoire et expliquer les mouvements d’inspiration et d’expiration (diaphragme, côtes).', 'Décrire les échanges gazeux (O₂ et CO₂) entre l’air alvéolaire et le sang.'],
    prerequisites: ['Circulation sanguine et rôle des hématies (4ème).'],
    sections: [
      { id: 'sec-1', title: '1. Voies respiratoires et alvéoles', paragraphs: ['L’air passe par : fosses nasales → pharynx → larynx → trachée → deux bronches → bronchioles → sacs alvéolaires formés de millions d’alvéoles pulmonaires très fines et entourées de capillaires sanguins.'] },
      { id: 'sec-2', title: '2. Ventilation pulmonaire', paragraphs: ['Inspiration (active) : le diaphragme s’abaisse et les côtes se soulèvent → la cage thoracique s’agrandit → l’air entre. Expiration (calme passive) : le diaphragme remonte et les côtes s’abaissent → l’air riche en CO₂ sort.'] },
      { id: 'sec-3', title: '3. Échanges gazeux dans les alvéoles', paragraphs: ['Au niveau des alvéoles, le dioxygène (O₂) passe de l’air alvéolaire vers le sang (fixé sur l’hémoglobine), tandis que le dioxyde de carbone (CO₂) passe du sang vers l’air alvéolaire pour être expiré.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Où se produisent les échanges gazeux entre l’air et le sang dans les poumons ?', options: ['Dans la trachée', 'Au niveau des alvéoles pulmonaires', 'Dans le larynx', 'Dans le diaphragme'], correctIndex: 1, explanation: 'Les alvéoles ont une paroi très fine et une immense surface de contact avec les capillaires.' },
      { id: 'q2', question: 'Lors de l’inspiration, que fait le muscle diaphragme ?', options: ['Il se contracte et s’abaisse', 'Il se relâche et monte', 'Il reste immobile', 'Il se ferme'], correctIndex: 0, explanation: 'L’abaissement du diaphragme augmente le volume thoracique et aspire l’air.' },
      { id: 'q3', question: 'L’air expiré contient par rapport à l’air inspiré :', options: ['Plus de O₂ et moins de CO₂', 'Moins de O₂ et plus de CO₂', 'Uniquement de l’azote', 'Moins de vapeur d’eau'], correctIndex: 1, explanation: 'L’organisme a consommé de l’O₂ et rejeté du CO₂.' },
      { id: 'q4', question: 'Quel danger majeur menace l’appareil respiratoire chez les fumeurs ?', options: ['Cancers du poumon, bronchites chroniques et emphysème', 'Myopie', 'Caries uniquement', 'Aucun'], correctIndex: 0, explanation: 'Les goudrons et la fumée détruisent les cils et les alvéoles pulmonaires.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Trajet de l’air', statement: 'Ordonner : bronches, trachée, alvéoles, fosses nasales, bronchioles.', solution: 'Fosses nasales → trachée → bronches → bronchioles → alvéoles.' },
      { id: 'ex2', title: 'Exercice 2 : Tabagisme', statement: 'Pourquoi le fumeur est-il vite essoufflé à l’effort ?', solution: 'Le monoxyde de carbone de la fumée bloque l’hémoglobine et les goudrons réduisent la surface d’échange des alvéoles.' },
      { id: 'ex3', title: 'Exercice 3 : Inspiration vs Expiration', statement: 'Comparer l’état du diaphragme à l’inspiration et à l’expiration.', solution: 'Inspiration : contracté et abaissé ; Expiration : relâché et remonté.' }
    ],
    memo: ['Alvéoles = lieu d’échanges (O₂ → sang ; CO₂ → air expiré).', 'Inspiration = diaphragme abaissé + côtes levées.'],
    lexicon: [{ term: 'Alvéole pulmonaire', def: 'Minuscule poche d’air à paroi très mince située au bout des bronchioles où s’effectuent les échanges gazeux.' }]
  }),
  buildSvt3Lesson({
    id: '3eme-svt-04-energie-respiration',
    part: 'Partie 2 : Thème II — Fonctions de nutrition',
    chapter: 'Chapitre 4 : Énergie cellulaire et respiration',
    title: 'Phénomènes énergétiques accompagnant la respiration',
    description: 'Respiration cellulaire : oxydation des nutriments (glucose) par le dioxygène O₂ dans les cellules (mitochondries) pour libérer énergie utile (chaleur, travail musculaire) et déchets (CO₂, H₂O).',
    duration: '4 h',
    tags: ['Respiration cellulaire', 'Glucose', 'Énergie', 'Mitochondrie'],
    objectives: ['Écrire le bilan de la respiration cellulaire (Glucose + O₂ → CO₂ + H₂O + Énergie).', 'Relier la consommation de dioxygène et de glucose à l’intensité de l’effort musculaire.'],
    prerequisites: ['Digestion/nutriments (4ème) et échanges respiratoires.'],
    sections: [
      { id: 'sec-1', title: '1. Où va le dioxygène transporté par le sang ?', paragraphs: ['Le sang distribue aux cellules de tous les organes le dioxygène (O₂) venu des poumons et les nutriments (glucose) venus de l’intestin grêle.'] },
      { id: 'sec-2', title: '2. La respiration cellulaire', formula: 'Glucose (C₆H₁₂O₆) + 6 O₂  →  6 CO₂ + 6 H₂O + Énergie (ATP + chaleur)', paragraphs: ['À l’intérieur des cellules, les nutriments sont oxydés par le dioxygène : cette réaction libère l’énergie nécessaire au fonctionnement cellulaire (contraction des muscles, maintien à 37 °C) et produit du CO₂ et de l’eau.'] },
      { id: 'sec-3', title: '3. Adaptation à l’effort physique', paragraphs: ['Lors d’un effort sportif, les muscles consomment beaucoup plus de glucose et d’O₂ : le rythme cardiaque et le rythme respiratoire accélèrent pour répondre à ce besoin énergétique.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Où se déroule réellement la libération d’énergie à partir du glucose et du dioxygène ?', options: ['Dans la bouche', 'À l’intérieur des cellules des organes', 'Dans la vessie', 'Dans l’œsophage'], correctIndex: 1, explanation: 'La respiration cellulaire a lieu dans chaque cellule vivante.' },
      { id: 'q2', question: 'Quels sont les deux déchets rejetés par la respiration cellulaire ?', options: ['Glucose et O₂', 'Dioxyde de carbone (CO₂) et eau (H₂O)', 'Acides aminés et fer', 'Urée seule'], correctIndex: 1, explanation: 'Oxydation complète du glucose → CO₂ + H₂O.' },
      { id: 'q3', question: 'Que font les rythmes cardiaque et respiratoire pendant une course à pied ?', options: ['Ils diminuent', 'Ils augmentent tous les deux', 'Ils s’arrêtent', 'Seul le cœur accélère'], correctIndex: 1, explanation: 'Il faut apporter plus vite O₂ et nutriments aux muscles et évacuer le CO₂.' },
      { id: 'q4', question: 'Une partie de l’énergie libérée dans les cellules sert à :', options: ['Maintenir la température corporelle à 37 °C', 'Refroidir le sang à 0 °C', 'Fabriquer des os en fer', 'Rien'], correctIndex: 0, explanation: 'Une part de l’énergie est dissipée sous forme de chaleur maintenant 37 °C.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Bilan sanguin d’un muscle', statement: 'À l’entrée d’un muscle, le sang contient 20 mL d’O₂ et 90 mg de glucose (pour 100 mL). À la sortie : 12 mL d’O₂ et 75 mg de glucose. Que s’est-il passé ?', solution: 'Le muscle a prélevé 8 mL d’O₂ et 15 mg de glucose pour produire l’énergie nécessaire à son activité.' },
      { id: 'ex2', title: 'Exercice 2 : Équation bilan', statement: 'Compléter : Glucose + ... → ... + Eau + Énergie.', solution: 'Dioxygène (O₂) / Dioxyde de carbone (CO₂).' },
      { id: 'ex3', title: 'Exercice 3 : Effort intense', statement: 'Pourquoi a-t-on chaud quand on court ?', solution: 'L’activité intense des muscles libère davantage d’énergie, dont une partie se dissipe en chaleur.' }
    ],
    memo: ['Respiration cellulaire : Glucose + O₂ → CO₂ + H₂O + Énergie.', 'Effort → hausse de la consommation d’O₂ et de glucose → accélération cardiaque et respiratoire.'],
    lexicon: [{ term: 'Respiration cellulaire', def: 'Ensemble des réactions chimiques d’oxydation des nutriments dans les cellules produisant de l’énergie.' }]
  }),
  buildSvt3Lesson({
    id: '3eme-svt-05-fermentation',
    part: 'Partie 2 : Thème II — Fonctions de nutrition',
    chapter: 'Chapitre 5 : La fermentation',
    title: 'La fermentation, un autre moyen de se procurer de l’énergie',
    description: 'Dégradation incomplète du glucose en absence de dioxygène (anaérobiose) par des microorganismes : fermentation alcoolique (levures, pain) et lactique (lait caillé), comparaison avec la respiration.',
    duration: '2 h',
    tags: ['Fermentation', 'Anaérobiose', 'Levure', 'Ferments lactiques'],
    objectives: ['Définir la fermentation (production d’énergie sans dioxygène).', 'Comparer le rendement énergétique de la respiration et de la fermentation.', 'Citer des applications alimentaires (pain, lait caillé/yaourt).'],
    prerequisites: ['Respiration cellulaire.'],
    sections: [
      { id: 'sec-1', title: '1. Produire de l’énergie sans dioxygène', paragraphs: ['Certains microorganismes (levures, bactéries) peuvent vivre en absence de dioxygène (milieu anaérobie) grâce à la fermentation : ils dégradent incomplètement le glucose pour en tirer de l’énergie.'] },
      { id: 'sec-2', title: '2. Deux fermentations courantes', paragraphs: ['• Fermentation alcoolique (levure de boulanger) : Glucose → Éthanol (alcool) + CO₂ + peu d’énergie (le CO₂ fait lever la pâte à pain !).\n• Fermentation lactique (bactéries du lait caillé « sow » ou yaourt) : Lactose/Glucose → Acide lactique + peu d’énergie.'] },
      { id: 'sec-3', title: '3. Respiration vs Fermentation', paragraphs: ['La respiration (oxydation complète avec O₂) libère beaucoup plus d’énergie que la fermentation (oxydation incomplète laissant des déchets organiques riches en énergie : alcool ou acide lactique).'] }
    ],
    quiz: [
      { id: 'q1', question: 'En quelle condition se déroule la fermentation ?', options: ['En absence de dioxygène (anaérobiose)', 'Uniquement en plein soleil', 'À 100 °C', 'Avec beaucoup de dioxygène'], correctIndex: 0, explanation: 'La fermentation produit de l’énergie sans consommer d’O₂.' },
      { id: 'q2', question: 'Quel gaz produit par les levures fait gonfler la pâte à pain ?', options: ['Le dioxygène', 'Le dioxyde de carbone (CO₂)', 'Le méthane', 'L’azote'], correctIndex: 1, explanation: 'Les bulles de CO₂ lèvent la pâte.' },
      { id: 'q3', question: 'Quelle transformation produit le lait caillé (« sow ») ou le yaourt ?', options: ['La fermentation lactique', 'La fermentation alcoolique', 'La combustion', 'La photosynthèse'], correctIndex: 0, explanation: 'Les bactéries lactiques transforment le sucre du lait en acide lactique.' },
      { id: 'q4', question: 'Lequel libère le plus d’énergie à partir d’une même quantité de glucose ?', options: ['La respiration cellulaire', 'La fermentation', 'Les deux exactement pareil', 'Aucun des deux'], correctIndex: 0, explanation: 'La respiration dégrade complètement le glucose et libère ~19 fois plus d’énergie.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Pain et levure', statement: 'Pourquoi la mie du pain est-elle pleine de petits trous ?', solution: 'Parce que les levures ont dégagé du CO₂ par fermentation alcoolique avant que la cuisson ne tue les levures et évapore les traces d’alcool.' },
      { id: 'ex2', title: 'Exercice 2 : Déchet organique', statement: 'Pourquoi la fermentation produit-elle moins d’énergie que la respiration ?', solution: 'Parce que le glucose n’est pas complètement dégradé : il reste un produit organique (alcool ou acide lactique) contenant encore de l’énergie chimique.' },
      { id: 'ex3', title: 'Exercice 3 : Muscle en effort extrême', statement: 'Que produit un muscle manquant temporairement d’O₂ lors d’un sprint ?', solution: 'Il réalise une fermentation lactique produisant de l’acide lactique (source de crampes/fatigue).' }
    ],
    memo: ['Fermentation = sans O₂, dégradation incomplète, faible énergie.', 'Alcoolique (levures → alcool + CO₂) ; Lactique (bactéries → acide lactique).'],
    lexicon: [{ term: 'Anaérobiose', def: 'Vie ou réaction biologique se déroulant en absence de dioxygène libre.' }]
  }),
  buildSvt3Lesson({
    id: '3eme-svt-06-excretion-rein',
    part: 'Partie 2 : Thème II — Fonctions de nutrition',
    chapter: 'Chapitre 6 : Excrétion urinaire et rein',
    title: 'Le rôle du rein dans l’excrétion urinaire et la régulation du milieu intérieur',
    description: 'Anatomie de l’appareil urinaire, le néphron (unité fonctionnelle du rein), formation de l’urine (filtration, réabsorption, sécrétion), composition de l’urine normale/anormale et régulation de la constance du sang.',
    duration: '4 h',
    tags: ['Rein', 'Néphron', 'Urine', 'Homéostasie', 'BFEM'],
    objectives: ['Annoter l’appareil urinaire et décrire le rôle du néphron dans la formation de l’urine.', 'Comparer la composition du plasma sanguin et de l’urine normale (présence d’urée, absence de glucose/protéines).', 'Expliquer comment le rein maintient constant le milieu intérieur (eau, sels).'],
    prerequisites: ['Composition du plasma sanguin (4ème).'],
    sections: [
      { id: 'sec-1', title: '1. Appareil urinaire et néphron', paragraphs: ['L’appareil urinaire comprend deux reins (contenant chacun environ 1 million de tubes microscopiques appelés néphrons), deux uretères, la vessie (réservoir) et l’urètre.'] },
      { id: 'sec-2', title: '2. Formation de l’urine et comparaison avec le plasma', paragraphs: ['Dans le néphron, le plasma est filtré (sans les grosses protéines ni les cellules), puis le glucose et une grande partie de l’eau et des sels utiles sont réabsorbés vers le sang, tandis que les déchets toxiques (urée, acide urique, créatinine) et l’excès d’eau/sels sont concentrés dans l’urine.', 'Une urine normale ne contient JAMAIS ni protéines (sinon albuminurie/lésion rénale), ni glucose (sinon glycosurie/diabète) !'] },
      { id: 'sec-3', title: '3. Régulation du milieu intérieur (homéostasie)', paragraphs: ['Si l’on boit beaucoup d’eau, les reins éliminent une urine abondante et claire ; si l’on transpire beaucoup, ils réabsorbent plus d’eau (urine rare et foncée) : ainsi le volume et la composition du sang restent constants.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle est l’unité fonctionnelle microscopique du rein qui fabrique l’urine ?', options: ['Le neurone', 'Le néphron', 'L’alvéole', 'La villosité'], correctIndex: 1, explanation: 'Chaque rein renferme environ un million de néphrons.' },
      { id: 'q2', question: 'Quel déchet toxique azoté est éliminé en grande quantité dans l’urine ?', options: ['L’urée (et l’acide urique)', 'Le glucose', 'L’hémoglobine', 'L’amidon'], correctIndex: 0, explanation: 'L’urée provient de la dégradation des protides et est filtrée par les reins.' },
      { id: 'q3', question: 'La présence anormale de glucose dans l’urine (glycosurie) est un signe possible de :', options: ['Diabète sucré', 'Myopie', 'Anémie', 'Fracture'], correctIndex: 0, explanation: 'Lorsque la glycémie dépasse le seuil rénal, le glucose passe dans l’urine.' },
      { id: 'q4', question: 'Comment s’appelle le conduit qui mène l’urine de chaque rein jusqu’à la vessie ?', options: ['L’uretère', 'L’urètre', 'L’aorte', 'La trachée'], correctIndex: 0, explanation: 'Reins → uretères → vessie → urètre.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Analyser une analyse d’urine', statement: 'L’analyse d’urine d’un patient révèle 0 g/L de protéines et 4 g/L de glucose. Que conclure ?', solution: 'Absence d’albumine (reins intacts) mais présence anormale de glucose (glycosurie) orientant vers un diabète.' },
      { id: 'ex2', title: 'Exercice 2 : Boire suffisamment', statement: 'Pourquoi boire 1,5 à 2 L d’eau par jour protège-t-il les reins ?', solution: 'Cela facilite l’élimination des déchets (urée, sels) et évite la formation de calculs rénaux.' },
      { id: 'ex3', title: 'Exercice 3 : Rôle de barrière', statement: 'Pourquoi ne trouve-t-on pas de protéines dans l’urine normale ?', solution: 'Les molécules de protéines sont trop grosses pour traverser le filtre du néphron (glomérule).' }
    ],
    memo: ['Reins (néphrons) → uretères → vessie → urètre.', 'Urine normale : eau + sels + urée ; JAMAIS de protéines ni de glucose.'],
    lexicon: [{ term: 'Néphron', def: 'Unité structurale et fonctionnelle du rein assurant la filtration du sang et la formation de l’urine.' }]
  }),
  buildSvt3Lesson({
    id: '3eme-svt-07-reponse-immunitaire',
    part: 'Partie 3 : Thème III — Immunité et VIH/sida',
    chapter: 'Chapitre 7 : La réponse immunitaire',
    title: 'L’immunité et la réponse immunitaire',
    description: 'Défenses naturelles (peau/muqueuses), réponse immunitaire non spécifique (réaction inflammatoire et phagocytose par les phagocytes) et réponse spécifique (antigènes, anticorps, lymphocytes B et T).',
    duration: '4 h',
    tags: ['Immunité', 'Phagocytose', 'Anticorps', 'Antigène', 'BFEM'],
    objectives: ['Décrire les étapes de la phagocytose (réponse rapide non spécifique).', 'Distinguer réponse humorale (lymphocytes B → anticorps) et réponse cellulaire (lymphocytes T tueurs).', 'Expliquer la spécificité antigène-anticorps et la mémoire immunitaire.'],
    prerequisites: ['Contamination par les microorganismes (4ème).'],
    sections: [
      { id: 'sec-1', title: '1. Défense immédiate non spécifique : inflammation et phagocytose', paragraphs: ['Si un microbe franchit la peau lors d’une blessure, la zone devient rouge, chaude, gonflée et douloureuse (inflammation). Des globules blancs (phagocytes) sortent des capillaires, s’approchent du microbe, l’englobent et le digèrent : c’est la phagocytose.'] },
      { id: 'sec-2', title: '2. Réponse spécifique lente : lymphocytes B et T', paragraphs: ['Si l’infection persiste, l’organisme reconnaît les molécules étrangères (antigènes) et déclenche deux réponses spécifiques :', '• Lymphocytes B (immunité humorale) : fabriquent des anticorps spécifiques qui neutralisent l’antigène comme une clé dans une serrure.\n• Lymphocytes T (immunité cellulaire) : détruisent directement les cellules infectées par des virus.'] },
      { id: 'sec-3', title: '3. Mémoire immunitaire', paragraphs: ['Des lymphocytes mémoires subsistent après la guérison et réagissent beaucoup plus vite et plus fort lors d’un second contact avec le même antigène.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Comment appelle-t-on l’ingestion et la digestion d’un microbe par un globule blanc ?', options: ['La phagocytose', 'La vaccination', 'La coagulation', 'La fermentation'], correctIndex: 0, explanation: 'Les phagocytes englobent et digèrent tout microbe (non spécifique).' },
      { id: 'q2', question: 'Quelles cellules produisent les anticorps spécifiques ?', options: ['Les globules rouges', 'Les lymphocytes B', 'Les plaquettes', 'Les neurones'], correctIndex: 1, explanation: 'Les lymphocytes B (devenus plasmocytes) sécrètent les anticorps.' },
      { id: 'q3', question: 'Un anticorps anti-tétanique peut-il neutraliser la bactérie de la diphtérie ?', options: ['Oui', 'Non, car un anticorps est spécifique d’un seul antigène', 'Parfois', 'Toujours'], correctIndex: 1, explanation: 'Spécificité antigène-anticorps.' },
      { id: 'q4', question: 'Quelles cellules détruisent directement les cellules infectées par un virus ?', options: ['Les lymphocytes T cytotoxiques', 'Les hématies', 'Les néphrons', 'Les ostéocytes'], correctIndex: 0, explanation: 'Les lymphocytes T assurent la réponse à médiation cellulaire.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Étapes de la phagocytose', statement: 'Remettre dans l’ordre : digestion, adhésion, rejet des déchets, ingestion (englobement).', solution: 'Adhésion → ingestion (pseudopodes) → digestion par enzymes → rejet des débris.' },
      { id: 'ex2', title: 'Exercice 2 : Réponse primaire vs secondaire', statement: 'Pourquoi la courbe du taux d’anticorps monte-t-elle beaucoup plus vite et plus haut lors d’une deuxième infection par le même microbe ?', solution: 'Grâce aux lymphocytes mémoires formés lors du premier contact.' },
      { id: 'ex3', title: 'Exercice 3 : Antigène / Anticorps', statement: 'Définir antigène et anticorps.', solution: 'Antigène : molécule étrangère déclenchant une réponse immunitaire. Anticorps : protéine produite par les lymphocytes B pour neutraliser un antigène précis.' }
    ],
    memo: ['Non spécifique : inflammation + phagocytose.', 'Spécifique : Lymphocytes B (anticorps) et Lymphocytes T (destruction directe) + mémoire.'],
    lexicon: [{ term: 'Phagocytose', def: 'Mécanisme par lequel certains globules blancs capturent et digèrent des microbes ou débris.' }]
  })
];
