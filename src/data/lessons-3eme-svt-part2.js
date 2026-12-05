function buildSvt3Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, diagram, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '3eme', subjectId: 'svt', series: 'Tronc commun (BFEM)',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/3eme/svt', tags, objectives, prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)), quiz, exercises, memo, lexicon
  };
}

export const LESSONS_3EME_SVT_PART2 = [
  buildSvt3Lesson({
    id: '3eme-svt-08-systeme-immunitaire',
    part: 'Partie 3 : Thème III — Immunité et VIH/sida',
    chapter: 'Chapitre 8 : Le système immunitaire',
    title: 'Le système immunitaire',
    description: 'Organes lymphoïdes centraux (moelle osseuse rouge, thymus) et périphériques (ganglions lymphatiques, rate, amygdales), circulation lymphatique et coopération cellulaire.',
    duration: '2 h',
    tags: ['Organes lymphoïdes', 'Moelle osseuse', 'Thymus', 'Ganglions'],
    objectives: ['Distinguer les organes lymphoïdes primaires (production/maturation) et secondaires (lieu de rencontre avec les antigènes).', 'Expliquer pourquoi les ganglions gonflent lors d’une infection.'],
    prerequisites: ['Cellules immunitaires (lymphocytes B, T, phagocytes).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Organes lymphoïdes centraux (primaires)',
        paragraphs: [
          'Toutes les cellules du système immunitaire (leucocytes : phagocytes et lymphocytes) naissent à partir de cellules souches dans la moelle osseuse rouge des os plats et des os longs.',
          'Les lymphocytes B achèvent leur maturation directement dans la moelle osseuse, tandis que les lymphocytes T migrent par le sang vers le thymus (organe situé derrière le sternum) pour y devenir capables de reconnaître les antigènes.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Organes lymphoïdes périphériques (secondaires)',
        paragraphs: [
          'Une fois matures, les lymphocytes circulent dans le sang et la lymphe et s’accumulent dans les organes lymphoïdes périphériques : ganglions lymphatiques (cou, aisselles, aine), rate, amygdales et plaques de Peyer de l’intestin.',
          'C’est dans ces organes que les lymphocytes rencontrent les antigènes transportés par la lymphe ou le sang et se multiplient activement. Ce phénomène explique pourquoi les ganglions du cou gonflent et deviennent sensibles lors d’une angine ou d’une plaie infectée.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Coopération cellulaire et bilan',
        paragraphs: [
          'Pour assurer une défense efficace, les macrophages présentent l’antigène aux lymphocytes T auxiliaires (LT4), qui stimulent ensuite la multiplication des lymphocytes B (producteurs d’anticorps) et des lymphocytes T tueurs (LT8).',
          'En cas de déficience de la moelle osseuse ou du thymus (ou d’infection par le VIH qui détruit les LT4), l’ensemble du système immunitaire est affaibli.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Croire que les lymphocytes T naissent dans le thymus : ils naissent dans la moelle osseuse rouge et deviennent seulement matures dans le thymus. 2) Confondre les ganglions (lieux de rencontre et de défense) avec la moelle osseuse (lieu de production).' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Où sont produites toutes les cellules sanguines et immunitaires ?', options: ['Dans la rate', 'Dans la moelle osseuse rouge', 'Dans les reins', 'Dans le foie adulte'], correctIndex: 1, explanation: 'La moelle osseuse rouge est le lieu de naissance des cellules du sang et de l’immunité.' },
      { id: 'q2', question: 'Dans quel organe les lymphocytes T deviennent-ils matures ?', options: ['Le thymus', 'La vessie', 'L’estomac', 'Les poumons'], correctIndex: 0, explanation: 'T comme Thymus !' },
      { id: 'q3', question: 'Pourquoi les ganglions du cou gonflent-ils lors d’une angine ?', options: ['Parce que les lymphocytes s’y multiplient activement pour combattre les microbes', 'Parce qu’ils sont cassés', 'Par accumulation de graisse', 'Par manque d’eau'], correctIndex: 0, explanation: 'La multiplication des lymphocytes déclenche ce gonflement.' },
      { id: 'q4', question: 'Lequel est un organe lymphoïde périphérique (secondaire) ?', options: ['La rate et les ganglions lymphatiques', 'Le cœur', 'Le pancréas', 'Le cristallin'], correctIndex: 0, explanation: 'Rate, ganglions et amygdales sont des organes lymphoïdes secondaires.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Lieu de maturation', statement: 'Associer Lymphocytes B et Lymphocytes T à leur organe de maturation.', solution: 'Lymphocytes B → moelle osseuse ; Lymphocytes T → thymus.' },
      { id: 'ex2', title: 'Exercice 2 : Rôle des ganglions', statement: 'Un élève a une plaie infectée au pied et sent une grosseur douloureuse à l’aine. Expliquer.', solution: 'Les microbes transportés par la lymphe arrivent au ganglion de l’aine où les lymphocytes se multiplient pour les détruire.' },
      { id: 'ex3', title: 'Exercice 3 : Classer', statement: 'Classer en organe primaire ou secondaire : thymus, rate, moelle osseuse, amygdales.', solution: 'Primaires : moelle osseuse, thymus. Secondaires : rate, amygdales.' }
    ],
    memo: ['Primaires : moelle osseuse (naissance + B) et thymus (maturation T).', 'Secondaires : ganglions, rate, amygdales (rencontre avec l’antigène).'],
    lexicon: [{ term: 'Lymphe', def: 'Liquide clair circulant dans les vaisseaux lymphatiques et les ganglions, riche en lymphocytes.' }]
  }),
  buildSvt3Lesson({
    id: '3eme-svt-09-groupes-sanguins',
    part: 'Partie 3 : Thème III — Immunité et VIH/sida',
    chapter: 'Chapitre 9 : Groupes sanguins et transfusion',
    title: 'Un autre exemple de spécificité immunologique : les groupes sanguins',
    description: 'Système ABO (antigènes A, B sur les hématies et anticorps anti-A, anti-B dans le plasma), facteur Rhésus (+/−), détermination d’un groupe par agglutination et règles de transfusion sanguine.',
    duration: '4 h',
    tags: ['Groupes sanguins', 'ABO', 'Rhésus', 'Transfusion', 'BFEM'],
    objectives: ['Expliquer le mécanisme d’agglutination (antigène + anticorps correspondant).', 'Déterminer le groupe sanguin ABO et Rhésus à partir d’un test sur lame.', 'Appliquer les règles de compatibilité lors d’une transfusion sanguine.'],
    prerequisites: ['Spécificité antigène-anticorps.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Le système ABO et le facteur Rhésus',
        paragraphs: [
          'Les groupes sanguins du système ABO constituent un exemple concret de spécificité immunologique : selon notre patrimoine génétique, nos globules rouges (hématies) portent à leur surface des antigènes A, B, les deux (AB) ou aucun (O).',
          'Le facteur Rhésus correspond à la présence (Rh+) ou l’absence (Rh−) d’un autre antigène membranaire appelé antigène D.'
        ],
        table: { headers: ['Groupe', 'Antigène sur les hématies', 'Anticorps dans le plasma'], rows: [['A', 'A', 'anti-B'], ['B', 'B', 'anti-A'], ['AB', 'A et B', 'Aucun (receveur universel ABO)'], ['O', 'Aucun', 'anti-A et anti-B (donneur universel ABO)']] }
      },
      {
        id: 'sec-2',
        title: '2. Test d’agglutination au laboratoire',
        paragraphs: [
          'Pour déterminer le groupe sanguin d’un patient au centre de transfusion sanguine (CNTS), on dépose trois gouttes de son sang sur une lame et on ajoute respectivement du sérum-test anti-A, anti-B et anti-AB.',
          'Si les hématies s’agglutinent en petits amas visibles avec le sérum anti-A uniquement, le sang possède l’antigène A : le sujet est de groupe A. Si aucune goutte ne s’agglutine, le sujet est de groupe O.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Règle d’or de la transfusion sanguine',
        paragraphs: [
          'Lors d’une transfusion sanguine, les hématies du DONNEUR ne doivent JAMAIS être agglutinées par les anticorps (agglutinines) présents dans le plasma du RECEVEUR.',
          'Par conséquent, le groupe O− (sans antigènes A, B ni D) est donneur universel en situation d’urgence, tandis que le groupe AB+ (sans anticorps anti-A, anti-B ni anti-D) est receveur universel.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Oublier que le sang du groupe O contient bien des anticorps anti-A et anti-B dans son plasma : il peut donner à tous (en culot globulaire), mais il ne peut recevoir que du groupe O ! 2) Inverser la règle en vérifiant les anticorps du donneur au lieu des anticorps du receveur.' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Un sang s’agglutine avec le sérum anti-A, pas avec anti-B, et s’agglutine avec anti-Rh. Quel est ce groupe ?', options: ['A−', 'A+', 'B+', 'AB+'], correctIndex: 1, explanation: 'Anti-A positif → A ; anti-Rh positif → Rh+ → A+.' },
      { id: 'q2', question: 'Quel groupe sanguin est donneur universel de globules rouges ?', options: ['AB+', 'O−', 'A+', 'B−'], correctIndex: 1, explanation: 'O− ne porte aucun antigène A, B ni Rhésus sur ses hématies.' },
      { id: 'q3', question: 'Pourquoi un individu de groupe A ne peut-il pas recevoir du sang de groupe B ?', options: ['Son plasma contient des anticorps anti-B qui agglutineraient les hématies B', 'Il manque d’eau', 'Le sang B est trop épais', 'Aucune raison'], correctIndex: 0, explanation: 'L’agglutination boucherait les vaisseaux sanguins.' },
      { id: 'q4', question: 'Quel groupe est receveur universel ?', options: ['O−', 'AB+', 'A−', 'B+'], correctIndex: 1, explanation: 'AB+ n’a aucun anticorps anti-A, anti-B ni anti-Rh.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Lire un test sur lame', statement: 'Gouttes de sang testées : avec anti-A → pas d’agglutination ; avec anti-B → agglutination ; avec anti-Rh → pas d’agglutination. Quel est le groupe ?', solution: 'Groupe B−.' },
      { id: 'ex2', title: 'Exercice 2 : Compatibilité', statement: 'Un blessé est de groupe B+. Peut-il recevoir du sang O+ ? Du sang A+ ?', solution: 'O+ : oui (O n’a pas d’antigènes A/B et + est compatible avec +). A+ : non (le receveur B+ a des anticorps anti-A).' },
      { id: 'ex3', title: 'Exercice 3 : Donneur O', statement: 'Pourquoi les personnes de groupe O sont-elles particulièrement sollicitées lors des collectes de sang ?', solution: 'Parce que leurs globules rouges (surtout O−) peuvent dépanner en urgence tous les autres groupes.' }
    ],
    memo: ['O− = donneur universel ; AB+ = receveur universel.', 'Transfusion : jamais d’antigène du donneur face à l’anticorps correspondant du receveur.'],
    lexicon: [{ term: 'Agglutination', def: 'Amas de globules rouges provoqué par la liaison entre antigènes de surface et anticorps correspondants.' }]
  }),
  buildSvt3Lesson({
    id: '3eme-svt-10-aide-immunite',
    part: 'Partie 3 : Thème III — Immunité et VIH/sida',
    chapter: 'Chapitre 10 : Aides à l’immunité',
    title: 'Aide à l’immunité',
    description: 'Vaccination (préventive, active, lente et durable via mémoire immunitaire), sérothérapie (curative, passive, immédiate et brève), sérovaccination (tétanos) et antibiothérapie.',
    duration: '4 h',
    tags: ['Vaccination', 'Sérothérapie', 'Sérovaccination', 'BFEM'],
    objectives: ['Comparer vaccination et sérothérapie sur tous les critères (but, durée, principe).', 'Expliquer l’intérêt des rappels vaccinaux et de la sérovaccination en urgence (ex. : tétanos).'],
    prerequisites: ['Réponse immunitaire et mémoire immunitaire.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Vaccination et sérothérapie',
        paragraphs: [
          'La médecine aide le système immunitaire grâce à deux techniques complémentaires : la vaccination (préventive) et la sérothérapie (curative).',
          'Au Sénégal, le Programme Élargi de Vaccination (PEV) protège dès la naissance contre des maladies graves comme la tuberculose (BCG), la poliomyélite, la rougeole, l’hépatite B ou le tétanos.'
        ],
        table: { headers: ['Critère', 'Vaccination', 'Sérothérapie'], rows: [['But', 'Préventif (avant la maladie)', 'Curatif (en urgence, déjà contaminé)'], ['Contenu injecté', 'Microbes tués, atténués ou anatoxines (antigènes)', 'Sérum contenant des anticorps tout prêts'], ['Action', 'Lente à s’installer (1-2 semaines) mais durable (mémoire)', 'Immédiate mais passagère (quelques semaines)'], ['Immunité', 'Active (l’organisme fabrique ses anticorps)', 'Passive (anticorps reçus de l’extérieur)']] }
      },
      {
        id: 'sec-2',
        title: '2. Rappels vaccinaux et sérovaccination',
        paragraphs: [
          'Les rappels vaccinaux consistent à réinjecter le même antigène à intervalles réguliers : les lymphocytes mémoires réagissent alors beaucoup plus vite et produisent une grande quantité d’anticorps pour prolonger la protection.',
          'Lorsqu’une personne non vaccinée se blesse avec un objet rouillé (risque de tétanos), le médecin pratique une sérovaccination : il injecte un sérum antitétanique (protection immédiate) et commence en même temps la vaccination (protection durable).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Antibiothérapie et asepsie',
        paragraphs: [
          'En complément, l’antibiothérapie utilise des antibiotiques pour détruire ou stopper uniquement les bactéries (et jamais les virus comme ceux de la grippe ou du sida).',
          'L’asepsie (stérilisation du matériel médical, lavage des mains) empêche l’entrée des microbes, tandis que l’antisepsie (alcool, Bétadine sur une plaie) élimine les microbes déjà présents localement.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Confondre vaccin (injection d’antigènes, immunité active durable) et sérum (injection d’anticorps, immunité passive immédiate mais courte). 2) Croire qu’un antibiotique soigne une infection virale.' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle méthode apporte immédiatement des anticorps tout prêts à un malade ?', options: ['La vaccination', 'La sérothérapie', 'L’asepsie', 'La phagocytose'], correctIndex: 1, explanation: 'Le sérum apporte des anticorps immédiats (immunité passive).' },
      { id: 'q2', question: 'Sur quel phénomène repose l’efficacité durable d’un vaccin et de ses rappels ?', options: ['La mémoire immunitaire', 'La coagulation', 'L’agglutination', 'La digestion'], correctIndex: 0, explanation: 'Le vaccin crée des lymphocytes mémoires durables.' },
      { id: 'q3', question: 'En cas de morsure ou plaie grave à risque tétanique chez une personne non vaccinée, on pratique :', options: ['Une sérovaccination', 'Une transfusion', 'Un dosage acido-basique', 'Une dialyse'], correctIndex: 0, explanation: 'Sérum (effet immédiat) + vaccin (effet durable).' },
      { id: 'q4', question: 'La vaccination est une méthode :', options: ['Curative et immédiate', 'Préventive, active et durable', 'Passive et brève', 'Inefficace'], correctIndex: 1, explanation: 'Le vaccin prépare l’organisme avant la rencontre avec le microbe.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Vaccin ou Sérum ?', statement: 'Pour prévenir la rougeole chez un bébé : vaccin ou sérum ? Pour soigner un enfant piqué par un scorpion (venin) : vaccin ou sérum ?', solution: 'Rougeole (prévention) : vaccin. Envenimation urgente : sérum antivenimeux.' },
      { id: 'ex2', title: 'Exercice 2 : Rôle du rappel', statement: 'Pourquoi fait-on des injections de rappel pour certains vaccins ?', solution: 'Pour stimuler les lymphocytes mémoires et maintenir un taux d’anticorps protecteur dans le sang.' },
      { id: 'ex3', title: 'Exercice 3 : PEV au Sénégal', statement: 'Citer deux maladies évitées grâce au Programme Élargi de Vaccination (PEV) des enfants.', solution: 'Poliomyélite, rougeole, tétanos, tuberculose (BCG), diphtérie, coqueluche, hépatite B.' }
    ],
    memo: ['Vaccin = préventif, actif, lent, durable (mémoire).', 'Sérum = curatif, passif, immédiat, bref.'],
    lexicon: [{ term: 'Anatoxine', def: 'Toxine microbienne rendue inoffensive mais conservant son pouvoir vaccinant.' }]
  }),
  buildSvt3Lesson({
    id: '3eme-svt-11-vih-sida',
    part: 'Partie 3 : Thème III — Immunité et VIH/sida',
    chapter: 'Chapitre 11 : Le VIH/sida',
    title: 'Dysfonctionnement du système immunitaire : cas de l’infection au VIH/sida',
    description: 'Cible du VIH (lymphocytes T4), évolution de l’infection (primo-infection, phase asymptomatique/séropositivité, phase sida avec maladies opportunistes), dépistage, prévention et traitements ARV.',
    duration: '4 h',
    tags: ['VIH / Sida', 'Lymphocytes T4', 'Prévention', 'ARV', 'BFEM'],
    objectives: ['Expliquer pourquoi le VIH affaiblit tout le système immunitaire (destruction des LT4).', 'Distinguer séropositivité asymptomatique et sida déclaré (maladies opportunistes).', 'Connaître les voies de transmission, les gestes sans risque et les moyens de prévention.'],
    prerequisites: ['Rôle des lymphocytes B et T.'],
    sections: [
      { id: 'sec-1', title: '1. Comment le VIH attaque le système immunitaire', paragraphs: ['Le Virus de l’Immunodéficience Humaine (VIH) infecte et détruit progressivement des globules blancs essentiels : les lymphocytes T4 (chefs d’orchestre de l’immunité). Sans LT4, les lymphocytes B et T8 ne sont plus activés : l’organisme devient vulnérable aux maladies opportunistes (tuberculose, diarrhées, candidoses...).'] },
      { id: 'sec-2', title: '2. Séropositivité et sida', paragraphs: ['Une personne est séropositive lorsqu’elle possède des anticorps anti-VIH dans son sang (test de dépistage positif). Après une phase sans symptômes pouvant durer des années, si la personne n’est pas traitée par antirétroviraux (ARV), le nombre de LT4 s’effondre et le sida se déclare.'] },
      { id: 'sec-3', title: '3. Transmission, prévention et solidarité', paragraphs: ['3 voies de transmission : sexuelle (rapports non protégés), sanguine (matériel souillé non stérilisé) et mère-enfant (grossesse, accouchement, allaitement sans suivi). Le VIH NE se transmet PAS par les moustiques, poignées de main, repas ou toilettes. Prévention : fidélité/abstinence, préservatif, matériel stérile, dépistage volontaire et traitement ARV.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quelles cellules immunitaires « chefs d’orchestre » sont détruites par le VIH ?', options: ['Les globules rouges', 'Les lymphocytes T4 (LT4)', 'Les plaquettes', 'Les neurones'], correctIndex: 1, explanation: 'La destruction des LT4 paralyse toute la réponse immunitaire spécifique.' },
      { id: 'q2', question: 'Que signifie « être séropositif au VIH » ?', options: ['Être guéri du VIH', 'Avoir des anticorps anti-VIH dans le sang (être porteur du virus)', 'Avoir du paludisme', 'Être vacciné contre le VIH'], correctIndex: 1, explanation: 'La séropositivité révèle la présence d’anticorps anti-VIH suite à l’infection.' },
      { id: 'q3', question: 'Que sont les « maladies opportunistes » au stade sida ?', options: ['Des maladies graves profitant de l’effondrement des défenses immunitaires', 'Des maladies transmises uniquement par les moustiques', 'Des allergies bénignes', 'Des fractures'], correctIndex: 0, explanation: 'Tuberculose, mycoses et infections diverses deviennent graves sans LT4.' },
      { id: 'q4', question: 'Quel traitement permet aujourd’hui aux personnes vivant avec le VIH de bloquer le virus et de vivre longtemps ?', options: ['Les antirétroviraux (ARV)', 'L’aspirine seule', 'Les antibiotiques seuls', 'Le sucre'], correctIndex: 0, explanation: 'Les ARV empêchent la multiplication du VIH.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Expliquer l’immunodéficience', statement: 'Pourquoi la baisse du nombre de LT4 entraîne-t-elle aussi une baisse de la production d’anticorps par les LB ?', solution: 'Parce que les LT4 activent et stimulent la multiplication des LB et des LT8.' },
      { id: 'ex2', title: 'Exercice 2 : Voies de transmission', statement: 'Citer les 3 voies de transmission du VIH et 3 situations de la vie courante sans aucun risque.', solution: 'Transmission : sexuelle, sanguine, mère-enfant. Sans risque : serrer la main, partager un repas, piqûre de moustique.' },
      { id: 'ex3', title: 'Exercice 3 : Dépistage', statement: 'Pourquoi le dépistage volontaire et gratuit est-il utile même sans symptôme ?', solution: 'Parce qu’on peut être séropositif sans signe visible et qu’un traitement ARV précoce protège sa santé et évite de transmettre le virus.' }
    ],
    memo: ['VIH détruit les LT4 → effondrement immunitaire → maladies opportunistes (sida).', '3 voies : sexuelle, sanguine, mère-enfant ; traitement ARV + prévention (préservatif, dépistage).'],
    lexicon: [{ term: 'Séropositif', def: 'Personne dont le sang contient des anticorps spécifiques témoignant d’une infection par un agent donné (ici le VIH).' }]
  }),
  buildSvt3Lesson({
    id: '3eme-svt-12-tectonique-plaques',
    part: 'Partie 4 : Thème IV — Tectonique des plaques',
    chapter: 'Chapitre 12 : La tectonique des plaques',
    title: 'La tectonique des plaques',
    description: 'Dérive des continents (Wegener : arguments morphologiques, paléontologiques, géologiques), plaques lithosphériques mobiles sur l’asthénosphère, divergence (dorsales) et convergence (subduction, collision).',
    duration: '6 h',
    tags: ['Tectonique des plaques', 'Wegener', 'Dorsales', 'Subduction', 'BFEM'],
    objectives: ['Citer les arguments d’Alfred Wegener en faveur de la dérive des continents (Pangée).', 'Décrire les trois types de frontières de plaques (divergence, convergence, coulissage) et leur moteur thermique interne.'],
    prerequisites: ['Séismes et structure interne du globe (4ème).'],
    diagram: 'volcanoEarthStructure',
    sections: [
      {
        id: 'sec-1',
        title: '1. De la dérive des continents (Wegener) à la tectonique des plaques',
        paragraphs: [
          'En 1912, Alfred Wegener observa la complémentarité géométrique des côtes de l’Afrique de l’Ouest et de l’Amérique du Sud, ainsi que la présence de fossiles identiques (Mésosaure) et de roches anciennes similaires de part et d’autre de l’océan Atlantique.',
          'Il en conclut que ces continents formaient autrefois un supercontinent unique appelé la Pangée. Aujourd’hui, on sait que la lithosphère rigide est découpée en une douzaine de plaques qui se déplacent de quelques centimètres par an sur l’asthénosphère ductile.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Les mouvements aux frontières des plaques',
        paragraphs: [
          'Le moteur du déplacement des plaques provient des courants de convection lents dans le manteau terrestre, alimentés par la chaleur interne de la Terre.',
          'Les volcans, les séismes et les grandes chaînes de montagnes ne sont pas répartis au hasard : ils se concentrent principalement le long des frontières entre les plaques lithosphériques.'
        ],
        table: { headers: ['Mouvement', 'Zone géologique', 'Conséquences'], rows: [['Divergence (écartement)', 'Dorsales médio-océaniques (ex. : Atlantique)', 'Création de croûte océanique (basalte), élargissement de l’océan'], ['Convergence (rapprochement)', 'Fosses de subduction (ex. : Andes) ou collision (Himalaya)', 'Disparition de lithosphère, volcans explosifs, séismes, chaînes de montagnes']] }
      },
      {
        id: 'sec-3',
        title: '3. Conséquences géologiques majeures',
        paragraphs: [
          'Au niveau des dorsales océaniques (divergence), le magma basaltique remonte et forme un nouveau plancher océanique qui écarte progressivement l’Afrique de l’Amérique du Sud.',
          'Au niveau des zones de convergence, une plaque océanique plus dense plonge sous une autre plaque (subduction), ou deux plaques continentales s’affrontent (collision) pour soulever de hautes chaînes de montagnes.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Confondre lithosphère (croûte + manteau supérieur rigide, qui forme les plaques) et croûte seule. 2) Croire que les plaques flottent sur un océan de magma liquide : l’asthénosphère est solide mais déformable (ductile).' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Comment Wegener a-t-il appelé le supercontinent unique qui existait il y a environ 250 millions d’années ?', options: ['La Pangée', 'Le Rift', 'L’Atlantide', 'La dorsale'], correctIndex: 0, explanation: 'La Pangée s’est fragmentée pour donner les continents actuels.' },
      { id: 'q2', question: 'Que se passe-t-il au niveau d’une dorsale océanique ?', options: ['Les plaques s’écartent et créent un nouveau plancher océanique', 'Deux continents entrent en collision', 'Une plaque disparaît', 'Rien ne bouge'], correctIndex: 0, explanation: 'Les dorsales sont des zones de divergence.' },
      { id: 'q3', question: 'Quel phénomène se produit lorsqu’une plaque océanique plonge sous une plaque continentale ?', options: ['La subduction', 'La divergence', 'La sédimentation', 'L’érosion'], correctIndex: 0, explanation: 'La subduction crée des fosses profondes, séismes et volcans explosifs.' },
      { id: 'q4', question: 'Quel moteur interne met en mouvement les plaques lithosphériques ?', options: ['Les courants de convection liés à la chaleur interne du manteau', 'Les marées océaniques', 'Le vent', 'La rotation de la Lune'], correctIndex: 0, explanation: 'La chaleur interne du globe engendre des mouvements de convection dans le manteau.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Arguments de Wegener', statement: 'Citer 3 arguments prouvant que l’Afrique et l’Amérique du Sud étaient autrefois réunies.', solution: '1) Emboîtement géométrique des côtes ; 2) Fossiles terrestres identiques (Mésosaure, Glossopteris) ; 3) Continuité des chaînes de roches anciennes.' },
      { id: 'ex2', title: 'Exercice 2 : Ouverture de l’Atlantique', statement: 'Sachant que l’Atlantique s’élargit d’environ 2,5 cm/an, de combien Dakar et l’Amérique s’éloignent-elles en 1 000 ans ?', solution: '2,5 × 1 000 = 2 500 cm = 25 mètres.' },
      { id: 'ex3', title: 'Exercice 3 : Collision', statement: 'Quelle grande chaîne de montagnes résulte de la collision entre l’Inde et l’Eurasie ?', solution: 'L’Himalaya.' }
    ],
    memo: ['Wegener (Pangée) → Tectonique des plaques (lithosphère sur asthénosphère).', 'Divergence (dorsale) ; Convergence (subduction / collision) ; moteur = convection interne.'],
    lexicon: [{ term: 'Subduction', def: 'Enfoncement d’une plaque lithosphérique océanique dense dans le manteau sous une autre plaque.' }]
  }),
  buildSvt3Lesson({
    id: '3eme-svt-13-roches-metamorphiques',
    part: 'Partie 4 : Thème IV — Tectonique des plaques',
    chapter: 'Chapitre 13 : Les roches métamorphiques',
    title: 'La formation des roches métamorphiques',
    description: 'Transformation à l’état solide d’une roche préexistante sous l’effet de l’augmentation de pression et/ou de température : métamorphisme de contact (cornéennes, marbre) et métamorphisme régional (schiste, micaschiste, gneiss).',
    duration: '4 h',
    tags: ['Métamorphisme', 'Schiste', 'Gneiss', 'Marbre'],
    objectives: ['Définir le métamorphisme (transformation à l’état solide sans fusion totale).', 'Distinguer métamorphisme de contact (chaleur près d’un magma) et métamorphisme général/régional (pression + température en chaîne de montagnes).'],
    prerequisites: ['Roches sédimentaires (5ème) et magmatiques (4ème).'],
    sections: [
      { id: 'sec-1', title: '1. Qu’est-ce que le métamorphisme ?', paragraphs: ['Lorsqu’une roche sédimentaire ou magmatique est enfouie en profondeur (collision de plaques) ou chauffée par une intrusion de magma, elle subit une forte augmentation de température (T) et/ou de pression (P) : ses minéraux se réorganisent à l’ÉTAT SOLIDE (sans fondre complètement !) pour donner une roche métamorphique.'] },
      { id: 'sec-2', title: '2. Deux grands types de métamorphisme', paragraphs: ['• Métamorphisme de contact : autour d’un magma chaud (augmentation surtout de T) → un calcaire devient du marbre (ex. : marbre du Sénégal oriental à Kédougou).\n• Métamorphisme régional (ou général) : lors de la formation des chaînes de montagnes (P et T élevées) → une argile se transforme successivement en schiste, puis micaschiste, puis gneiss (texture feuilletée/rubanée).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Dans quel état physique se transforment les roches lors du métamorphisme ?', options: ['À l’état gazeux', 'À l’état solide (sans fusion complète)', 'À l’état liquide uniquement', 'En dissolution dans l’eau'], correctIndex: 1, explanation: 'Si la roche fondait totalement, elle deviendrait un magma (roche magmatique), pas métamorphique !' },
      { id: 'q2', question: 'Quels sont les deux facteurs principaux du métamorphisme ?', options: ['Le vent et la pluie', 'La température et la pression', 'La lumière et l’ozone', 'Le sel et le sucre'], correctIndex: 1, explanation: 'Pression et température croissantes recristallisent la roche.' },
      { id: 'q3', question: 'Quelle roche métamorphique provient de la transformation d’un calcaire par la chaleur ?', options: ['Le marbre', 'Le grès', 'Le basalte', 'L’argile'], correctIndex: 0, explanation: 'Calcaire + métamorphisme de contact → marbre.' },
      { id: 'q4', question: 'Dans quel ordre évolue une argile lors d’un métamorphisme régional croissant ?', options: ['Gneiss → Schiste → Argile', 'Argile → Schiste → Micaschiste → Gneiss', 'Sable → Basalte → Granite', 'Calcaire → Sel'], correctIndex: 1, explanation: 'Schistosité puis foliation apparaissent avec P et T croissantes.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Contact vs Régional', statement: 'Comparer les facteurs dominants du métamorphisme de contact et du métamorphisme régional.', solution: 'Contact : surtout température élevée (au contact d’un magma). Régional : pression et température élevées sur de vastes zones (collision/enfouissement).' },
      { id: 'ex2', title: 'Exercice 2 : Marbre de Kédougou', statement: 'Quelle roche sédimentaire initiale a donné le marbre exploité dans le Sénégal oriental ?', solution: 'Un calcaire.' },
      { id: 'ex3', title: 'Exercice 3 : Texture feuilletée', statement: 'Pourquoi le schiste se débite-t-il facilement en feuillets parallèles ?', solution: 'Parce que la forte pression orientée a aligné les minéraux plats perpendiculairement à la contrainte.' }
    ],
    memo: ['Métamorphisme = transformation à l’état solide sous P et/ou T.', 'Calcaire → Marbre ; Argile → Schiste → Micaschiste → Gneiss.'],
    lexicon: [{ term: 'Foliation', def: 'Organisation en feuillets ou lits sombres et clairs des minéraux d’une roche métamorphique (ex. : gneiss).' }]
  }),
  buildSvt3Lesson({
    id: '3eme-svt-14-cycle-roches',
    part: 'Partie 5 : Thème V — Le cycle des roches',
    chapter: 'Chapitre 14 : Le cycle des roches',
    title: 'Le cycle des roches',
    description: 'Interconnexions entre les trois grandes familles de roches (sédimentaires, métamorphiques, magmatiques) via érosion, sédimentation, enfouissement, métamorphisme, fusion (anatexie) et refroidissement.',
    duration: '2 h',
    tags: ['Cycle des roches', 'Anatexie', 'Érosion', 'Magmatisme'],
    objectives: ['Relier les trois familles de roches dans un cycle continu de la matière terrestre.', 'Décrire les transformations d’une famille à l’autre.'],
    prerequisites: ['Roches sédimentaires (5e), magmatiques (4e), métamorphiques (3e).'],
    diagram: 'sedimentaryCycle',
    sections: [
      { id: 'sec-1', title: '1. Trois familles en perpétuelle transformation', paragraphs: ['Sur Terre, la matière rocheuse est recyclée en permanence :', '• Toute roche exposée en surface subit l’érosion, le transport et la sédimentation → roche sédimentaire.\n• Enfouie en profondeur, toute roche subit pression et température → roche métamorphique.\n• Si T augmente jusqu’à la fusion (anatexie), elle forme du magma qui, en refroidissant, donne une roche magmatique (granite ou basalte).'] },
      { id: 'sec-2', title: '2. Un cycle sans début ni fin', paragraphs: ['Un granite érodé donne du sable (grès), qui enfoui devient quartzite (métamorphique), qui fondu redevient magma !'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel processus transforme n’importe quelle roche de surface en sédiments ?', options: ['La fusion', 'L’érosion (et altération)', 'Le métamorphisme', 'La subduction'], correctIndex: 1, explanation: 'L’érosion fragmente toutes les roches exposées à l’air et à l’eau.' },
      { id: 'q2', question: 'Comment passe-t-on d’une roche métamorphique (ex. : gneiss) à une roche magmatique ?', options: ['Par érosion', 'Par fusion totale donnant un magma, suivie de refroidissement', 'Par évaporation', 'Par tassement'], correctIndex: 1, explanation: 'La fusion (anatexie) produit du magma qui cristallise ensuite.' },
      { id: 'q3', question: 'Quelles sont les trois grandes familles de roches de l’écorce terrestre ?', options: ['Sédimentaires, magmatiques, métamorphiques', 'Sables, eaux, gaz', 'Granites, basaltes, laves', 'Fossiles, argiles, sels'], correctIndex: 0, explanation: 'Ce sont les trois grandes classes pétrographiques.' },
      { id: 'q4', question: 'Le cycle des roches montre que la croûte terrestre :', options: ['Est figée pour toujours', 'Recycle continuellement ses matériaux entre surface et profondeur', 'Est entièrement liquide', 'Ne change jamais'], correctIndex: 1, explanation: 'Tectonique et agents externes recyclent sans cesse les roches.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Tracer un parcours', statement: 'Expliquer comment un basalte de surface peut un jour devenir un schiste.', solution: 'Basalte → érosion/transport/dépôt d’argile (roche sédimentaire) → enfouissement sous P et T → schiste (roche métamorphique).' },
      { id: 'ex2', title: 'Exercice 2 : Compléter', statement: 'Fusion → ... → Refroidissement → ...', solution: 'Magma / Roche magmatique.' },
      { id: 'ex3', title: 'Exercice 3 : Échelles de temps', statement: 'Pourquoi ne voit-on pas un granite se transformer en gneiss en une vie humaine ?', solution: 'Parce que ces transformations géologiques prennent des millions d’années.' }
    ],
    memo: ['Surface (érosion/dépôt) → Sédimentaire ; Profondeur (P/T solide) → Métamorphique ; Fusion + refroidissement → Magmatique.'],
    lexicon: [{ term: 'Anatexie', def: 'Fusion partielle ou totale des roches en profondeur donnant naissance à un magma.' }]
  }),
  buildSvt3Lesson({
    id: '3eme-svt-15-chronologie-geologie',
    part: 'Partie 6 : Thème VI — La chronologie',
    chapter: 'Chapitre 15 : La chronologie en géologie',
    title: 'La chronologie en géologie',
    description: 'Datation relative (principes de superposition, continuité, recoupement, identité paléontologique / fossiles stratigraphiques), discordances et notion de datation absolue (radioactivité, grandes ères géologiques).',
    duration: '4 h',
    tags: ['Chronologie', 'Superposition', 'Recoupement', 'Fossiles stratigraphiques', 'BFEM'],
    objectives: ['Appliquer les principes de chronologie relative sur une coupe géologique simple.', 'Distinguer fossile stratigraphique (datation) et fossile de faciès (milieu ancien).', 'Distinguer datation relative (ordre) et datation absolue (âge chiffré).'],
    prerequisites: ['Fossiles et strates sédimentaires (5ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les quatre principes de la chronologie relative',
        paragraphs: [
          'La chronologie relative permet de classer des couches de roches sédimentaires ou des événements géologiques du plus ancien au plus récent, sans connaître leur âge chiffré exact.',
          'Pour reconstituer l’histoire géologique d’une région (comme le bassin sédimentaire sénégalo-mauritanien), le géologue s’appuie sur quatre principes fondamentaux.'
        ],
        table: { headers: ['Principe', 'Énoncé'], rows: [['Superposition', 'Dans une série non déformée, toute couche est plus récente que celle qu’elle recouvre'], ['Continuité', 'Une même couche a le même âge sur toute son étendue'], ['Recoupement', 'Tout événement (faille, filon magmatique, plissement) qui recoupe une couche est plus récent qu’elle'], ['Identité paléontologique', 'Deux couches contenant les mêmes fossiles stratigraphiques ont le même âge']] }
      },
      {
        id: 'sec-2',
        title: '2. Fossiles stratigraphiques et grandes ères',
        paragraphs: [
          'Un bon fossile stratigraphique (comme les trilobites au Primaire ou les ammonites au Secondaire) correspond à une espèce ayant évolué rapidement (courte durée d’existence géologique) mais ayant occupé une vaste aire géographique.',
          'L’histoire de la Terre, âgée d’environ 4,6 milliards d’années, est divisée en grandes ères séparées par des crises biologiques : Précambrien, Primaire (Paléozoïque), Secondaire (Mésozoïque), Tertiaire et Quaternaire (Cénozoïque).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. La datation absolue (radiochronologie)',
        paragraphs: [
          'La datation absolue permet de déterminer l’âge chiffré en années d’une roche ou d’un fossile en mesurant la décroissance d’isotopes radioactifs naturels qu’ils contiennent.',
          'On utilise le carbone 14 pour dater des restes organiques récents (moins de 50 000 ans, comme d’anciens amas coquilliers du littoral sénégalais) et l’uranium-plomb ou le potassium-argon pour les roches volcaniques très anciennes.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Confondre chronologie relative (ordre plus ancien / plus récent) et datation absolue (âge chiffré en millions d’années). 2) Confondre fossile stratigraphique (sert à dater une couche) et fossile de faciès (renseigne sur le milieu de dépôt ancien, ex. : corail).' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Une couche B repose horizontalement sur une couche A non renversée. Laquelle est la plus récente ?', options: ['La couche A', 'La couche B', 'Elles ont exactement le même âge', 'On ne peut pas savoir'], correctIndex: 1, explanation: 'Par superposition, la couche supérieure B est plus récente que A.' },
      { id: 'q2', question: 'Une faille F coupe les couches A, B et C, mais s’arrête sous la couche D. Que peut-on dire de l’âge de F ?', options: ['F est plus ancienne que A', 'F est plus récente que A, B, C et plus ancienne que D', 'F est plus récente que D', 'F est impossible'], correctIndex: 1, explanation: 'Par recoupement, F est postérieure à A, B, C, et antérieure à D qui la recouvre.' },
      { id: 'q3', question: 'Qu’est-ce qui caractérise un bon fossile stratigraphique (ex. : ammonite) ?', options: ['Durée de vie brève à l’échelle géologique et vaste répartition géographique', 'Durée de vie très longue sans évolution', 'Absence totale dans les strates', 'Forme volcanique'], correctIndex: 0, explanation: 'Il permet de dater précisément la strate dans différentes régions.' },
      { id: 'q4', question: 'Quelle méthode donne un âge chiffré en millions d’années ?', options: ['La datation relative', 'La datation absolue (radiochronologie)', 'La superposition', 'La filtration'], correctIndex: 1, explanation: 'La radioactivité naturelle permet la datation absolue.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Reconstituer une histoire géologique', statement: 'On observe de bas en haut : couches horizontales C1, C2, traversées par un filon basaltique F, le tout recouvert par C3. Donner l’ordre chronologique.', solution: '1) Dépôt de C1 ; 2) Dépôt de C2 (superposition) ; 3) Mise en place du filon F (recoupement de C1 et C2) ; 4) Dépôt de C3 (recouvre F).' },
      { id: 'ex2', title: 'Exercice 2 : Fossiles', statement: 'Quelle différence entre un fossile stratigraphique et un fossile de faciès ?', solution: 'Stratigraphique : sert à dater la couche. De faciès : renseigne sur le milieu ancien (ex. : corail = mer chaude peu profonde).' },
      { id: 'ex3', title: 'Exercice 3 : Âge de la Terre', statement: 'Quel est l’âge approximatif de la Terre ?', solution: 'Environ 4,6 milliards d’années.' }
    ],
    memo: ['Chronologie relative : superposition, continuité, recoupement, identité paléontologique.', 'Datation absolue = âge chiffré (radioactivité).'],
    lexicon: [{ term: 'Principe de recoupement', def: 'Règle selon laquelle toute structure (faille, filon) qui en recoupe une autre est plus récente que celle-ci.' }]
  })
];
