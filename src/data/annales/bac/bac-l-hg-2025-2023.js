/**
 * Annales complètes BAC Terminale L1 & L2 — Histoire-Géographie (Sessions 2025, 2024, 2023 · Sénégal)
 * Format : lettres_sh | Durée : 4 h 00 | Coef : 4 (L1) / 6 (L2)
 * Structure : Histoire (2 Dissertations + 1 Commentaire de texte · 10 pts)
 *           + Géographie (2 Dissertations + 1 Commentaire de documents/statistiques · 10 pts)
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

const makeLHG = (year, description, exercises) => ({
  id: `bac-l-hg-${year}-officiel`,
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'hg',
  subjectSlug: 'histoire-geo',
  subjectLabel: 'Histoire-Géographie',
  typeEpreuve: 'lettres_sh',
  series: 'Terminale L1 / L2',
  seriesCodes: ['L1', 'L2'],
  sessionLabel: 'Session normale · 1er groupe',
  year,
  coefficient: '4 (L1) / 6 (L2)',
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: year === 2025,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: `Annales du BAC L1/L2 — Histoire-Géographie · Session ${year}`,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description,
  exercises
});

export const BAC_L_HG_2025_2023 = [
  makeLHG(
    2025,
    'Épreuve complète BAC L1/L2 Histoire-Géographie 2025 (4h · Coef 4/6) : Histoire (Guerre froide & Non-Alignés, Décolonisation de l’AOF, Commentaire sur Bandung 1955) et Géographie (Espace nord-américain, Chine puissance émergente, Statistiques CEDEAO).',
    [
      {
        id: 'bac-l-hg25-h1',
        partLabel: 'HISTOIRE · Sujet 1 : Dissertation (au choix)',
        title: 'Le Tiers-Monde face aux deux blocs (1947–1975)',
        points: 10,
        intro: 'Le candidat traitera au choix l’un des trois sujets d’Histoire (10 points) et l’un des trois sujets de Géographie (10 points).',
        statement:
          'Sujet : « De la conférence de Bandung (1955) au milieu des années 1970, les pays du Tiers-Monde ont tenté de s’affirmer comme une force autonome entre les deux superpuissances. »\nAnalysez les formes de cette affirmation diplomatique, puis montrez les limites qu’elle a rencontrées dans le contexte de la Guerre froide.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Tiers-Monde : expression forgée par Alfred Sauvy (1952) désignant les pays nouvellement indépendants d’Asie et d’Afrique.',
              'Conférence de Bandung (1955) : acte de naissance politique du Tiers-Monde.',
              'Force autonome : refus d’alignement militaire sur les blocs américain (OTAN) et soviétique (Pacte de Varsovie).'
            ],
            reformulation: 'Comment les États issus de la décolonisation ont-ils tenté de construire une troisième voie diplomatique et économique, et pourquoi leur unité s’est-elle fragilisée ?'
          },
          problematique:
            'Dans quelle mesure le mouvement afro-asiatique et le Non-Alignement ont-ils permis au Tiers-Monde d’exister de façon indépendante face à la bipolarisation Est-Ouest entre 1947 et 1975 ?',
          introduction:
            'Au lendemain de la Seconde Guerre mondiale, la scène internationale est dominée par la rivalité idéologique et stratégique entre les États-Unis et l’URSS. Parallèlement, la vague des indépendances en Asie puis en Afrique fait émerger de nouveaux États souverains que le démographe Alfred Sauvy qualifie en 1952 de « Tiers-Monde ». Refusant d’être de simples satellites des deux superpuissances, ces pays cherchent à peser collectivement sur les affaires mondiales. Comment cette troisième voie s’est-elle construite de Bandung aux années 1970, et à quelles limites géopolitiques et économiques s’est-elle heurtée ?',
          plan: [
            {
              titre: 'I. L’affirmation politique et économique du Tiers-Monde (1955–1974)',
              sousParties: [
                {
                  titre: 'A. L’élan de Bandung (avril 1955) et la naissance du Non-Alignement (Belgrade, 1961)',
                  developpement: 'Réunissant 29 pays afro-asiatiques autour de Nehru, Nasser, Soekarno et Zhou Enlai, la conférence de Bandung condamne le colonialisme, le racisme et proclame la coexistence pacifique. En 1961 à Belgrade, Tito, Nehru et Nasser fondent le Mouvement des Non-Alignés, refusant les pactes militaires de la Guerre froide.',
                  exemple: 'Adoption des 10 principes de Bandung (souveraineté, égalité des nations, non-ingérence) et soutien actif aux luttes d’indépendance africaines.'
                },
                {
                  titre: 'B. La revendication d’un Nouvel Ordre Économique International (NOEI)',
                  developpement: 'Au-delà de l’indépendance politique, le Tiers-Monde dénonce la détérioration des termes de l’échange. Il s’organise à l’ONU autour du Groupe des 77 (CNUCED, 1964) et obtient en 1974 l’adoption de la déclaration sur le NOEI.',
                  exemple: 'Création de l’OPEP (1960) et premier choc pétrolier d’octobre 1973 illustrant le poids stratégique des producteurs de matières premières.'
                }
              ],
              transition: 'Toutefois, cette ambition unitaire se heurte rapidement aux ingérences des deux grands et à la divergence croissante des trajectoires économiques.'
            },
            {
              titre: 'II. Les limites et les fragilités de l’autonomie du Tiers-Monde',
              sousParties: [
                {
                  titre: 'A. Les conflits périphériques et le jeu des deux superpuissances',
                  developpement: 'Malgré le principe de non-alignement, l’URSS et les États-Unis interviennent militairement, financièrement ou politiquement pour étendre leurs zones d’influence dans le Sud.',
                  exemple: 'Crise du Congo (1960–1965), guerre du Vietnam, guerres civiles en Angola et dans la Corne de l’Afrique, coups d’État soutenus en Amérique latine.'
                },
                {
                  titre: 'B. L’éclatement économique et les divisions idéologiques internes',
                  developpement: 'Dans les années 1970, le Tiers-Monde cesse d’être homogène : les pays pétroliers s’enrichissent, les nouveaux pays industrialisés d’Asie (Corée du Sud, Taïwan) décollent, tandis que les pays les moins avancés (PMA) s’enfoncent dans l’endettement.',
                  exemple: 'Tensions frontalières entre membres du mouvement (guerre sino-indienne de 1962, rivalités indo-pakistanaises) et alignements de fait de certains régimes (Cuba sur l’URSS, Arabie saoudite sur les États-Unis).'
                }
              ]
            }
          ],
          conclusion:
            'De 1947 à 1975, le Tiers-Monde a réussi à imposer la décolonisation et la question du développement au cœur de l’agenda international. Si les rivalités de la Guerre froide et l’hétérogénéité économique ont limité la portée du Non-Alignement, l’esprit de Bandung demeure le socle de la diplomatie contemporaine du « Sud global ».',
          baremeCorrecteur: [
            'Introduction et problématique : 2 pts',
            'Repères exacts (1952, 1955, 1961, 1964, 1973–1974) et analyse diplomatique : 3,5 pts',
            'Analyse des limites géopolitiques et économiques : 3 pts',
            'Conclusion et qualité de la rédaction : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg25-h2',
        partLabel: 'HISTOIRE · Sujet 2 : Dissertation (au choix)',
        title: 'La décolonisation de l’Afrique occidentale française (1944–1960)',
        points: 10,
        statement:
          'Sujet : Expliquez les étapes majeures qui ont conduit les territoires de l’Afrique occidentale française (AOF), en particulier le Sénégal, de la Conférence de Brazzaville (1944) aux indépendances de 1960, en mettant en lumière le rôle des leaders africains.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'AOF : fédération regroupant huit colonies françaises d’Afrique de l’Ouest dont Dakar était la capitale fédérale.',
              'Conférence de Brazzaville (1944) : point de départ des réformes coloniales sans envisager l’indépendance.',
              'Leaders africains : Léopold Sédar Senghor, Lamine Guèye, Mamadou Dia, Félix Houphouët-Boigny, Sékou Touré, Modibo Keïta.'
            ],
            reformulation: 'Retracer le processus pacifique et politique de l’émancipation de l’AOF (1944–1960) et évaluer le débat entre fédéralistes et territorialistes.'
          },
          problematique:
            'Comment l’évolution institutionnelle de l’Union française puis de la Communauté, conjuguée à l’action des mouvements politiques africains, a-t-elle débouché sur les indépendances de 1960 en AOF ?',
          introduction:
            'Au sortir de la Seconde Guerre mondiale, la participation décisive des tirailleurs africains à la libération de la France rend intenable le maintien du statut colonial d’avant-guerre. De la Conférence de Brazzaville en janvier 1944 à la proclamation des indépendances en 1960, les territoires de l’Afrique occidentale française connaissent une mutation politique rapide et majoritairement négociée. Quelles ont été les grandes étapes de cette marche vers la souveraineté et quel rôle décisif y ont joué les élites et mouvements africains ?',
          plan: [
            {
              titre: 'I. De Brazzaville à la Loi-cadre Defferre : l’éveil politique et les réformes (1944–1956)',
              sousParties: [
                {
                  titre: 'A. L’Union française (1946) et les premières conquêtes parlementaires',
                  developpement: 'Si Brazzaville écarte toute idée d’autonomie, la Constitution de 1946 crée l’Union française. Les députés africains au Palais-Bourbon arrachent des réformes fondamentales : abolition du travail forcé (loi Houphouët-Boigny) et extension de la citoyenneté (loi Lamine Guèye).',
                  exemple: 'Création du Rassemblement Démocratique Africain (RDA) à Bamako en octobre 1946 et du Bloc Démocratique Sénégalais (BDS) par Senghor et Mamadou Dia en 1948.'
                },
                {
                  titre: 'B. La Loi-cadre Defferre (juin 1956) : autonomie interne et « balkanisation »',
                  developpement: 'Face à la pression anticoloniale (défaite de Diên Biên Phu en 1954, guerre d’Algérie), la France accorde le suffrage universel et des conseils de gouvernement locaux, mais au niveau de chaque territoire plutôt que de la fédération.',
                  exemple: 'Mamadou Dia devient vice-président du Conseil de gouvernement du Sénégal ; Senghor critique le risque de « balkanisation » de l’AOF.'
                }
              ],
              transition: 'Le retour au pouvoir du général de Gaulle en 1958 précipite l’étape décisive vers la souveraineté internationale.'
            },
            {
              titre: 'II. De la Communauté (1958) aux indépendances de 1960',
              sousParties: [
                {
                  titre: 'A. Le référendum du 28 septembre 1958 : le « Non » guinéen et le « Oui » fédéraliste',
                  developpement: 'La Constitution de la Ve République propose une Communauté franco-africaine. La Guinée de Sékou Touré choisit le « Non » et accède immédiatement à l’indépendance (2 octobre 1958), tandis que le Sénégal et les autres territoires votent « Oui » tout en préparant une indépendance concertée.',
                  exemple: 'Création de la Fédération du Mali (Sénégal et Soudan français) en janvier 1959 pour préserver l’unité ouest-africaine.'
                },
                {
                  titre: 'B. 1960, l’année des indépendances et l’éclatement de la Fédération du Mali',
                  developpement: 'Des accords de transfert de compétences sont signés avec Paris. La Fédération du Mali accède à l’indépendance le 4 avril 1960 (proclamée le 20 juin), mais des divergences politiques entre Dakar et Bamako entraînent son éclatement dans la nuit du 19 au 20 août 1960.',
                  exemple: 'Proclamation de la République indépendante du Sénégal (Senghor président, Mamadou Dia président du Conseil) et indépendance de la Côte d’Ivoire, du Niger, du Dahomey et de la Haute-Volta en août 1960.'
                }
              ]
            }
          ],
          conclusion:
            'La décolonisation de l’AOF fut un processus essentiellement politique, marqué par la combativité parlementaire et syndicale des acteurs africains. Si elle a évité les guerres de libération meurtrières connues en Indochine ou en Algérie, l’échec des projets fédéraux a laissé place à des États-nations aux frontières héritées de la colonisation, rendant plus urgente la construction ultérieure de l’intégration régionale.',
          baremeCorrecteur: [
            'Chronologie exacte (1944, 1946, 1956, 1958, 1960) : 3,5 pts',
            'Rôle précis des partis et leaders (BDS, RDA, Senghor, Dia, Sékou Touré, Houphouët-Boigny) : 3 pts',
            'Analyse de la Loi-cadre et de la Fédération du Mali : 2 pts',
            'Expression et structure : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg25-h3',
        partLabel: 'HISTOIRE · Sujet 3 : Commentaire de texte historique (au choix)',
        title: 'Discours de clôture de la Conférence de Bandung (avril 1955)',
        points: 10,
        quoteBox: {
          title: 'Extrait adapté des principes de Bandung (avril 1955)',
          paragraphs: [
            '« La Conférence afro-asiatique a examiné les problèmes d’intérêt commun et les moyens par lesquels les peuples d’Asie et d’Afrique peuvent réaliser une coopération économique, culturelle et politique plus étroite. Elle déclare que le colonialisme dans toutes ses manifestations est un mal auquel il doit être mis fin rapidement.',
            'Libérées de la méfiance et de la crainte, les nations doivent pratiquer la tolérance et vivre en paix l’une avec l’autre dans un esprit de bon voisinage : respect de la souveraineté et de l’intégrité territoriale de toutes les nations, reconnaissance de l’égalité de toutes les races, abstention de tout arrangement de défense collective destiné à servir les intérêts particuliers d’une des grandes puissances. »'
          ],
          source: 'Communiqué final de la Conférence de Bandung, 24 avril 1955 (extraits pédagogiques).'
        },
        questions: [
          { text: 'Présenter le document (nature, date, auteurs collectifs) et le replacer dans le contexte historique de 1955.', bareme: '3 pts' },
          { text: 'Dégager et expliquer les grandes revendications anticoloniales et pacifistes exprimées dans ce texte.', bareme: '4 pts' },
          { text: 'Montrer la portée historique de ce texte pour l’Afrique et les relations internationales jusqu’aux années 1970.', bareme: '3 pts' }
        ],
        solutionSteps: [
          '1. Présentation et contexte (3 pts) : Il s’agit d’extraits du communiqué final adopté le 24 avril 1955 à Bandung (Indonésie) par 29 États d’Asie et d’Afrique (dont l’Inde de Nehru, l’Égypte de Nasser, l’Indonésie de Soekarno, la Chine de Zhou Enlai, et des observateurs africains). En 1955, la décolonisation est largement achevée en Asie (Inde 1947, Indochine 1954), la guerre d’Algérie vient d’éclater (novembre 1954) et la Guerre froide fige le monde autour des pactes militaires (OTAN, Pacte de Varsovie en mai 1955, pacte de Bagdad).',
          '2. Idées directrices et explication (4 pts) : (a) Condamnation radicale du colonialisme (« un mal auquel il doit être mis fin rapidement ») et du racisme (visant notamment l’apartheid en Afrique du Sud) ; (b) Volonté de coopération Sud-Sud (économique, culturelle, politique) ; (c) Refus de la logique des blocs (« abstention de tout arrangement de défense collective » au service d’une grande puissance) et attachement aux principes de la Charte de l’ONU (souveraineté, non-ingérence, coexistence pacifique).',
          '3. Portée historique (3 pts) : Bandung accélère moralement et diplomatiquement les indépendances africaines (Maroc et Tunisie en 1956, Ghana en 1957, AOF/AEF en 1960). Il pose les bases du Mouvement des Non-Alignés (Belgrade, 1961), de l’OUA (Addis-Abeba, 1963) et des revendications économiques du G77 et du NOEI (1974), malgré les divisions ultérieures du Tiers-Monde.'
        ],
        finalResult: 'Commentaire structuré en 3 temps : contexte 1955 (décolonisation + Guerre froide), triptyque anticolonialisme/coexistence/non-alignement, et héritage durable (1960, 1961, 1963).'
      },
      {
        id: 'bac-l-hg25-g1',
        partLabel: 'GÉOGRAPHIE · Sujet 1 : Dissertation (au choix)',
        title: 'Les États-Unis dans l’espace nord-américain : fondements et limites d’une hyperpuissance',
        points: 10,
        statement:
          'Sujet : Après avoir analysé les fondements territoriaux, humains et économiques de la puissance des États-Unis au sein de l’espace nord-américain (ACEUM), montrez les défis internes et externes auxquels cette puissance est aujourd’hui confrontée.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Espace nord-américain / ACEUM : intégration économique États-Unis–Canada–Mexique (succédant à l’ALENA en 2020).',
              'Fondements : immensité territoriale (9,8 millions km²), dynamisme démographique, innovation technologique, dollar, soft power.',
              'Défis : inégalités sociales, déficits commercial/budgétaire, concurrence chinoise, enjeux climatiques.'
            ],
            reformulation: 'Expliquer ce qui fonde l’hégémonie économique américaine en Amérique du Nord et dans le monde, tout en soulignant ses fragilités contemporaines.'
          },
          problematique:
            'Sur quels atouts majeurs repose la puissance des États-Unis dans l’espace nord-américain, et dans quelle mesure ses vulnérabilités internes et la montée de nouveaux rivaux la remettent-elles en question ?',
          introduction:
            'Première économie mondiale par le PIB nominal, pivot de l’Accord Canada–États-Unis–Mexique (ACEUM), les États-Unis incarnent depuis 1945 une puissance globale à la fois économique, technologique, financière et culturelle. Cette suprématie s’appuie sur un territoire immense et maîtrisé ainsi que sur une capacité d’innovation inégalée. Pourtant, les fractures sociales internes, la désindustrialisation de certaines régions et la concurrence de la Chine interrogent la pérennité de cette hégémonie. Quels sont les fondements de la puissance américaine et quelles en sont les limites actuelles ?',
          plan: [
            {
              titre: 'I. Les fondements solides de la puissance américaine',
              sousParties: [
                {
                  titre: 'A. Un territoire vaste, riche et remarquablement connecté',
                  developpement: 'Dotés de 9,8 millions de km², de vastes plaines agricoles (Grandes Plaines, Corn Belt) et d’importantes ressources énergétiques (pétrole et gaz de schiste), les États-Unis disposent d’infrastructures multimodales (autoroutes, hubs aériens, façades maritimes Atlantique et Pacifique) ouvertes sur le monde.',
                  exemple: 'Mégalopolis du Nord-Est (BosWash) et dynamisme de la Sun Belt (Californie, Texas, Floride).'
                },
                {
                  titre: 'B. Innovation technologique, puissance financière et intégration nord-américaine',
                  developpement: 'La puissance repose sur la recherche-développement (universités de rang mondial, Silicon Valley, géants numériques GAFAM), le rôle du dollar comme monnaie de réserve mondiale et la complémentarité au sein de l’ACEUM (ressources du Canada, main-d’œuvre manufacturière du Mexique).',
                  exemple: 'Les maquiladoras à la frontière américano-mexicaine et les places financières de Wall Street et Chicago.'
                }
              ],
              transition: 'Néanmoins, cette puissance colossale comporte des fragilités socio-territoriales et géopolitiques de plus en plus visibles.'
            },
            {
              titre: 'II. Les défis internes et les remises en cause externes',
              sousParties: [
                {
                  titre: 'A. Fractures sociales, déséquilibres territoriaux et défis environnementaux',
                  developpement: 'Les inégalités de revenus, le coût élevé de la santé et de l’éducation, ainsi que le déclin de la Rust Belt (anciennes régions industrielles des Grands Lacs) alimentent de fortes tensions sociales. S’y ajoutent une empreinte carbone très élevée et des aléas climatiques accrus.',
                  exemple: 'Déclin urbain de Detroit face à l’essor des métropoles technologiques de la côte Ouest.'
                },
                {
                  titre: 'B. Endettement, déficit commercial et rivalité stratégique avec la Chine',
                  developpement: 'Les États-Unis accumulent un déficit commercial chronique et une dette publique massive. Leur leadership technologique et commercial est directement contesté par l’essor de la Chine et la multipolarisation de l’économie mondiale (BRICS+).',
                  exemple: 'Tensions commerciales et technologiques sino-américaines autour des semi-conducteurs et de l’intelligence artificielle.'
                }
              ]
            }
          ],
          conclusion:
            'Les États-Unis demeurent le cœur d’une puissance nord-américaine multidimensionnelle grâce à leur innovation, leur marché et leur poids financier. Toutefois, le maintien de leur leadership dépendra de leur capacité à réduire leurs fractures sociales et à engager une transition écologique tout en s’adaptant à un monde devenu multipolaire.',
          baremeCorrecteur: [
            'Introduction et problématique : 2 pts',
            'Fondements territoriaux, économiques et rôle de l’ACEUM : 3,5 pts',
            'Analyse nuancée des défis internes et externes : 3 pts',
            'Vocabulaire géographique et conclusion : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg25-g2',
        partLabel: 'GÉOGRAPHIE · Sujet 2 : Dissertation (au choix)',
        title: 'La Chine : une puissance émergente aux contrastes spatiaux et sociaux marqués',
        points: 10,
        statement:
          'Sujet : Montrez les facteurs qui expliquent l’ascension économique spectaculaire de la Chine depuis 1978, puis analysez les déséquilibres spatiaux, démographiques et environnementaux qui accompagnent ce développement.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Réformes de 1978 (Deng Xiaoping) : « socialisme de marché », ouverture aux capitaux étrangers, Zones Économiques Spéciales (ZES).',
              'Puissance émergente : deuxième économie mondiale, premier exportateur de marchandises.',
              'Contrastes spatiaux : opposition littoral développé / intérieur en retard.'
            ],
            reformulation: 'Expliquer les ressorts du décollage chinois depuis 1978 et montrer les déséquilibres qu’il engendre.'
          },
          problematique:
            'Comment la Chine est-elle devenue en quatre décennies l’atelier du monde et une puissance technologique majeure, et à quel prix spatial, démographique et écologique ?',
          introduction:
            'En 1978, la Chine était encore un pays majoritairement rural et fermé. En un peu plus de quarante ans, elle s’est hissée au rang de deuxième puissance économique mondiale et de premier partenaire commercial de l’Afrique. Cette ascension fulgurante s’appuie sur un modèle original mêlant pilotage étatique et ouverture mondialisée, mais elle génère de profondes disparités internes. Quels sont les moteurs de la puissance chinoise et quels défis majeurs doit-elle relever ?',
          plan: [
            {
              titre: 'I. Les facteurs de l’ascension économique de la Chine',
              sousParties: [
                {
                  titre: 'A. L’ouverture maîtrisée par l’État depuis 1978',
                  developpement: 'Sous l’impulsion de Deng Xiaoping, la Chine crée des Zones Économiques Spéciales (Shenzhen, Canton, Shanghai) qui attirent les investissements directs étrangers (IDE) grâce à une main-d’œuvre abondante et qualifiée, puis adhère à l’OMC en 2001.',
                  exemple: 'Transformation de Shenzhen, village de pêcheurs en 1980 devenu métropole technologique de plus de 17 millions d’habitants.'
                },
                {
                  titre: 'B. Montée en gamme technologique et projection mondiale',
                  developpement: 'De simple atelier textile et électronique, la Chine est passée aux hautes technologies (télécommunications, énergies renouvelables, véhicules électriques, TGV) et étend son influence via les « Nouvelles Routes de la soie » (BRI) et la coopération sino-africaine.',
                  exemple: 'Infrastructures financées en Afrique (autoroute Ila Touba et arène nationale au Sénégal, chemins de fer en Afrique de l’Est).'
                }
              ],
              transition: 'Ce succès macroéconomique masque cependant des fractures internes et des défis structurels considérables.'
            },
            {
              titre: 'II. Les déséquilibres spatiaux, démographiques et environnementaux',
              sousParties: [
                {
                  titre: 'A. Une Chine à deux vitesses : littoral prospère contre intérieur enclavé',
                  developpement: 'La richesse et les grandes métropoles (Pékin, Shanghai, Hong Kong) se concentrent sur la façade pacifique, tandis que les provinces de l’Ouest et du Centre restent moins industrialisées, nourrissant un exode rural massif (travailleurs migrants mingong).',
                  exemple: 'Écart de PIB par habitant très marqué entre Shanghai et les provinces rurales de l’Ouest.'
                },
                {
                  titre: 'B. Vieillissement démographique et pression écologique',
                  developpement: 'Conséquence de la politique de l’enfant unique (1979–2015), la population chinoise vieillit rapidement et a amorcé son recul démographique. Parallèlement, l’industrialisation rapide a entraîné une forte pollution atmosphérique et hydrique, poussant Pékin à investir massivement dans le solaire et l’éolien.',
                  exemple: 'Première émettrice mondiale de CO2 en volume total, mais aussi premier producteur mondial de panneaux solaires.'
                }
              ]
            }
          ],
          conclusion:
            'La Chine illustre la réussite la plus spectaculaire de rattrapage économique contemporain. Pour consolider son rang de grande puissance, elle doit désormais rééquilibrer son territoire, stimuler sa consommation intérieure et réussir sa double transition démographique et écologique.',
          baremeCorrecteur: [
            'Introduction et problématique : 2 pts',
            'Rôle des réformes de 1978, ZES, OMC 2001 et montée en gamme : 3,5 pts',
            'Contrastes littoral/intérieur, vieillissement et environnement : 3 pts',
            'Conclusion et maîtrise du vocabulaire : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg25-g3',
        partLabel: 'GÉOGRAPHIE · Sujet 3 : Commentaire de documents statistiques (au choix)',
        title: 'L’espace CEDEAO : dynamiques démographiques et défis d’intégration économique',
        points: 10,
        documents: [
          {
            label: 'Document 1',
            title: 'Indicateurs clés de l’espace ouest-africain (CEDEAO · ordres de grandeur)',
            dataTable: {
              headers: ['Indicateur', 'Valeur indicative', 'Enjeu géographique majeur'],
              rows: [
                ['Population totale', '~430 millions d’habitants', 'Vaste marché intérieur et jeunesse (> 60 % ont moins de 25 ans)'],
                ['Taux de croissance démographique', '~2,5 % / an', 'Forte pression sur l’école, la santé et l’emploi urbain'],
                ['Taux d’urbanisation', '~49 % (en hausse rapide)', 'Macrocéphalie de métropoles côtières (Lagos, Abidjan, Dakar)'],
                ['Part du commerce intra-régional', '~10 à 12 % des échanges', 'Intégration encore faible face aux échanges avec l’extérieur']
              ]
            },
            source: 'Synthèse pédagogique BAC Sénégal (d’après CEDEAO / Banque mondiale).'
          }
        ],
        questions: [
          { text: 'Expliquer en quoi le dynamisme démographique ouest-africain constitue à la fois un atout (dividende démographique) et un défi pour les États de la CEDEAO.', bareme: '3,5 pts' },
          { text: 'Analyser les causes structurelles de la faiblesse du commerce intra-régional (10 à 12 %) comparé à d’autres ensembles régionaux comme l’Union européenne (> 60 %).', bareme: '3,5 pts' },
          { text: 'Proposer des stratégies concrètes permettant d’accélérer l’intégration économique et territoriale de l’Afrique de l’Ouest.', bareme: '3 pts' }
        ],
        solutionSteps: [
          '1. Dynamisme démographique : atout et défi (3,5 pts) : Avec environ 430 millions d’habitants dont plus de 60 % ont moins de 25 ans, la CEDEAO dispose d’un potentiel humain et d’un marché intérieur considérables (main-d’œuvre abondante, dynamisme entrepreneurial et numérique). En revanche, une croissance de 2,5 %/an et une urbanisation rapide (~49 %) imposent des investissements massifs dans l’éducation, la formation professionnelle, la santé, le logement et la création d’emplois formels.',
          '2. Faiblesse du commerce intra-régional (3,5 pts) : Elle s’explique par : (a) l’extraversion héritée de la période coloniale (infrastructures tournées vers les ports pour exporter des matières premières brutes — cacao, arachide, or, pétrole — peu complémentaires entre voisins) ; (b) l’insuffisance des liaisons routières, ferroviaires et énergétiques inter-États ; (c) les barrières non tarifaires (tracasseries routières, lenteurs douanières) et la multiplicité des monnaies (franc CFA dans l’UEMOA, naira, cedi, etc.).',
          '3. Leviers d’accélération (3 pts) : Achever les grands corridors transfrontaliers (Dakar–Bamako, Abidjan–Lagos), industrialiser localement les filières agricoles et minières pour créer des complémentarités productives, harmoniser les tarifs douaniers et faciliter la libre circulation effective des personnes, des capitaux et des marchandises (en lien avec la ZLECAf).'
        ],
        finalResult: 'Commentaire articulé autour du dividende démographique, des blocages structurels du commerce intra-régional et des leviers d’intégration (corridors + transformation locale).'
      }
    ]
  ),

  makeLHG(
    2024,
    'Épreuve complète BAC L1/L2 Histoire-Géographie 2024 (4h · Coef 4/6) : Histoire (Origines et crises de la Guerre froide 1947–1962, Décolonisation de l’Inde et de l’Indochine, Commentaire sur la Charte de l’OUA 1963) et Géographie (Union européenne, Modèle japonais, Statistiques économie du Sénégal).',
    [
      {
        id: 'bac-l-hg24-h1',
        partLabel: 'HISTOIRE · Sujet 1 : Dissertation (au choix)',
        title: 'Les grandes crises de la Guerre froide de 1947 à 1962',
        points: 10,
        statement:
          'Sujet : De la rupture de 1947 à la crise des missiles de Cuba en 1962, montrez comment les États-Unis et l’URSS se sont affrontés à travers des crises majeures en Europe, en Asie et en Amérique sans jamais basculer dans une troisième guerre mondiale directe.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Rupture de 1947 : doctrine Truman, plan Marshall, doctrine Jdanov.',
              'Crises majeures : blocus de Berlin (1948–1949), guerre de Corée (1950–1953), mur de Berlin (1961), crise de Cuba (1962).',
              'Équilibre de la terreur : dissuasion nucléaire empêchant l’affrontement direct.'
            ],
            reformulation: 'Expliquer la formation des deux blocs puis la géographie des crises de 1947 à 1962 et le rôle de la dissuasion nucléaire.'
          },
          problematique:
            'Comment la bipolarisation idéologique de 1947 a-t-elle alimenté des crises aiguës sur plusieurs continents tout en débouchant, en 1962, sur la nécessité d’un dialogue entre les deux superpuissances ?',
          introduction:
            'Deux ans seulement après leur victoire commune contre le nazisme, les États-Unis et l’URSS basculent en 1947 dans la Guerre froide, un affrontement idéologique, diplomatique et militaire indirect. Entre 1947 et 1962, la tension culmine à travers une série de crises graves en Europe, en Asie puis aux portes mêmes des États-Unis. Comment ces affrontements ont-ils façonné l’ordre bipolaire et pourquoi la crise de Cuba marque-t-elle un tournant vers la détente ?',
          plan: [
            {
              titre: 'I. La cristallisation des blocs et les premières crises (1947–1953)',
              sousParties: [
                {
                  titre: 'A. La rupture de 1947 et le premier blocus de Berlin (1948–1949)',
                  developpement: 'Face à l’expansion soviétique en Europe de l’Est, Truman lance la politique d’endiguement et le plan Marshall (1947), auxquels Staline répond par la doctrine Jdanov. En 1948, Staline bloque les accès terrestres de Berlin-Ouest ; le pont aérien américain force la levée du blocus et consacre la division de l’Allemagne (RFA et RDA, 1949) et la naissance de l’OTAN.',
                  exemple: 'Création de la RFA (mai 1949) et de la RDA (octobre 1949).'
                },
                {
                  titre: 'B. L’extension de la Guerre froide en Asie : la guerre de Corée (1950–1953)',
                  developpement: 'Après la victoire communiste en Chine (1949), la Corée du Nord envahit le Sud en juin 1950. Les États-Unis interviennent sous mandat de l’ONU, la Chine soutient le Nord et l’URSS fournit l’armement. L’armistice de Panmunjeom (1953) maintient la division sur le 38e parallèle.',
                  exemple: 'Plus de 2 millions de victimes sans modification durable de la frontière.'
                }
              ],
              transition: 'Malgré l’amorce de la coexistence pacifique après la mort de Staline (1953), deux crises majeures replacent le monde au bord du gouffre en 1961–1962.'
            },
            {
              titre: 'II. De Berlin (1961) à Cuba (1962) : l’apogée de la tension et le tournant',
              sousParties: [
                {
                  titre: 'A. Le mur de Berlin (août 1961), symbole de la division de l’Europe',
                  developpement: 'Pour stopper l’hémorragie de centaines de milliers d’Allemands de l’Est fuyant vers l’Ouest, la RDA érige le 13 août 1961 un mur autour de Berlin-Ouest. Les Occidentaux protestent mais n’interviennent pas militairement, confirmant le respect tacite des zones d’influence.',
                  exemple: 'Discours de Kennedy à Berlin-Ouest en 1963 (« Ich bin ein Berliner »).'
                },
                {
                  titre: 'B. La crise des missiles de Cuba (octobre 1962) et l’ouverture de la détente',
                  developpement: 'La découverte de rampes de missiles nucléaires soviétiques à Cuba provoque un blocus naval américain. Pendant treize jours, le monde frôle la guerre nucléaire avant que Khrouchtchev n’accepte le retrait des missiles contre la promesse américaine de ne pas envahir Cuba et le retrait discret des missiles de Turquie.',
                  exemple: 'Installation du « téléphone rouge » (1963) et signature du traité d’interdiction partielle des essais nucléaires.'
                }
              ]
            }
          ],
          conclusion:
            'Entre 1947 et 1962, la Guerre froide a multiplié les foyers de crise sans jamais dégénérer en conflit mondial direct grâce à l’équilibre de la terreur nucléaire. La peur partagée en octobre 1962 ouvre ainsi une nouvelle phase des relations Est-Ouest : celle de la détente.',
          baremeCorrecteur: [
            'Introduction et bornes chronologiques (1947–1962) : 2 pts',
            'Maîtrise des 4 crises majeures (Berlin 48, Corée 50, Mur 61, Cuba 62) : 4,5 pts',
            'Analyse de la dissuasion et de la transition vers la détente : 2 pts',
            'Rédaction et conclusion : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg24-h2',
        partLabel: 'HISTOIRE · Sujet 2 : Dissertation (au choix)',
        title: 'Les formes de la décolonisation en Asie : Inde et Indochine (1945–1954)',
        points: 10,
        statement:
          'Sujet : Comparez les processus qui ont conduit à l’indépendance de l’Inde britannique (1947) et à celle de l’Indochine française (1954), en mettant en évidence leurs similitudes et leurs profondes différences.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Inde britannique : décolonisation négociée, non-violence (Gandhi, Nehru), mais partition sanglante (Inde / Pakistan, 1947).',
              'Indochine française : guerre de libération nationale (Viêt Minh de Hô Chi Minh), Diên Biên Phu (1954), accords de Genève.',
              'Approche comparative : ne pas juxtaposer deux récits séparés, mais croiser les critères.'
            ],
            reformulation: 'Comparer une émancipation négociée mais marquée par une partition communautaire (Inde) et une décolonisation armée inscrite dans la Guerre froide (Indochine).'
          },
          problematique:
            'Pourquoi la décolonisation de l’Inde et celle de l’Indochine, bien que portées par un même essor nationaliste au lendemain de 1945, ont-elles emprunté des voies radicalement opposées ?',
          introduction:
            'L’Asie est le premier continent touché par la grande vague de décolonisation d’après-1945, précipitée par l’affaiblissement des métropoles européennes et les défaites face au Japon. Pourtant, deux cas emblématiques contrastent fortement : l’Inde britannique accède à l’indépendance par la négociation en août 1947, tandis que l’Indochine française ne s’émancipe qu’au terme d’une guerre de huit ans achevée en 1954. Quels facteurs communs expliquent leur émancipation et quelles différences majeures opposent leurs trajectoires ?',
          plan: [
            {
              titre: 'I. Des facteurs d’émancipation communs mais des stratégies coloniales opposées',
              sousParties: [
                {
                  titre: 'A. L’impact de la Seconde Guerre mondiale et la force des nationalismes',
                  developpement: 'Dans les deux colonies, le mythe de l’invincibilité européenne s’est effondré en 1940–1942. Des mouvements nationalistes structurés portent la revendication d’indépendance : le Parti du Congrès (Gandhi, Nehru) et la Ligue musulmane (Ali Jinnah) en Inde ; le Viêt Minh dirigé par Hô Chi Minh en Indochine.',
                  exemple: 'Proclamation de la République démocratique du Vietnam par Hô Chi Minh dès le 2 septembre 1945.'
                },
                {
                  titre: 'B. Pragmatisme britannique contre intransigeance française',
                  developpement: 'Le gouvernement travailliste britannique (Clement Attlee) accepte le principe du départ rapide pour préserver ses intérêts économiques dans le Commonwealth. À l’inverse, la IVe République française refuse la perte de son prestige impérial et tente de reconquérir militairement l’Indochine (bombardement de Haïphong, novembre 1946).',
                  exemple: 'Mission de Lord Mountbatten en Inde (1947) contre l’envoi du corps expéditionnaire français en Indochine.'
                }
              ],
              transition: 'Ces choix opposés aboutissent néanmoins, dans les deux cas, à des indépendances douloureuses marquées par des partitions durables.'
            },
            {
              titre: 'II. Deux bilans tragiques : partition religieuse en Inde, internationalisation en Indochine',
              sousParties: [
                {
                  titre: 'A. L’Inde : indépendance négociée mais partition sanglante (1947)',
                  developpement: 'Malgré l’idéal d’une Inde unie défendu par Gandhi, les tensions entre hindous et musulmans imposent la création de deux États en août 1947 : l’Union indienne et le Pakistan. Des millions de personnes sont déplacées et des centaines de milliers périssent ; le conflit du Cachemire perdure.',
                  exemple: 'Assassinat de Gandhi en janvier 1948 par un extrémiste hindou.'
                },
                {
                  titre: 'B. L’Indochine : guerre de libération et logique de Guerre froide (1946–1954)',
                  developpement: 'À partir de 1949–1950, le conflit s’internationalise : la Chine communiste et l’URSS arment le Viêt Minh tandis que les États-Unis financent l’effort de guerre français. La défaite française de Diên Biên Phu (mai 1954) conduit aux accords de Genève (juillet 1954) qui reconnaissent l’indépendance du Laos, du Cambodge et divisent le Vietnam au 17e parallèle.',
                  exemple: 'Cette partition ouvre la voie à l’engagement américain et à la guerre du Vietnam.'
                }
              ]
            }
          ],
          conclusion:
            'Inde et Indochine illustrent les deux grands modèles de la décolonisation : la voie négociée et la lutte armée. Toutes deux confirment que la fin de la domination coloniale ne règle pas immédiatement les fractures identitaires ou géopolitiques, comme le montrent les partitions du sous-continent indien et du Vietnam.',
          baremeCorrecteur: [
            'Démarche véritablement comparative : 2,5 pts',
            'Repères et acteurs exacts (Gandhi, Nehru, Jinnah, Hô Chi Minh, 1947, 1954) : 3,5 pts',
            'Analyse des bilans et partitions : 2,5 pts',
            'Introduction, transitions et conclusion : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg24-h3',
        partLabel: 'HISTOIRE · Sujet 3 : Commentaire de texte historique (au choix)',
        title: 'La naissance de l’Organisation de l’Unité Africaine (Addis-Abeba, mai 1963)',
        points: 10,
        quoteBox: {
          title: 'Préambule de la Charte de l’OUA (25 mai 1963)',
          paragraphs: [
            '« Nous, Chefs d’État et de Gouvernement africains réunis à Addis-Abeba, convaincus que les peuples ont le droit inaliénable de déterminer leur propre destin, conscients du fait que la liberté, l’égalité, la justice et la dignité sont des objectifs essentiels à la réalisation des aspirations légitimes des peuples africains ;',
            'Résolus à sauvegarder et à consolider une indépendance et une souveraineté durement conquises, ainsi que l’intégrité territoriale de nos États, et à combattre le néocolonialisme sous toutes ses formes ; décidons de créer l’Organisation de l’Unité Africaine. »'
          ],
          source: 'Charte de l’OUA, Addis-Abeba, 25 mai 1963 (extraits).'
        },
        questions: [
          { text: 'Situer la création de l’OUA dans le contexte africain de 1963 (indépendances récentes et clivage entre groupes de Casablanca et de Monrovia).', bareme: '3 pts' },
          { text: 'Expliquer les grands principes affirmés dans ce préambule (souveraineté, intangibilité des frontières, lutte contre le néocolonialisme).', bareme: '4 pts' },
          { text: 'Évaluer brièvement les réussites et les limites de l’OUA jusqu’à sa transformation en Union africaine (2002).', bareme: '3 pts' }
        ],
        solutionSteps: [
          '1. Contexte de 1963 (3 pts) : Trois ans après la vague des indépendances de 1960, 32 États africains souverains se réunissent à Addis-Abeba (Éthiopie) à l’invitation de l’empereur Haïlé Sélassié. L’Afrique est alors divisée entre le groupe de Casablanca (Kwame Nkrumah, Nasser, Sékou Touré — partisans d’une fédération politique immédiate) et le groupe de Monrovia (Senghor, Houphouët-Boigny, Tafawa Balewa — partisans d’une coopération progressive respectant la souveraineté de chaque État).',
          '2. Principes du texte (4 pts) : Le préambule consacre un compromis favorable à la thèse de Monrovia : coopération continentale dans le respect de la souveraineté et de l’intégrité territoriale (principe d’intangibilité des frontières coloniales pour éviter les guerres de sécession), tout en affichant la solidarité totale avec les peuples encore colonisés (colonies portugaises, Rhodésie, Afrique du Sud sous apartheid) et le refus du néocolonialisme.',
          '3. Bilan et évolution (3 pts) : L’OUA a joué un rôle décisif dans l’achèvement de la décolonisation et la fin de l’apartheid (1994). Cependant, le dogme de la non-ingérence l’a souvent paralysée face aux guerres civiles et coups d’État, conduisant en 2002 à la création de l’Union africaine (UA), dotée d’un droit d’intervention en cas de crimes graves.'
        ],
        finalResult: 'Compromis d’Addis-Abeba (1963) entre panafricanisme fédéraliste et souveraineté des États, moteur de la décolonisation australe puis remplacé par l’UA en 2002.'
      },
      {
        id: 'bac-l-hg24-g1',
        partLabel: 'GÉOGRAPHIE · Sujet 1 : Dissertation (au choix)',
        title: 'L’Union européenne : une grande puissance économique face à ses défis internes',
        points: 10,
        statement:
          'Sujet : Montrez que l’Union européenne constitue l’un des principaux pôles économiques et commerciaux de la planète, puis analysez les défis démographiques, territoriaux et politiques qui freinent son rayonnement.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Union européenne : 27 États membres, ~450 millions d’habitants, marché unique, zone euro.',
              'Puissance économique : 1er pôle commercial mondial, agriculture (PAC), industrie (aéronautique, automobile, pharmacie), services.',
              'Défis : vieillissement démographique, disparités Est/Ouest et Nord/Sud, dépendances énergétiques, enjeux politiques (Brexit).'
            ],
            reformulation: 'Démontrer la solidité économique et commerciale de l’UE tout en analysant ses vulnérabilités démographiques, spatiales et politiques.'
          },
          problematique:
            'Comment l’intégration économique fait-elle de l’Union européenne un pôle majeur de la mondialisation, et quels obstacles internes limitent son affirmation comme puissance complète ?',
          introduction:
            'Née de la volonté de garantir la paix en Europe après 1945 (traité de Rome en 1957, traité de Maastricht en 1992), l’Union européenne rassemble aujourd’hui 27 États et près de 450 millions d’habitants. Grâce à son marché unique et à sa monnaie commune, l’euro, elle s’impose comme l’un des géants économiques du monde. Pourtant, le vieillissement de sa population, les écarts de richesse entre ses régions et les tensions politiques internes pèsent sur son avenir. Quels sont les atouts de la puissance européenne et quels défis doit-elle surmonter ?',
          plan: [
            {
              titre: 'I. L’Union européenne, un pôle économique et commercial majeur',
              sousParties: [
                {
                  titre: 'A. Un marché unique intégré et une puissance commerciale de premier plan',
                  developpement: 'La libre circulation des marchandises, des capitaux, des services et des personnes (espace Schengen) stimule les échanges intra-européens (> 60 % du commerce des États membres). L’euro renforce son poids financier et ses façades maritimes (Northern Range : Rotterdam, Anvers, Hambourg) la connectent à toute la planète.',
                  exemple: 'L’UE est le premier partenaire commercial historique de l’Afrique de l’Ouest et du Sénégal.'
                },
                {
                  titre: 'B. Des secteurs productifs performants et innovants',
                  developpement: 'Grâce à la Politique Agricole Commune (PAC), l’UE est une grande puissance agroalimentaire. Son industrie brille dans l’aéronautique (Airbus), la chimie-pharmacie, le luxe et les énergies renouvelables, soutenue par un secteur tertiaire et touristique leader mondial.',
                  exemple: 'La dorsale européenne (de l’Italie du Nord au Benelux) concentre richesse, recherche et sièges sociaux.'
                }
              ],
              transition: 'Cette prospérité économique contraste toutefois avec des fragilités démographiques, spatiales et géopolitiques persistantes.'
            },
            {
              titre: 'II. Les défis démographiques, territoriaux et politiques de l’UE',
              sousParties: [
                {
                  titre: 'A. Vieillissement démographique et disparités territoriales',
                  developpement: 'Avec une fécondité faible (~1,5 enfant/femme), la population européenne vieillit, ce qui menace le financement des retraites et crée des pénuries de main-d’œuvre. De plus, des écarts de PIB par habitant demeurent entre le cœur ouest-européen et les périphéries orientales ou méditerranéennes.',
                  exemple: 'Politique de cohésion et fonds structurels (FEDER) mobilisés pour rattraper le retard des pays d’Europe centrale et orientale.'
                },
                {
                  titre: 'B. Dépendances stratégiques et limites de l’intégration politique',
                  developpement: 'L’UE reste dépendante pour ses approvisionnements énergétiques et ses technologies numériques (face aux États-Unis et à la Chine). Sur le plan politique, la sortie du Royaume-Uni (Brexit, 2020) et la règle de l’unanimité en politique étrangère ou fiscale freinent sa capacité d’action rapide.',
                  exemple: 'Difficulté à parler d’une seule voix sur les questions migratoires et de défense commune.'
                }
              ]
            }
          ],
          conclusion:
            'L’Union européenne demeure un modèle inédit d’intégration régionale et une puissance économique incontournable. Son avenir repose sur sa capacité à conjuguer transition énergétique, souveraineté technologique et solidarité entre ses 27 membres.',
          baremeCorrecteur: [
            'Introduction et problématique : 2 pts',
            'Atouts économiques (marché unique, euro, PAC, Northern Range, Airbus) : 3,5 pts',
            'Défis démographiques, territoriaux et politiques : 3 pts',
            'Conclusion et précision géographique : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg24-g2',
        partLabel: 'GÉOGRAPHIE · Sujet 2 : Dissertation (au choix)',
        title: 'Le Japon : comment un archipel pauvre en ressources est-il devenu une grande puissance ?',
        points: 10,
        statement:
          'Sujet : Expliquez comment le Japon a su surmonter ses contraintes naturelles pour devenir une grande puissance économique et technologique en Asie-Pacifique, puis présentez les défis majeurs qu’il affronte aujourd’hui.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Contraintes naturelles : archipel montagneux (75 %), sismicité/tsunamis, rareté des matières premières et hydrocarbures.',
              'Atouts humains et économiques : formation, innovation, littoralisation (mégalopole pacifique), firmes transnationales.',
              'Défis : vieillissement extrême, concurrence chinoise et sud-coréenne, dépendance énergétique.'
            ],
            reformulation: 'Montrer le paradoxe japonais (pauvreté en ressources / puissance industrielle) puis ses défis contemporains.'
          },
          problematique:
            'Par quels leviers humains, technologiques et spatiaux le Japon a-t-il transformé ses contraintes naturelles en puissance mondiale, et quelles limites menacent aujourd’hui son modèle ?',
          introduction:
            'Archipel étroit, montagneux, dépourvu de matières premières et exposé aux séismes comme aux typhons, le Japon semblait peu favorisé par la nature. Pourtant, il s’est imposé dès les années 1960 comme l’une des plus grandes puissances industrielles, financières et technologiques de la planète. Comment le Japon a-t-il réussi ce défi et quelles difficultés démographiques et régionales doit-il aujourd’hui affronter ?',
          plan: [
            {
              titre: 'I. Les ressorts de la puissance japonaise face aux contraintes naturelles',
              sousParties: [
                {
                  titre: 'A. La valorisation du capital humain et de la haute technologie',
                  developpement: 'Dépourvu de ressources du sous-sol, le Japon a misé sur l’éducation, la discipline collective et la recherche-développement (> 3 % du PIB). Ses grands groupes (Toyota, Sony, Mitsubishi) dominent l’automobile, la robotique et l’électronique de précision.',
                  exemple: 'Leadership mondial dans la robotique industrielle et les véhicules hybrides.'
                },
                {
                  titre: 'B. La maîtrise du littoral et l’ouverture maritime',
                  developpement: 'L’espace utile étant rare, le Japon a conquis des terre-pleins industriels (polders) sur la mer et concentré 80 % de sa population et de son activité dans la mégalopole pacifique (Tokyo–Osaka–Fukuoka), dotée de ports géants et du train à grande vitesse Shinkansen.',
                  exemple: 'Aire urbaine de Tokyo-Yokohama, première métropole mondiale par la population (~37 millions d’habitants).'
                }
              ],
              transition: 'Ce modèle performant est toutefois confronté depuis les années 1990 à des défis structurels majeurs.'
            },
            {
              titre: 'II. Les défis démographiques, énergétiques et géopolitiques du Japon',
              sousParties: [
                {
                  titre: 'A. Un déclin démographique sans précédent',
                  developpement: 'Avec l’une des espérances de vie les plus élevées du monde et une natalité très faible, plus de 29 % des Japonais ont plus de 65 ans. La population diminue chaque année, ce qui contracte le marché intérieur et provoque des pénuries de main-d’œuvre.',
                  exemple: 'Recours croissant à la robotisation et ouverture très progressive à la main-d’œuvre étrangère.'
                },
                {
                  titre: 'B. Dépendance énergétique et concurrence asiatique',
                  developpement: 'L’accident nucléaire de Fukushima (2011) a accentué la dépendance du Japon aux importations d’hydrocarbures. Parallèlement, la montée en puissance de la Chine (qui l’a dépassé en 2010) et de la Corée du Sud concurrence directement ses industries.',
                  exemple: 'Délocalisations industrielles vers l’Asie du Sud-Est et tensions territoriales en mer de Chine orientale.'
                }
              ]
            }
          ],
          conclusion:
            'Le Japon prouve que le développement dépend avant tout de la qualité du capital humain, de l’innovation et de l’organisation spatiale. Pour préserver son rang, il doit désormais relever le défi historique du vieillissement démographique et de la transition énergétique.',
          baremeCorrecteur: [
            'Introduction et problématique : 2 pts',
            'Contraintes naturelles et ressorts (capital humain, mégalopole, FTN) : 3,5 pts',
            'Défis contemporains (vieillissement, Fukushima, Chine) : 3 pts',
            'Conclusion et vocabulaire : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg24-g3',
        partLabel: 'GÉOGRAPHIE · Sujet 3 : Commentaire de documents statistiques (au choix)',
        title: 'Les mutations structurelles de l’économie sénégalaise',
        points: 10,
        documents: [
          {
            label: 'Document 1',
            title: 'Répartition sectorielle du PIB et de l’emploi au Sénégal (ordres de grandeur)',
            dataTable: {
              headers: ['Secteur économique', 'Part dans le PIB (%)', 'Part dans l’emploi (%)', 'Principales activités'],
              rows: [
                ['Secteur primaire', '~16 %', '~30 %', 'Agriculture (arachide, mil, riz, horticulture), élevage, pêche'],
                ['Secteur secondaire', '~26 %', '~15 %', 'Agroalimentaire, cimenterie, phosphates/or, BTP, hydrocarbures (Sangomar, GTA)'],
                ['Secteur tertiaire', '~58 %', '~55 %', 'Commerce, télécoms/services numériques, transports, tourisme, finance']
              ]
            },
            source: 'Synthèse pédagogique BAC Sénégal (d’après ANSD).'
          }
        ],
        questions: [
          { text: 'Analyser la structure de l’économie sénégalaise à partir du tableau : quel contraste observe-t-on entre la part du secteur primaire dans le PIB et sa part dans l’emploi ?', bareme: '3,5 pts' },
          { text: 'Expliquer les atouts et les contraintes actuelles de l’agriculture et de l’industrie sénégalaises.', bareme: '3,5 pts' },
          { text: 'Montrer quelles perspectives ouvrent les nouvelles filières (hydrocarbures, numérique, transformation locale) pour le développement durable du Sénégal.', bareme: '3 pts' }
        ],
        solutionSteps: [
          '1. Analyse du tableau (3,5 pts) : L’économie sénégalaise est dominée par le secteur tertiaire (~58 % du PIB et ~55 % des emplois), porté par le commerce, les services financiers/télécoms et les transports. Le contraste majeur concerne le secteur primaire : il mobilise environ 30 % de la population active mais ne génère que 16 % du PIB, ce qui traduit une productivité encore limitée (agriculture pluviale, faible mécanisation).',
          '2. Atouts et contraintes (3,5 pts) : Atouts : façade maritime de plus de 700 km, fleuves Sénégal et Gambie (vallée irriguée, Niayes horticoles), ressources minières (phosphates de Taïba, or de Kédougou, zircon), infrastructures modernes (port de Dakar, AIBD, TER, autoroutes). Contraintes : variabilité climatique et dépendance aux pluies, coût de l’énergie, poids du secteur informel, déficit de transformation locale des produits bruts.',
          '3. Perspectives durables (3 pts) : L’entrée en production du pétrole (Sangomar) et du gaz (Grand Tortue Ahmeyim) peut financer l’industrialisation, l’électrification rurale et la souveraineté alimentaire si la gouvernance est transparente (évitant la « malédiction des ressources »). Le développement du numérique, des agropoles et de la formation des jeunes constitue la clé d’une croissance inclusive.'
        ],
        finalResult: 'Tertiairisation marquée, productivité agricole à relever, et levier des agropoles, du numérique et des hydrocarbures bien gouvernés.'
      }
    ]
  ),

  makeLHG(
    2023,
    'Épreuve complète BAC L1/L2 Histoire-Géographie 2023 (4h · Coef 4/6) : Histoire (Décolonisation en Afrique anglophone et australe, Fin de la Guerre froide 1985–1991, Commentaire sur l’ONU 1945) et Géographie (Brésil puissance émergente, Défis de l’urbanisation en Afrique, Statistiques démographie mondiale).',
    [
      {
        id: 'bac-l-hg23-h1',
        partLabel: 'HISTOIRE · Sujet 1 : Dissertation (au choix)',
        title: 'La décolonisation en Afrique anglophone : l’exemple de la Gold Coast (Ghana) et du Kenya',
        points: 10,
        statement:
          'Sujet : À partir des exemples de la Gold Coast (Ghana, 1957) et du Kenya (1963), montrez la diversité des formes de la décolonisation en Afrique anglophone après 1945.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Gold Coast / Ghana : voie pacifique et politique, Kwame Nkrumah, CPP, indépendance le 6 mars 1957 (1er État d’Afrique noire colonisée).',
              'Kenya : colonie de peuplement blanc (White Highlands), révolte des Mau-Mau (1952–1956), Jomo Kenyatta, indépendance en décembre 1963.',
              'Diversité des formes : colonie d’exploitation vs colonie de peuplement.'
            ],
            reformulation: 'Expliquer pourquoi le pragmatisme britannique a permis une transition pacifique au Ghana mais a rencontré une résistance violente au Kenya.'
          },
          problematique:
            'Pourquoi la décolonisation de l’Afrique britannique, bien que guidée par le principe du self-government, a-t-elle pris une forme pacifique en Gold Coast et une tournure conflictuelle au Kenya ?',
          introduction:
            'Dès l’indépendance de l’Inde en 1947, le Royaume-Uni envisage une évolution progressive de ses colonies africaines vers l’autonomie interne (self-government) puis l’indépendance au sein du Commonwealth. Pourtant, les réalités locales imposent des trajectoires très contrastées entre l’Afrique de l’Ouest et l’Afrique de l’Est. Comment les cas de la Gold Coast (devenue Ghana en 1957) et du Kenya (indépendant en 1963) illustrent-ils la diversité de la décolonisation anglophone ?',
          plan: [
            {
              titre: 'I. La Gold Coast (Ghana) : le modèle d’une émancipation politique et pacifique (1947–1957)',
              sousParties: [
                {
                  titre: 'A. Un territoire sans colons européens et un leader charismatique',
                  developpement: 'Riche colonie cacaoyère d’Afrique de l’Ouest, la Gold Coast ne compte pas de peuplement foncier européen. Kwame Nkrumah fonde en 1949 le Convention People’s Party (CPP) et lance la campagne d’« Action positive » (grèves, boycotts non violents) pour exiger « l’autonomie maintenant ».',
                  exemple: 'Victoire électorale écrasante du CPP en 1951 alors que Nkrumah est emprisonné ; Londres le libère et le nomme Premier ministre.'
                },
                {
                  titre: 'B. Le 6 mars 1957 : un phare pour toute l’Afrique noire',
                  developpement: 'Après une période d’autonomie interne réussie, la Gold Coast devient indépendante le 6 mars 1957 sous le nom symbolique de Ghana. Nkrumah affirme que l’indépendance du Ghana n’a de sens que si elle est liée à la libération totale du continent.',
                  exemple: 'Accra devient dès 1958 la capitale du panafricanisme.'
                }
              ],
              transition: 'À l’opposé, en Afrique orientale, la présence d’une minorité de colons européens propriétaires des meilleures terres rend la transition beaucoup plus violente.'
            },
            {
              titre: 'II. Le Kenya : une colonie de peuplement marquée par l’insurrection (1952–1963)',
              sousParties: [
                {
                  titre: 'A. La spoliation foncière et la révolte des Mau-Mau (1952–1956)',
                  developpement: 'Au Kenya, les colons britanniques accaparent les hauts plateaux fertiles (White Highlands), provoquant la colère des Kikuyu. Le mouvement clandestin Mau-Mau déclenche une guérilla anticoloniale en 1952. Londres instaure l’état d’urgence, emprisonne Jomo Kenyatta (chef de la KAU) et mène une répression meurtrière.',
                  exemple: 'Des dizaines de milliers de Kenyans internés dans des camps entre 1952 et 1956.'
                },
                {
                  titre: 'B. L’impasse militaire et la négociation vers l’indépendance (1963)',
                  developpement: 'Le coût financier et moral de la répression convainc Londres que le maintien de la domination blanche est impossible. Libéré en 1961, Jomo Kenyatta négocie à Londres (conférences de Lancaster House) le transfert du pouvoir et devient président du Kenya indépendant le 12 décembre 1963.',
                  exemple: 'Adhésion du Kenya au Commonwealth tout en réaffirmant la souveraineté africaine.'
                }
              ]
            }
          ],
          conclusion:
            'Les trajectoires du Ghana et du Kenya démontrent que la nature de la colonisation (exploitation sans colons ou colonie de peuplement) a été le facteur décisif des modalités de la décolonisation en Afrique anglophone, annonçant les combats plus longs encore en Rhodésie et en Afrique du Sud.',
          baremeCorrecteur: [
            'Introduction et problématique comparative : 2 pts',
            'Analyse précise de la Gold Coast / Ghana (Nkrumah, CPP, 1957) : 3,5 pts',
            'Analyse précise du Kenya (White Highlands, Mau-Mau, Kenyatta, 1963) : 3 pts',
            'Conclusion et rédaction : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg23-h2',
        partLabel: 'HISTOIRE · Sujet 2 : Dissertation (au choix)',
        title: 'De la Perestroïka à la chute de l’URSS : la fin du monde bipolaire (1985–1991)',
        points: 10,
        statement:
          'Sujet : Expliquez comment les réformes engagées par Mikhaïl Gorbatchev à partir de 1985 ont accéléré l’effondrement du bloc soviétique et la fin de la Guerre froide entre 1989 et 1991.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Perestroïka (restructuration économique) et Glasnost (transparence politique) lancées par Gorbatchev en 1985.',
              '1989 : chute du mur de Berlin (9 novembre) et effondrement des démocraties populaires.',
              '1991 : dissolution du Pacte de Varsovie et éclatement de l’URSS (décembre 1991).'
            ],
            reformulation: 'Montrer comment une tentative de sauver le système soviétique par la réforme a précipité la disparition de l’URSS et du monde bipolaire.'
          },
          problematique:
            'Comment les réformes de Mikhaïl Gorbatchev, destinées à moderniser l’URSS, ont-elles finalement provoqué l’effondrement du bloc communiste et la fin de la bipolarisation ?',
          introduction:
            'Au milieu des années 1980, l’Union soviétique s’essouffle : économie planifiée sclérosée, coût écrasant de la course aux armements face aux États-Unis de Ronald Reagan et enlisement militaire en Afghanistan. Arrivé au pouvoir en mars 1985, Mikhaïl Gorbatchev tente de sauver le système par d’ambitieuses réformes. Pourtant, six ans plus tard, l’URSS disparaît de la carte. Comment ce processus s’est-il enclenché et comment a-t-il mis fin à la Guerre froide ?',
          plan: [
            {
              titre: 'I. Les réformes de Gorbatchev et la détente internationale (1985–1988)',
              sousParties: [
                {
                  titre: 'A. Perestroïka et Glasnost : tenter de sauver le socialisme',
                  developpement: 'La Perestroïka introduit une dose d’autonomie dans les entreprises mais désorganise l’économie sans améliorer le niveau de vie. La Glasnost libère la parole publique, révélant les crimes du stalinisme et les pénuries, ce qui sape la légitimité du Parti communiste.',
                  exemple: 'Catastrophe nucléaire de Tchernobyl (avril 1986) qui met en lumière les failles du régime.'
                },
                {
                  titre: 'B. Le désarmement et la fin de l’interventionnisme extérieur',
                  developpement: 'Pour alléger le fardeau militaire, Gorbatchev signe avec Reagan le traité de Washington sur les euromissiles (1987) et décide le retrait de l’Armée rouge d’Afghanistan (1988–1989). Surtout, il renonce à la doctrine Brejnev d’intervention militaire en Europe de l’Est.',
                  exemple: 'Sommets de Reykjavik (1986) et de Washington (1987).'
                }
              ],
              transition: 'Privés du soutien militaire soviétique, les régimes communistes d’Europe de l’Est s’effondrent en quelques mois, entraînant l’URSS dans leur chute.'
            },
            {
              titre: 'II. De la chute du mur de Berlin à la dislocation de l’URSS (1989–1991)',
              sousParties: [
                {
                  titre: 'A. 1989 : la fin des démocraties populaires et du Rideau de fer',
                  developpement: 'De la Pologne (victoire de Solidarnosc) à la Hongrie (ouverture de la frontière autrichienne) puis à la Tchécoslovaquie (« Révolution de velours »), les régimes communistes tombent pacifiquement (sauf en Roumanie). Le 9 novembre 1989, la chute du mur de Berlin ouvre la voie à la réunification allemande (3 octobre 1990).',
                  exemple: 'Dissolution du CAEM et du Pacte de Varsovie en 1991.'
                },
                {
                  titre: 'B. Le réveil des nationalités et la fin de l’URSS (décembre 1991)',
                  developpement: 'À l’intérieur même de l’URSS, les républiques baltes puis l’Ukraine et la Russie (dirigée par Boris Eltsine) proclament leur souveraineté. Après l’échec du putsch des conservateurs (août 1991), les accords de Minsk et d’Alma-Ata créent la CEI ; Gorbatchev démissionne le 25 décembre 1991.',
                  exemple: 'Naissance de 15 États indépendants et fin définitive du monde bipolaire.'
                }
              ]
            }
          ],
          conclusion:
            'En cherchant à réformer un système figé, Gorbatchev a libéré des aspirations démocratiques et nationales impossibles à contenir. La disparition de l’URSS en 1991 clôt quarante-quatre ans de Guerre froide et ouvre une nouvelle ère dominée un temps par l’hyperpuissance américaine avant l’émergence d’un monde multipolaire.',
          baremeCorrecteur: [
            'Introduction et contexte de crise soviétique : 2 pts',
            'Analyse de la Perestroïka, Glasnost et désarmement : 3 pts',
            'Étapes 1989–1991 (Mur de Berlin, réunification, putsch, 25 déc. 1991) : 3,5 pts',
            'Conclusion et rédaction : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg23-h3',
        partLabel: 'HISTOIRE · Sujet 3 : Commentaire de texte historique (au choix)',
        title: 'La Charte des Nations Unies (San Francisco, 26 juin 1945)',
        points: 10,
        quoteBox: {
          title: 'Préambule de la Charte de l’ONU (26 juin 1945)',
          paragraphs: [
            '« Nous, peuples des Nations Unies, résolus à préserver les générations futures du fléau de la guerre qui deux fois en l’espace d’une vie humaine a infligé à l’humanité d’indicibles souffrances, à proclamer à nouveau notre foi dans les droits fondamentaux de l’homme, dans la dignité et la valeur de la personne humaine, dans l’égalité de droits des hommes et des femmes, ainsi que des nations, grandes et petites ;',
            'À unir nos forces pour maintenir la paix et la sécurité internationales, et à recourir aux institutions internationales pour favoriser le progrès économique et social de tous les peuples, avons décidé d’associer nos efforts pour réaliser ces desseins. »'
          ],
          source: 'Charte des Nations Unies, signée à San Francisco le 26 juin 1945.'
        },
        questions: [
          { text: 'Présenter le texte et le contexte historique de juin 1945 dans lequel naît l’ONU.', bareme: '3 pts' },
          { text: 'Relever et expliquer les trois grandes missions assignées à l’ONU dans ce préambule.', bareme: '4 pts' },
          { text: 'Montrer brièvement comment l’ONU a été à la fois freinée par la Guerre froide et renforcée par la décolonisation.', bareme: '3 pts' }
        ],
        solutionSteps: [
          '1. Présentation et contexte (3 pts) : Préambule de la Charte fondatrice de l’ONU signée le 26 juin 1945 par 51 États à San Francisco (après Yalta). L’Allemagne nazie vient de capituler (8 mai 1945) et la guerre continue dans le Pacifique jusqu’en août–septembre 1945. Après plus de 50 millions de morts et l’échec de la Société des Nations (SDN), les Alliés veulent bâtir une sécurité collective plus efficace.',
          '2. Les trois grandes missions (4 pts) : (a) Maintenir la paix et la sécurité internationales (Conseil de sécurité, Casques bleus) ; (b) Défendre les droits humains et l’égalité des peuples (Déclaration universelle de 1948, droit des peuples à disposer d’eux-mêmes) ; (c) Promouvoir le progrès économique et social via les agences spécialisées (UNESCO, OMS, FAO, UNICEF).',
          '3. Limites et portée (3 pts) : Pendant la Guerre froide, le droit de veto des cinq membres permanents (États-Unis, URSS, Royaume-Uni, France, Chine) paralyse souvent le Conseil de sécurité. En revanche, l’entrée massive des nouveaux États décolonisés (notamment africains en 1960) transforme l’Assemblée générale en tribune anticoloniale et en moteur des revendications de développement.'
        ],
        finalResult: 'Fondation de l’ONU en 1945 : paix, droits humains et coopération, entre blocages du veto et tribune de la décolonisation.'
      },
      {
        id: 'bac-l-hg23-g1',
        partLabel: 'GÉOGRAPHIE · Sujet 1 : Dissertation (au choix)',
        title: 'Le Brésil : une puissance émergente d’Amérique latine aux profonds contrastes',
        points: 10,
        statement:
          'Sujet : Montrez les atouts qui font du Brésil le géant économique de l’Amérique latine et un membre majeur des BRICS, puis analysez les inégalités socio-spatiales et les enjeux environnementaux qui fragilisent son développement.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Géant sud-américain : 8,5 millions km², > 210 millions d’habitants, 1re économie d’Amérique latine.',
              'Atouts : agrobusiness mondial (soja, café, viande, sucre), ressources minières et pétrolières, industrie (Embraer), Mercosur/BRICS.',
              'Fragilités : inégalités sociales (favelas), contrastes Sudeste / Nordeste, déforestation en Amazonie.'
            ],
            reformulation: 'Présenter la puissance agricole, industrielle et diplomatique du Brésil, puis ses profondes fractures sociales, régionales et écologiques.'
          },
          problematique:
            'Comment le Brésil s’est-il imposé comme une puissance émergente de premier plan tout en restant confronté à de graves déséquilibres sociaux, régionaux et environnementaux ?',
          introduction:
            'Grand comme un sous-continent (8,5 millions de km²) et peuplé de plus de 210 millions d’habitants, le Brésil est la première puissance économique d’Amérique latine et l’un des piliers des BRICS. Exportateur agricole mondial et pays industrialisé, il incarne la réussite des pays émergents. Pourtant, les contrastes de richesse y demeurent parmi les plus marqués du monde et la pression sur la forêt amazonienne inquiète la communauté internationale. Quels sont les fondements de la puissance brésilienne et quelles limites freinent son développement ?',
          plan: [
            {
              titre: 'I. Les atouts d’une grande puissance émergente',
              sousParties: [
                {
                  titre: 'A. Une superpuissance agricole et un sous-sol abondant',
                  developpement: 'Grâce à l’immensité de ses terres cultivables et à la modernisation de l’agrobusiness, le Brésil figure parmi les premiers producteurs et exportateurs mondiaux de soja, café, sucre, jus d’orange et viande bovine. Il dispose aussi de fer, de pétrole offshore et d’une forte production hydroélectrique et de biocarburants.',
                  exemple: 'Port de Santos, premier port exportateur d’Amérique latine.'
                },
                {
                  titre: 'B. Une base industrielle diversifiée et un rôle régional majeur',
                  developpement: 'Le Brésil possède un tissu industriel solide (automobile, sidérurgie, aéronautique avec Embraer) concentré dans le triangle São Paulo–Rio de Janeiro–Belo Horizonte. Il joue un rôle moteur dans le Mercosur et au sein des BRICS.',
                  exemple: 'São Paulo, première métropole économique et financière d’Amérique du Sud.'
                }
              ],
              transition: 'Ce dynamisme économique ne profite cependant pas également à tous les territoires ni à toutes les couches sociales.'
            },
            {
              titre: 'II. Fractures socio-spatiales et défis environnementaux',
              sousParties: [
                {
                  titre: 'A. De fortes inégalités sociales et régionales',
                  developpement: 'Malgré des programmes sociaux (Bolsa Família), les écarts de revenus restent considérables, visibles dans les métropoles où les quartiers résidentiels sécurisés côtoient les favelas. Sur le plan spatial, le Sudeste industrialisé contraste avec le Nordeste plus pauvre et frappé par les sécheresses.',
                  exemple: 'Favelas de Rio de Janeiro et exode historique du Nordeste vers le Sudeste.'
                },
                {
                  titre: 'B. Le dilemme amazonien : mise en valeur ou préservation ?',
                  developpement: 'L’avancée des fronts pionniers (élevage bovin, soja, exploitation minière et forestière) entraîne une déforestation préoccupante de l’Amazonie, poumon écologique et réservoir majeur de biodiversité, tout en menaçant les peuples autochtones.',
                  exemple: 'Conflits fonciers liés à la route Transamazonienne et politiques de lutte contre la déforestation.'
                }
              ]
            }
          ],
          conclusion:
            'Le Brésil dispose de tous les atouts d’une grande puissance du XXIe siècle, mais son émergence durable exige de réduire ses fractures sociales et régionales et de concilier valorisation économique et protection de l’Amazonie.',
          baremeCorrecteur: [
            'Introduction et problématique : 2 pts',
            'Atouts agricoles, miniers, industriels et BRICS : 3,5 pts',
            'Inégalités (favelas, Sudeste/Nordeste) et enjeux amazoniens : 3 pts',
            'Conclusion et rédaction : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg23-g2',
        partLabel: 'GÉOGRAPHIE · Sujet 2 : Dissertation (au choix)',
        title: 'L’urbanisation rapide en Afrique subsaharienne : moteurs et défis',
        points: 10,
        statement:
          'Sujet : Analysez les facteurs de la croissance urbaine rapide en Afrique subsaharienne (en vous appuyant notamment sur l’exemple de Dakar), puis montrez les principaux défis d’aménagement qu’elle pose aux États.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Croissance urbaine rapide : taux d’urbanisation proche de 45 % et en forte hausse.',
              'Moteurs : croît naturel élevé en ville + exode rural.',
              'Défis : habitat précaire, mobilité, assainissement, macrocéphalie (Dakar), emploi des jeunes.'
            ],
            reformulation: 'Expliquer pourquoi les villes africaines grandissent si vite et comment répondre aux défis urbains.'
          },
          problematique:
            'Quels sont les moteurs de l’explosion urbaine en Afrique subsaharienne, et comment les pouvoirs publics tentent-ils d’en maîtriser les effets sociaux et spatiaux ?',
          introduction:
            'Longtemps majoritairement rurale, l’Afrique subsaharienne connaît aujourd’hui le rythme d’urbanisation le plus rapide au monde. Des métropoles comme Lagos, Abidjan, Kinshasa ou Dakar concentrent une part croissante de la population et des richesses nationales. Si la ville est un puissant moteur de modernisation et d’innovation, sa croissance souvent plus rapide que les investissements publics engendre de sérieux déséquilibres. Quels facteurs alimentent cette urbanisation et quels défis d’aménagement impose-t-elle ?',
          plan: [
            {
              titre: 'I. Les moteurs d’une urbanisation spectaculaire',
              sousParties: [
                {
                  titre: 'A. Exode rural et dynamisme démographique interne',
                  developpement: 'L’exode rural, alimenté par les aléas climatiques, la baisse des revenus agricoles et l’attrait des services urbains (écoles, hôpitaux, emplois), s’est combiné à un fort accroissement naturel à l’intérieur même des villes, peuplées de jeunes en âge de fonder une famille.',
                  exemple: 'L’agglomération de Dakar concentre près d’un quart de la population sénégalaise sur seulement 0,3 % du territoire.'
                },
                {
                  titre: 'B. La polarisation économique et administrative des capitales',
                  developpement: 'Héritées de l’époque coloniale, les capitales côtières concentrent les ports, les industries, les administrations et les universités, accentuant le phénomène de macrocéphalie urbaine.',
                  exemple: 'Dakar génère plus de la moitié du PIB du Sénégal.'
                }
              ],
              transition: 'Cette concentration rapide soumet les infrastructures urbaines à une pression constante.'
            },
            {
              titre: 'II. Les grands défis de la ville africaine et les réponses engagées',
              sousParties: [
                {
                  titre: 'A. Logement, assainissement, mobilité et emploi',
                  developpement: 'L’étalement urbain non planifié multiplie les quartiers périphériques précaires exposés aux inondations saisonnières, saturant les réseaux d’eau, d’électricité et de transport. La création d’emplois formels reste inférieure à l’arrivée des jeunes, renforçant le secteur informel.',
                  exemple: 'Inondations récurrentes dans certaines zones de la banlieue dakaroise (Pikine, Guédiawaye, Keur Massar) et congestion routière.'
                },
                {
                  titre: 'B. Les stratégies de décongestionnement et de villes nouvelles',
                  developpement: 'Pour rééquilibrer le territoire, les États investissent dans les transports collectifs modernes et créent de nouveaux pôles urbains destinés à désengorger les centres historiques.',
                  exemple: 'Au Sénégal : pôle urbain de Diamniadio, Train Express Régional (TER), Bus Rapid Transit (BRT) et programmes d’assainissement.'
                }
              ]
            }
          ],
          conclusion:
            'L’urbanisation africaine est un phénomène irréversible qui peut devenir un formidable levier de développement si elle s’accompagne d’une planification rigoureuse, de transports durables et d’un rééquilibrage au profit des villes secondaires.',
          baremeCorrecteur: [
            'Introduction et problématique : 2 pts',
            'Explication des moteurs (croît naturel, exode rural, macrocéphalie) : 3 pts',
            'Défis et réponses concrètes illustrées (Dakar, Diamniadio, TER/BRT) : 3,5 pts',
            'Conclusion et précision géographique : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg23-g3',
        partLabel: 'GÉOGRAPHIE · Sujet 3 : Commentaire de documents statistiques (au choix)',
        title: 'Les grands contrastes démographiques dans le monde contemporain',
        points: 10,
        documents: [
          {
            label: 'Document 1',
            title: 'Indicateurs démographiques comparés de quatre grands ensembles (ordres de grandeur)',
            dataTable: {
              headers: ['Ensemble / Pays', 'Fécondité (enfants/femme)', 'Part des < 15 ans (%)', 'Part des ≥ 65 ans (%)', 'Espérance de vie'],
              rows: [
                ['Afrique subsaharienne', '~4,4', '~41 %', '~3 %', '~61 ans'],
                ['Union européenne', '~1,5', '~15 %', '~21 %', '~81 ans'],
                ['Japon', '~1,2', '~11 %', '~29 %', '~84 ans'],
                ['États-Unis', '~1,6', '~18 %', '~17 %', '~77 ans']
              ]
            },
            source: 'Synthèse pédagogique BAC Sénégal (d’après Division de la population de l’ONU).'
          }
        ],
        questions: [
          { text: 'Comparer la situation démographique de l’Afrique subsaharienne à celle de l’Union européenne et du Japon à partir des indicateurs du tableau.', bareme: '3,5 pts' },
          { text: 'Expliquer les raisons de la position intermédiaire des États-Unis par rapport au Japon et à l’Europe.', bareme: '3 pts' },
          { text: 'Analyser les conséquences économiques et sociales opposées de la jeunesse démographique au Sud et du vieillissement au Nord.', bareme: '3,5 pts' }
        ],
        solutionSteps: [
          '1. Comparaison Afrique subsaharienne vs UE/Japon (3,5 pts) : L’Afrique subsaharienne se trouve encore en pleine transition démographique : fécondité élevée (~4,4 enfants/femme), population très jeune (41 % de moins de 15 ans, seulement 3 % de seniors) et espérance de vie en progression (~61 ans). À l’inverse, l’Union européenne et surtout le Japon connaissent un « hiver démographique » : fécondité très inférieure au seuil de renouvellement (2,1), espérance de vie supérieure à 81–84 ans et vieillissement marqué (21 % à 29 % de 65 ans et plus).',
          '2. Position intermédiaire des États-Unis (3 pts) : Les États-Unis conservent une structure par âge légèrement plus jeune (18 % de moins de 15 ans, 17 % de seniors) grâce à une fécondité un peu plus élevée que celle du Japon et surtout à un solde migratoire positif soutenu qui renouvelle leur population active.',
          '3. Conséquences économiques et sociales (3,5 pts) : En Afrique, la jeunesse impose des efforts massifs en scolarisation, santé et création d’emplois, mais offre un dividende démographique décisif si la formation suit. Au Nord (Europe, Japon), le vieillissement alourdit les dépenses de retraites et de santé, crée des pénuries de main-d’œuvre et accentue la nécessité de l’innovation (robotique) ou de migrations qualifiées.'
        ],
        finalResult: 'Opposition nette entre transition démographique africaine (jeunesse/défi de l’emploi) et vieillissement avancé en Europe et au Japon.'
      }
    ]
  )
];
