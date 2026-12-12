/**
 * Annales complètes BFEM 3ème — Histoire-Géographie (Sessions 2021, 2020 · Sénégal)
 * Format : lettres_sh | Durée : 2 h 00 | Coef : 2 | Histoire (10 pts) + Géographie (10 pts)
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

export const BFEM_HG_2021 = {
  id: 'bfem-hg-2021-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'histoire-geo',
  subjectSlug: 'histoire-geo',
  subjectLabel: 'Histoire-Géographie',
  typeEpreuve: 'lettres_sh',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2021,
  coefficient: 2,
  durationMinutes: 120,
  durationLabel: '2 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Histoire-Géographie · Session 2021',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète d’Histoire-Géographie (20 pts) : Histoire (Première Guerre mondiale et tirailleurs sénégalais) et Géographie (Transports et échanges commerciaux au Sénégal).',
  exercises: [
    {
      id: 'bfem-hg-21-hist',
      partLabel: 'Sujet 1 · Histoire (Dissertation)',
      title: 'La Première Guerre mondiale (1914–1918) : causes, participation de l’Afrique et bilan',
      points: 10,
      intro: 'Après avoir expliqué les causes de la Première Guerre mondiale, analysez la participation de l’Afrique (notamment du Sénégal) ainsi que le bilan humain et politique du conflit.',
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Causes profondes et immédiates', definition: 'Rivalités impérialistes/nationalismes, systèmes d’alliances (Triple-Entente vs Triple-Alliance) et attentat de Sarajevo (28 juin 1914).' },
            { terme: 'Tirailleurs sénégalais', definition: 'Troupes coloniales recrutées en AOF (rôle de Blaise Diagne en 1918).' }
          ],
          reformulation: 'Expliquer l’origine du conflit de 1914–1918, l’engagement africain et les conséquences majeures en Europe et en Afrique.'
        },
        problematique: 'Comment un conflit né des rivalités européennes a-t-il mobilisé les colonies africaines et redessiné la carte du monde en 1919 ?',
        introduction:
          'De 1914 à 1918, la Première Guerre mondiale plonge l’humanité dans une guerre totale d’une violence inédite. Déclenchée en Europe, elle entraîne immédiatement les empires coloniaux, dont le Sénégal. Quelles furent les causes de ce conflit, quelle place y tint l’Afrique et quel bilan peut-on en dresser ?',
        plan: [
          {
            titre: 'I. Les causes du conflit et la mobilisation de l’Afrique',
            sousParties: [
              {
                titre: 'A. Rivalités européennes et étincelle de Sarajevo',
                developpement: 'Course aux armements, rivalités coloniales et système d’alliances (Triple-Entente : France, Royaume-Uni, Russie ; Triple-Alliance : Allemagne, Autriche-Hongrie, Italie). L’assassinat de l’archiduc François-Ferdinand le 28 juin 1914 déclenche l’engrenage des déclarations de guerre.',
                exemple: 'Entrée en guerre en août 1914.'
              },
              {
                titre: 'B. L’engagement des tirailleurs sénégalais',
                developpement: 'Plus de 180 000 tirailleurs sont recrutés en AOF (avec l’appui du député Blaise Diagne en échange de la citoyenneté pour les habitants des Quatre Communes : Saint-Louis, Dakar, Gorée, Rufisque).',
                exemple: 'Combats de la Somme, Verdun et du Chemin des Dames (1917).'
              }
            ],
            transition: 'À l’armistice du 11 novembre 1918, le bilan est catastrophique et transforme l’équilibre mondial.'
          },
          {
            titre: 'II. Un bilan humain, économique et politique considérable',
            sousParties: [
              {
                titre: 'A. Pertes humaines et déclin relatif de l’Europe',
                developpement: 'Près de 10 millions de morts (dont environ 30 000 tirailleurs africains), économies européennes ruinées au profit des États-Unis.',
                exemple: 'Traité de Versailles (28 juin 1919) et création de la Société des Nations (SDN).'
              },
              {
                titre: 'B. Conséquences en Afrique',
                developpement: 'Les colonies allemandes (Togo, Cameroun, Tanganyika) sont placées sous mandat de la SDN et partagées entre la France et le Royaume-Uni.',
                exemple: 'Prise de conscience politique des anciens combattants africains.'
              }
            ]
          }
        ],
        conclusion:
          'La Première Guerre mondiale marque la fin de l’hégémonie absolue de l’Europe et amorce l’éveil politique des peuples colonisés.',
        baremeCorrecteur: [
          'Introduction & problématique : 2 pts',
          'Causes (alliances, Sarajevo) & rôle de Blaise Diagne / Quatre Communes : 4 pts',
          'Bilan (Versailles, SDN, mandats en Afrique) : 2,5 pts',
          'Conclusion & langue : 1,5 pt'
        ]
      }
    },
    {
      id: 'bfem-hg-21-geo',
      partLabel: 'Sujet 2 · Géographie (Étude de données)',
      title: 'Transports et échanges commerciaux au Sénégal',
      points: 10,
      documents: [
        {
          label: 'Document',
          title: 'Principales infrastructures de transport du Sénégal',
          dataTable: {
            headers: ['Mode de transport', 'Infrastructures clés', 'Rôle économique'],
            rows: [
              ['Routier', 'Autoroutes Dakar–Diamniadio–AIBD–Thiès–Touba, RN1, RN2', 'Plus de 90 % du trafic intérieur de voyageurs et marchandises'],
              ['Maritime', 'Port Autonome de Dakar (PAD), port de Ndayane, port de Ziguinchor', 'Porte d’entrée du commerce extérieur et du transit vers le Mali'],
              ['Ferroviaire & Urbain', 'TER Dakar–Diamniadio, BRT de Dakar, projet Dakar–Bamako', 'Désengorgement urbain et fret régional'],
              ['Aérien', 'Aéroport International Blaise Diagne (AIBD)', 'Hub ouest-africain pour le tourisme et les affaires']
            ]
          }
        }
      ],
      questions: [
        { text: 'Expliquer pourquoi le Port Autonome de Dakar et l’AIBD font du Sénégal un carrefour stratégique en Afrique de l’Ouest.', bareme: '3,5 pts' },
        { text: 'Indiquer deux problèmes majeurs liés aux transports au Sénégal (enclavement de certaines zones, embouteillages) et les solutions engagées.', bareme: '3,5 pts' },
        { text: 'Rappeler la structure du commerce extérieur sénégalais (principaux produits exportés et importés).', bareme: '3 pts' }
      ],
      solutionSteps: [
        '1. Par sa position géographique avancée sur l’Atlantique, le Sénégal relie l’Europe, les Amériques et l’Afrique de l’Ouest ; le PAD assure une grande part du transit maritime du Mali enclavé, et l’AIBD connecte Dakar aux grandes capitales mondiales.',
        '2. Problèmes : congestion urbaine à Dakar et enclavement historique de la Casamance ou du Sénégal oriental. Solutions : mise en service du TER et du BRT à Dakar, autoroutes vers Touba/Mbour, pont de la Sénégambie (Farafenni) et liaison maritime Dakar–Ziguinchor.',
        '3. Exportations : produits halieutiques (poisson), or, phosphates/acide phosphorique, arachide, ciment, produits horticoles. Importations : hydrocarbures, riz/denrées alimentaires, machines et biens d’équipement (balance commerciale traditionnellement déficitaire).'
      ]
    }
  ]
};

export const BFEM_HG_2020 = {
  id: 'bfem-hg-2020-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'histoire-geo',
  subjectSlug: 'histoire-geo',
  subjectLabel: 'Histoire-Géographie',
  typeEpreuve: 'lettres_sh',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2020,
  coefficient: 2,
  durationMinutes: 120,
  durationLabel: '2 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Histoire-Géographie · Session 2020',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète d’Histoire-Géographie (20 pts) : Histoire (Révolution industrielle du XIXe siècle) et Géographie (Intégration régionale UEMOA / CEDEAO).',
  exercises: [
    {
      id: 'bfem-hg-20-hist',
      partLabel: 'Sujet 1 · Histoire (Dissertation)',
      title: 'La Révolution industrielle au XIXe siècle : mutations économiques et sociales',
      points: 10,
      intro: 'Après avoir présenté les grandes innovations techniques de la Révolution industrielle, montrez comment elle a transformé l’économie et la société européenne du XIXe siècle.',
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Révolution industrielle', definition: 'Passage d’une économie artisanale et agricole à une production mécanisée en usine.' },
            { terme: 'Mutations sociales', definition: 'Urbanisation, essor de la bourgeoisie capitaliste et naissance du prolétariat ouvrier.' }
          ],
          reformulation: 'Relier les inventions techniques (vapeur, électricité, chemins de fer) aux bouleversements économiques et sociaux.'
        },
        problematique: 'Comment les progrès scientifiques et techniques du XIXe siècle ont-ils profondément transformé les modes de production et la structure sociale ?',
        introduction:
          'Amorcée en Grande-Bretagne à la fin du XVIIIe siècle puis diffusée en Europe, aux États-Unis et au Japon au XIXe siècle, la Révolution industrielle bouleverse radicalement le monde. Quelles innovations l’ont rendue possible et quelles mutations économiques et sociales a-t-elle provoquées ?',
        plan: [
          {
            titre: 'I. Les grandes innovations techniques et les mutations économiques',
            sousParties: [
              {
                titre: 'A. De la vapeur à l’électricité et au pétrole',
                developpement: 'Machine à vapeur (James Watt), essor du charbon et de la sidérurgie (1re révolution), puis électricité, moteur à explosion et chimie (2e révolution).',
                exemple: 'Développement du chemin de fer et des bateaux à vapeur qui raccourcissent les distances.'
              },
              {
                titre: 'B. Essor du capitalisme industriel et financier',
                developpement: 'Concentration des entreprises, création des grandes banques et des sociétés anonymes par actions.',
                exemple: 'Bourses de Londres et Paris finançant les chemins de fer.'
              }
            ],
            transition: 'Ces bouleversements économiques transforment aussi profondément la vie quotidienne et la société.'
          },
          {
            titre: 'II. Les transformations sociales : urbanisation et question ouvrière',
            sousParties: [
              {
                titre: 'A. Exode rural et deux nouvelles classes sociales',
                developpement: 'La bourgeoisie capitaliste détient usines et capitaux, tandis que le prolétariat ouvrier subit de longues journées de travail et de bas salaires.',
                exemple: 'Naissance des syndicats, du droit de grève et des courants socialistes (Karl Marx).'
              }
            ]
          }
        ],
        conclusion:
          'La Révolution industrielle a engendré une croissance sans précédent tout en ouvrant la question sociale et l’expansion impérialiste vers l’Afrique.',
        baremeCorrecteur: [
          'Introduction & problématique : 2 pts',
          'Innovations (vapeur, électricité, transports) & capitalisme : 4 pts',
          'Mutations sociales (bourgeoisie, prolétariat, syndicalisme) : 2,5 pts',
          'Conclusion & langue : 1,5 pt'
        ]
      }
    },
    {
      id: 'bfem-hg-20-geo',
      partLabel: 'Sujet 2 · Géographie (Étude de données)',
      title: 'L’intégration régionale en Afrique de l’Ouest : UEMOA et CEDEAO',
      points: 10,
      documents: [
        {
          label: 'Document',
          title: 'Comparaison UEMOA et CEDEAO',
          dataTable: {
            headers: ['Organisation', 'Année de création', 'Siège', 'Objectifs clés'],
            rows: [
              ['UEMOA', '1994 (Dakar)', 'Ouagadougou', 'Union économique et monétaire (Franc CFA), tarif extérieur commun, convergence économique'],
              ['CEDEAO', '1975 (Lagos)', 'Abuja', 'Libre circulation des personnes et des biens, marché commun ouest-africain, paix et sécurité']
            ]
          }
        }
      ],
      questions: [
        { text: 'Citer les objectifs principaux de l’UEMOA et de la CEDEAO et préciser le rôle du Sénégal dans ces organisations.', bareme: '4 pts' },
        { text: 'Expliquer trois avantages concrets de l’intégration régionale pour les populations ouest-africaines.', bareme: '3 pts' },
        { text: 'Identifier deux difficultés qui freinent encore cette intégration.', bareme: '3 pts' }
      ],
      solutionSteps: [
        '1. L’UEMOA (8 États partageant le franc CFA) vise l’harmonisation monétaire et économique ; la CEDEAO vise un vaste marché commun et la stabilité régionale. Le Sénégal, membre fondateur, abrite la BCEAO à Dakar et joue un rôle diplomatique et commercial majeur.',
        '2. Avantages : libre circulation sans visa (passeport CEDEAO), élargissement du marché pour les entreprises, coopération énergétique (OMVS, OMVG) et solidarité monétaire.',
        '3. Difficultés : insuffisance des infrastructures transfrontalières, tracasseries routières aux frontières, faiblesse de la complémentarité industrielle et instabilités politiques/sécuritaires dans la sous-région.'
      ]
    }
  ]
};
