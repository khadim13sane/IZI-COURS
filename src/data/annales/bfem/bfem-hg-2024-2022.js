/**
 * Annales complètes BFEM 3ème — Histoire-Géographie (Sessions 2024, 2023, 2022 · Sénégal)
 * Format : lettres_sh | Durée : 2 h 00 | Coef : 2 | Histoire (10 pts) + Géographie (10 pts)
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

const POP_SENEGAL_2024_SVG = `
<svg viewBox="0 0 380 185" width="380" height="185" role="img" aria-label="Évolution de la population du Sénégal de 1976 à 2023 en millions d'habitants" class="ar-svg-figure">
  <line x1="45" y1="150" x2="355" y2="150" stroke="#0D244D" stroke-width="1.8" />
  <line x1="45" y1="22" x2="45" y2="150" stroke="#0D244D" stroke-width="1.8" />
  <!-- Barres : 1976 (5,1M), 1988 (6,9M), 2002 (9,9M), 2013 (13,5M), 2023 (18,1M) -->
  <rect x="65" y="116" width="36" height="34" rx="4" fill="#93C5FD" stroke="#1E3A8A" stroke-width="1.4" />
  <rect x="125" y="104" width="36" height="46" rx="4" fill="#60A5FA" stroke="#1E3A8A" stroke-width="1.4" />
  <rect x="185" y="84" width="36" height="66" rx="4" fill="#3B82F6" stroke="#1E3A8A" stroke-width="1.4" />
  <rect x="245" y="60" width="36" height="90" rx="4" fill="#0F766E" stroke="#0D244D" stroke-width="1.4" />
  <rect x="305" y="30" width="36" height="120" rx="4" fill="#D94A2B" stroke="#7C2D12" stroke-width="1.4" />
  <text x="83" y="110" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#0D244D">5,1 M</text>
  <text x="143" y="98" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#0D244D">6,9 M</text>
  <text x="203" y="78" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#0D244D">9,9 M</text>
  <text x="263" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#0D244D">13,5 M</text>
  <text x="323" y="24" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#B6240E">18,1 M</text>
  <text x="83" y="166" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="600" fill="#334155">1976</text>
  <text x="143" y="166" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="600" fill="#334155">1988</text>
  <text x="203" y="166" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="600" fill="#334155">2002</text>
  <text x="263" y="166" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="600" fill="#334155">2013</text>
  <text x="323" y="166" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="600" fill="#334155">2023</text>
  <text x="200" y="181" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="600" fill="#475569">Évolution de la population du Sénégal (Recensements ANSD)</text>
</svg>
`;

export const BFEM_HG_2024 = {
  id: 'bfem-hg-2024-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'histoire-geo',
  subjectSlug: 'histoire-geo',
  subjectLabel: 'Histoire-Géographie',
  typeEpreuve: 'lettres_sh',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2024,
  coefficient: 2,
  durationMinutes: 120,
  durationLabel: '2 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Histoire-Géographie · Session 2024',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète d’Histoire-Géographie (20 pts) : Histoire (Seconde Guerre mondiale et contribution de l’Afrique) et Géographie (Population du Sénégal avec graphique SVG).',
  exercises: [
    {
      id: 'bfem-hg-24-hist',
      partLabel: 'Sujet 1 · Histoire (Dissertation)',
      title: 'La Seconde Guerre mondiale (1939–1945) : participation de l’Afrique et conséquences',
      points: 10,
      intro: 'Après avoir rappelé la contribution humaine et économique de l’Afrique (et du Sénégal) dans la Seconde Guerre mondiale, analysez les principales conséquences politiques du conflit pour le continent africain.',
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Contribution humaine et économique', definition: 'Mobilisation des tirailleurs sénégalais, effort de guerre (produits agricoles, matières premières, ports).' },
            { terme: 'Conséquences politiques', definition: 'Affaiblissement des puissances coloniales, éveil nationaliste, création de l’ONU.' }
          ],
          reformulation: 'Montrer comment l’Afrique a participé à la victoire alliée et comment cette participation a accéléré sa marche vers l’indépendance.'
        },
        problematique: 'Comment l’engagement décisif de l’Afrique et du Sénégal dans la Seconde Guerre mondiale a-t-il bouleversé les rapports coloniaux après 1945 ?',
        introduction:
          'Déclenchée en septembre 1939 en Europe, la Seconde Guerre mondiale devient rapidement un conflit planétaire impliquant les empires coloniaux. L’Afrique, et particulièrement le Sénégal, paie un lourd tribut humain et matériel aux côtés des Alliés. Quelle a été la nature de cette contribution et quelles conséquences politiques majeures a-t-elle entraînées pour le continent ? Nous étudierons d’abord l’effort de guerre africain, puis l’essor des mouvements d’émancipation au lendemain de 1945.',
        plan: [
          {
            titre: 'I. La contribution humaine, économique et stratégique de l’Afrique',
            sousParties: [
              {
                titre: 'A. L’engagement des soldats africains (tirailleurs sénégalais)',
                developpement: 'Plus de 200 000 soldats issus d’AOF et d’AEF combattent sur les fronts d’Europe (1940, libération de la France en 1944) et d’Afrique du Nord.',
                exemple: 'Le drame de Thiaroye (1er décembre 1944) près de Dakar, où des tirailleurs réclamant leurs primes de démobilisation sont réprimés.'
              },
              {
                titre: 'B. L’effort économique et le rôle stratégique',
                developpement: 'L’Afrique fournit arachide, coton, caoutchouc, minerais et bases navales (port de Dakar, Brazzaville capitale de la France libre).',
                exemple: 'Les réquisitions agricoles et les impôts de guerre supportés par les paysans sénégalais.'
              }
            ],
            transition: 'En combattant pour la liberté des métropoles, les Africains prennent conscience de leur droit à leur propre liberté.'
          },
          {
            titre: 'II. Les conséquences politiques majeures pour l’Afrique',
            sousParties: [
              {
                titre: 'A. L’affaiblissement des métropoles et la chute du mythe colonial',
                developpement: 'La défaite française de 1940 montre que les puissances coloniales ne sont pas invincibles. L’ONU (1945) proclame le droit des peuples à disposer d’eux-mêmes.',
                exemple: 'Conférence de Brazzaville (1944) et Constitution de 1946 créant l’Union française.'
              },
              {
                titre: 'B. La naissance des partis politiques et syndicats africains',
                developpement: 'Les anciens combattants et les intellectuels créent des organisations politiques qui conduiront aux indépendances de 1960.',
                exemple: 'Création du RDA (1946) et du BDS de Senghor et Mamadou Dia (1948).'
              }
            ]
          }
        ],
        conclusion:
          'La Seconde Guerre mondiale constitue un tournant décisif dans l’histoire africaine : en contribuant à la défaite du nazisme, les peuples africains ont ouvert la voie irréversible de la décolonisation.',
        baremeCorrecteur: [
          'Introduction & problématique : 2 pts',
          'Effort de guerre humain/économique + Thiaroye 1944 : 3,5 pts',
          'Conséquences politiques (ONU, Brazzaville, partis politiques) : 3 pts',
          'Conclusion & langue : 1,5 pt'
        ]
      }
    },
    {
      id: 'bfem-hg-24-geo',
      partLabel: 'Sujet 2 · Géographie (Étude de graphique et de données)',
      title: 'La population du Sénégal : croissance rapide, jeunesse et déséquilibres spatiaux',
      points: 10,
      documents: [
        {
          label: 'Document 1',
          title: 'Évolution de la population du Sénégal (1976–2023)',
          figureSvg: POP_SENEGAL_2024_SVG,
          figureCaption: 'Croissance de la population sénégalaise de 5,1 millions (1976) à 18,1 millions d’habitants (2023).'
        }
      ],
      questions: [
        { text: 'Décrire l’évolution de la population du Sénégal entre 1976 et 2023 et calculer par quel facteur elle a été multipliée.', bareme: '3 pts' },
        { text: 'Expliquer deux causes principales de cette forte croissance démographique.', bareme: '3 pts' },
        { text: 'Présenter les inégalités de répartition spatiale (Ouest/Dakar vs Est/Sud-Est) et deux défis posés par la jeunesse de la population.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. La population du Sénégal connaît une croissance très rapide : elle passe de $5,1$ millions (1976) à $18,1$ millions (2023), soit multipliée par $\\frac{18,1}{5,1} \\approx 3,55$ en moins de 50 ans.',
        '2. Causes : maintien d’une natalité élevée (indice de fécondité encore fort) conjugué à une baisse sensible de la mortalité grâce aux progrès sanitaires et à la vaccination.',
        '3. Répartition inégale : forte concentration à l’Ouest (la région de Dakar regroupe plus de 20 % de la population sur 0,3 % du territoire, ainsi que Thiès, Diourbel/Touba et le Bassin arachidier), face à des densités très faibles à l’Est (Tambacounda, Kédougou, Ferlo). Défis de la jeunesse (> 50 % ont moins de 20 ans) : scolarisation/formation professionnelle et création d’emplois décents.'
      ]
    }
  ]
};

export const BFEM_HG_2023 = {
  id: 'bfem-hg-2023-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'histoire-geo',
  subjectSlug: 'histoire-geo',
  subjectLabel: 'Histoire-Géographie',
  typeEpreuve: 'lettres_sh',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2023,
  coefficient: 2,
  durationMinutes: 120,
  durationLabel: '2 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Histoire-Géographie · Session 2023',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète d’Histoire-Géographie (20 pts) : Histoire (L’impérialisme européen et la Conférence de Berlin) et Géographie (La pêche et le tourisme au Sénégal).',
  exercises: [
    {
      id: 'bfem-hg-23-hist',
      partLabel: 'Sujet 1 · Histoire (Dissertation)',
      title: 'L’impérialisme européen en Afrique et la Conférence de Berlin (1884–1885)',
      points: 10,
      intro: 'Expliquez les causes de l’expansion coloniale européenne en Afrique à la fin du XIXe siècle, puis présentez les décisions et conséquences de la Conférence de Berlin (1884–1885).',
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Impérialisme', definition: 'Politique d’expansion par laquelle une puissance cherche à dominer d’autres territoires économiquement et politiquement.' },
            { terme: 'Conférence de Berlin', definition: 'Sommet diplomatique (novembre 1884 – février 1885) convoqué par Bismarck pour fixer les règles du partage de l’Afrique.' }
          ],
          reformulation: 'Pourquoi l’Europe a-t-elle conquis l’Afrique et comment la Conférence de Berlin a-t-elle organisé son partage ?'
        },
        problematique: 'Comment les ambitions économiques et politiques européennes ont-elles conduit, à travers la Conférence de Berlin, au partage artificiel du continent africain ?',
        introduction:
          'Dans le dernier tiers du XIXe siècle, les puissances européennes industrialisées se lancent dans une véritable « course au clocher » pour conquérir l’Afrique. Pour éviter une guerre entre rivaux européens, le chancelier allemand Bismarck réunit la Conférence de Berlin de novembre 1884 à février 1885. Quelles étaient les motivations profondes de cet impérialisme et quelles furent les conséquences de Berlin pour l’Afrique ? Nous analyserons d’abord les causes de la conquête, puis les résolutions et effets du partage.',
        plan: [
          {
            titre: 'I. Les causes de l’impérialisme européen en Afrique',
            sousParties: [
              {
                titre: 'A. Des causes économiques majeures',
                developpement: 'La Révolution industrielle crée un besoin urgent en matières premières (arachide, caoutchouc, coton, minerais) et en nouveaux débouchés commerciaux.',
                exemple: 'L’intérêt des maisons de commerce bordelaises et marseillaises pour l’arachide du Sénégal.'
              },
              {
                titre: 'B. Des causes politiques, démographiques et idéologiques',
                developpement: 'Rivalité de prestige entre puissances (France, Royaume-Uni, Allemagne), exutoire au surpeuplement européen et prétexte de « mission civilisatrice ».',
                exemple: 'Les discours de Jules Ferry en France pour justifier la colonisation.'
              }
            ],
            transition: 'Ces rivalités croissantes conduisent les puissances européennes à définir des règles communes à Berlin.'
          },
          {
            titre: 'II. Les décisions et conséquences de la Conférence de Berlin (1884–1885)',
            sousParties: [
              {
                titre: 'A. Les grandes décisions (sans aucun représentant africain)',
                developpement: 'Principe d’occupation effective (toute puissance occupant une côte doit pénétrer l’arrière-pays et notifier les autres), liberté de navigation sur le Niger et le Congo, reconnaissance de l’État indépendant du Congo à Léopold II.',
                exemple: 'Accélération immédiate des conquêtes militaires françaises vers le fleuve Niger.'
              },
              {
                titre: 'B. Des conséquences durables : la balkanisation de l’Afrique',
                developpement: 'Tracé de frontières artificielles divisant des peuples et des royaumes anciens (ex. Wolofs, Peuls, Mandingues séparés entre colonies françaises et britanniques).',
                exemple: 'L’enclavement de la Gambie britannique à l’intérieur du Sénégal français.'
              }
            ]
          }
        ],
        conclusion:
          'La Conférence de Berlin a précipité la conquête militaire de l’Afrique et dessiné des frontières artificielles dont les effets géopolitiques persistent encore aujourd’hui.',
        baremeCorrecteur: [
          'Introduction & problématique : 2 pts',
          'Causes économiques, politiques et idéologiques : 3,5 pts',
          'Décisions de Berlin (occupation effective, liberté fleuves) & balkanisation : 3 pts',
          'Conclusion & langue : 1,5 pt'
        ]
      }
    },
    {
      id: 'bfem-hg-23-geo',
      partLabel: 'Sujet 2 · Géographie (Étude de données)',
      title: 'La pêche et le tourisme au Sénégal : piliers économiques et défis',
      points: 10,
      documents: [
        {
          label: 'Document',
          title: 'Atouts et fragilités de la pêche et du tourisme sénégalais',
          dataTable: {
            headers: ['Secteur', 'Atouts majeurs', 'Zones clés', 'Contraintes actuelles'],
            rows: [
              ['Pêche maritime', '700 km de côtes + upwelling froid riche en poissons', 'Saint-Louis, Kayar, Mbour, Joal, Dakar', 'Surpêche, raréfaction de la ressource, pêche INN'],
              ['Tourisme', 'Plages, climat ensoleillé, patrimoine (Gorée, Saint-Louis, Niokolo-Koba)', 'Petite Côte (Saly), Dakar, Cap Skirring, Sine-Saloum', 'Saisonnalité, érosion côtière, concurrence régionale']
            ]
          }
        }
      ],
      questions: [
        { text: 'Expliquer l’importance économique et sociale de la pêche au Sénégal (emploi, alimentation, exportations).', bareme: '3,5 pts' },
        { text: 'Montrer la diversité des atouts touristiques du Sénégal (balnéaire, culturel, écotourisme).', bareme: '3 pts' },
        { text: 'Proposer deux solutions pour une pêche durable et deux solutions pour relancer un tourisme respectueux de l’environnement.', bareme: '3,5 pts' }
      ],
      solutionSteps: [
        '1. La pêche emploie plus de 600 000 personnes (pêche artisanale en pirogue et pêche industrielle), fournit plus de 70 % des protéines animales de la population et constitue l’un des premiers postes d’exportation en devises.',
        '2. Diversité touristique : tourisme balnéaire (Petite Côte, Cap Skirring), tourisme culturel et mémoriel (Île de Gorée, Saint-Louis classés UNESCO), écotourisme (Parcs du Djoudj, Niokolo-Koba, Delta du Saloum).',
        '3. Pêche durable : instauration de repos biologiques, lutte contre la pêche illicite et protection des aires marines. Tourisme durable : diversification hors-saison (écotourisme, tourisme religieux et d’affaires) et lutte contre l’érosion côtière.'
      ]
    }
  ]
};

export const BFEM_HG_2022 = {
  id: 'bfem-hg-2022-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'histoire-geo',
  subjectSlug: 'histoire-geo',
  subjectLabel: 'Histoire-Géographie',
  typeEpreuve: 'lettres_sh',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2022,
  coefficient: 2,
  durationMinutes: 120,
  durationLabel: '2 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Histoire-Géographie · Session 2022',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète d’Histoire-Géographie (20 pts) : Histoire (Les résistances africaines à la colonisation au Sénégal) et Géographie (Industrie et ressources minières/énergétiques du Sénégal).',
  exercises: [
    {
      id: 'bfem-hg-22-hist',
      partLabel: 'Sujet 1 · Histoire (Dissertation)',
      title: 'Les formes de résistance à la conquête coloniale au Sénégal',
      points: 10,
      intro: 'Face à la pénétration coloniale française au XIXe et au début du XXe siècle, les peuples du Sénégal ont opposé diverses formes de résistance. Analysez ces résistances (armées et pacifiques/culturelles) puis expliquez les raisons de leur échec militaire.',
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Résistance armée', definition: 'Lutte militaire menée par les souverains et chefs de guerre contre l’armée coloniale.' },
            { terme: 'Résistance pacifique / culturelle', definition: 'Refus de l’assimilation par la foi, l’éducation et la désobéissance civile.' }
          ],
          reformulation: 'Montrer la diversité des résistances sénégalaises et expliquer pourquoi les armées africaines furent finalement vaincues militairement.'
        },
        problematique: 'Comment les résistances armées et culturelles au Sénégal ont-elles incarné le refus de la domination coloniale malgré l’inégalité des forces ?',
        introduction:
          'Contrairement à l’idée d’une conquête facile, la pénétration coloniale française au Sénégal s’est heurtée pendant près d’un siècle à une opposition farouche. Des champs de bataille aux foyers religieux et villageois, des figures emblématiques ont défendu la souveraineté et la dignité des peuples. Quelles formes ont pris ces résistances et pourquoi n’ont-elles pas pu empêcher l’établissement du système colonial ? Nous présenterons d’abord les résistances armées puis culturelles, avant d’analyser les causes de la défaite militaire.',
        plan: [
          {
            titre: 'I. La diversité des résistances au Sénégal',
            sousParties: [
              {
                titre: 'A. Les résistances armées des souverains et chefs de guerre',
                developpement: 'Lat Dior Ngoné Latyr Diop (Damel du Cayor) s’oppose au chemin de fer Dakar–Saint-Louis et tombe à Dékheulé (1886). El Hadji Omar Tall affronte Faidherbe (siège de Médine, 1857), tandis que Mabba Diakhou Bâ, Alboury Ndiaye et Fodé Kaba Doumbouya poursuivent le combat.',
                exemple: 'La bataille de Dékheulé (26 octobre 1886) et la résistance d’Alboury Ndiaye dans le Djolof.'
              },
              {
                titre: 'B. Les résistances pacifiques, religieuses et culturelles',
                developpement: 'Cheikh Ahmadou Bamba (fondateur du mouridisme, exilé au Gabon en 1895) et El Hadji Malick Sy préservent l’identité spirituelle et le travail autonome. En Casamance, Aline Sitoé Diatta appelle au refus de l’impôt et des réquisitions (déportée à Tombouctou en 1943).',
                exemple: 'L’action pacifique de Cheikh Ahmadou Bamba et la résistance populaire d’Aline Sitoé Diatta.'
              }
            ],
            transition: 'Malgré ce courage remarquable, la supériorité matérielle et les divisions internes permettent à la France de s’imposer.'
          },
          {
            titre: 'II. Les causes de l’échec militaire des résistances',
            sousParties: [
              {
                titre: 'A. Supériorité technologique et désunion politique',
                developpement: 'L’armée coloniale dispose de fusils à répétition, de canons et de canonnières sur les fleuves, alors que les royaumes africains souffrent de rivalités internes exploitées par la politique coloniale (« diviser pour régner »).',
                exemple: 'Utilisation du télégraphe et du chemin de fer pour déplacer rapidement les troupes coloniales.'
              }
            ]
          }
        ],
        conclusion:
          'Si les résistances armées ont été vaincues par la force des armes, elles ont légué aux générations suivantes — avec les résistances spirituelles — un héritage de fierté qui nourrira la lutte pour l’indépendance en 1960.',
        baremeCorrecteur: [
          'Introduction & problématique : 2 pts',
          'Exemples précis de résistants armés et pacifiques : 4 pts',
          'Causes de l’échec militaire : 2,5 pts',
          'Conclusion & langue : 1,5 pt'
        ]
      }
    },
    {
      id: 'bfem-hg-22-geo',
      partLabel: 'Sujet 2 · Géographie (Dissertation)',
      title: 'L’industrie et les ressources minières et énergétiques du Sénégal : atouts et contraintes',
      points: 10,
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Industrie', definition: 'Transformation des matières premières (agro-industrie, chimie, cimenterie, textile).' },
            { terme: 'Ressources minières et énergétiques', definition: 'Phosphates, or, zircon, calcaire, fer de la Falémé, solaire/éolien, pétrole et gaz.' }
          ],
          reformulation: 'Présenter le potentiel industriel et minier du Sénégal ainsi que les obstacles à surmonter.'
        },
        problematique: 'Comment le Sénégal peut-il transformer ses richesses minières et énergétiques en véritable levier d’industrialisation durable ?',
        introduction:
          'Longtemps dominée par l’agriculture et les services, l’économie sénégalaise dispose d’un potentiel minier et énergétique important ainsi que d’un tissu industriel concentré autour de Dakar et Thiès. Quels sont les atouts majeurs de ce secteur et quelles contraintes freinent encore son essor ?',
        plan: [
          {
            titre: 'I. Des atouts industriels, miniers et énergétiques importants',
            sousParties: [
              {
                titre: 'A. Ressources minières et nouvelles énergies',
                developpement: 'Phosphates de Taïba (ICS), or de Kédougou (Sabodala), zircon de Diogo, calcaire (cimenteries SOCOCIM, Dangote), parc éolien de Taïba Ndiaye, centrales solaires et gisements pétro-gaziers (Sangomar, GTA).',
                exemple: 'Les Industries Chimiques du Sénégal (ICS) et les cimenteries de Rufisque/Pout.'
              }
            ],
            transition: 'Malgré ces richesses, le secteur industriel reste confronté à plusieurs contraintes structurelles.'
          },
          {
            titre: 'II. Des contraintes à lever pour une industrialisation équilibrée',
            sousParties: [
              {
                titre: 'A. Concentration géographique et coût de l’énergie',
                developpement: 'Plus de 80 % des industries sont concentrées dans l’axe Dakar–Thiès, créant un déséquilibre régional ; le coût élevé de l’électricité et la concurrence des produits importés freinent les PME locales.',
                exemple: 'La création des zones économiques spéciales (Diamniadio, Sandiara) pour déconcentrer l’industrie.'
              }
            ]
          }
        ],
        conclusion:
          'La valorisation locale des matières premières, la baisse du coût de l’énergie et la formation technique des jeunes sont les clés de l’émergence industrielle du Sénégal.',
        baremeCorrecteur: [
          'Introduction & problématique : 2 pts',
          'Exemples précis (phosphates, or, zircon, cimenteries, énergies) : 4 pts',
          'Contraintes & solutions (déconcentration, transformation locale) : 2,5 pts',
          'Conclusion & langue : 1,5 pt'
        ]
      }
    }
  ]
};
