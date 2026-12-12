/**
 * Annales complètes BAC Terminale L1 & L2 — Histoire-Géographie (Sessions 2022, 2021, 2020 · Sénégal)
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
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: `Annales du BAC L1/L2 — Histoire-Géographie · Session ${year}`,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description,
  exercises
});

export const BAC_L_HG_2022_2020 = [
  makeLHG(
    2022,
    'Épreuve complète BAC L1/L2 Histoire-Géographie 2022 (4h · Coef 4/6) : Histoire (La Chine de Mao à Deng Xiaoping, La décolonisation au Maghreb : l’Algérie, Commentaire sur le discours de Nelson Mandela 1994) et Géographie (Espace Asie-Pacifique, Agriculture et sécurité alimentaire en Afrique, Statistiques commerce mondial).',
    [
      {
        id: 'bac-l-hg22-h1',
        partLabel: 'HISTOIRE · Sujet 1 : Dissertation (au choix)',
        title: 'La Chine de 1949 à la fin des années 1990 : du maoïsme au « socialisme de marché »',
        points: 10,
        statement:
          'Sujet : Montrez comment la République populaire de Chine est passée du modèle révolutionnaire maoïste (1949–1976) aux réformes d’ouverture économique lancées par Deng Xiaoping à partir de 1978, tout en maintenant le monopole politique du Parti communiste.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              '1er octobre 1949 : proclamation de la République populaire de Chine par Mao Zedong.',
              'Période maoïste (1949–1976) : collectivisation, Grand Bond en avant (1958), Révolution culturelle (1966–1976).',
              'Tournant de 1978 (Deng Xiaoping) : Quatre Modernisations, ZES, ouverture sans démocratisation (Tiananmen, 1989).'
            ],
            reformulation: 'Comparer les deux grandes phases de l’histoire chinoise contemporaine (Mao vs Deng) en soulignant la rupture économique et la continuité politique.'
          },
          problematique:
            'Comment la Chine a-t-elle réussi à rompre avec l’échec économique du maoïsme pour engager un décollage spectaculaire à partir de 1978 sans remettre en cause le régime de parti unique ?',
          introduction:
            'Le 1er octobre 1949, Mao Zedong proclame à Pékin la naissance de la République populaire de Chine, mettant fin à des décennies de guerres civiles et d’humiliations étrangères. Pendant près de trente ans, il impose une voie communiste radicale qui bouleverse la société mais laisse le pays exsangue. À sa mort en 1976, Deng Xiaoping engage un tournant pragmatique décisif qui transforme la Chine en grande puissance économique. Comment s’opère ce passage du maoïsme au « socialisme de marché » et quelles en sont les limites politiques ?',
          plan: [
            {
              titre: 'I. La Chine de Mao Zedong : révolution sociale et impasses économiques (1949–1976)',
              sousParties: [
                {
                  titre: 'A. Unification du pays et construction du régime communiste (1949–1957)',
                  developpement: 'Le Parti communiste chinois (PCC) unifie le pays, mène une réforme agraire, améliore l’alphabétisation et émancipe juridiquement les femmes (loi sur le mariage de 1950). Sur le plan économique, le 1er plan quinquennal (1953–1957) s’inspire du modèle soviétique.',
                  exemple: 'Rapprochement initial avec l’URSS puis rupture sino-soviétique au début des années 1960.'
                },
                {
                  titre: 'B. Les bouleversements du Grand Bond en avant et de la Révolution culturelle',
                  developpement: 'En 1958, le Grand Bond en avant (communes populaires) provoque une catastrophe agricole et une famine meurtrière. De 1966 à 1976, la Révolution culturelle mobilise les Gardes rouges pour purger le parti, paralysant l’enseignement et l’économie.',
                  exemple: 'Entrée de la Chine populaire à l’ONU (1971) et visite de Nixon (1972) qui préparent toutefois son retour diplomatique.'
                }
              ],
              transition: 'À la mort de Mao en 1976, la nécessité de sortir le pays de la pauvreté impose un changement radical de cap économique.'
            },
            {
              titre: 'II. Les réformes de Deng Xiaoping : ouverture économique et verrouillage politique (1978–1997)',
              sousParties: [
                {
                  titre: 'A. Les « Quatre Modernisations » et le décollage économique',
                  developpement: 'Dès 1978, Deng Xiaoping décollectivise les campagnes, autorise l’entreprise privée et crée sur le littoral des Zones Économiques Spéciales (Shenzhen, Zhuhai) ouvertes aux capitaux et technologies étrangers.',
                  exemple: 'Forte croissance annuelle du PIB et réduction spectaculaire de l’extrême pauvreté dès les années 1980–1990.'
                },
                {
                  titre: 'B. Le maintien strict du monopole politique du PCC',
                  developpement: 'Deng refuse toute libéralisation politique (« cinquième modernisation »). Lorsque des étudiants et ouvriers réclament la démocratie sur la place Tiananmen au printemps 1989, le régime réprime le mouvement par la force.',
                  exemple: 'Répression de Tiananmen (4 juin 1989), suivie d’une accélération de l’ouverture économique et de la rétrocession de Hong Kong (1997).'
                }
              ]
            }
          ],
          conclusion:
            'Entre 1949 et la fin des années 1990, la Chine a connu une double mutation : l’unification nationale sous Mao puis l’essor économique spectaculaire sous Deng Xiaoping. Ce modèle hybride de capitalisme d’État encadré par un parti unique explique l’affirmation de la Chine comme grande puissance du XXIe siècle.',
          baremeCorrecteur: [
            'Introduction et repères (1949, 1958, 1966, 1976, 1978, 1989) : 2,5 pts',
            'Bilan nuancé de la période maoïste : 3 pts',
            'Analyse des réformes de Deng et continuité autoritaire : 3 pts',
            'Conclusion et rédaction : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg22-h2',
        partLabel: 'HISTOIRE · Sujet 2 : Dissertation (au choix)',
        title: 'La guerre d’Algérie et l’accession à l’indépendance (1954–1962)',
        points: 10,
        statement:
          'Sujet : Expliquez les causes et les grandes étapes de la guerre d’Algérie (1954–1962), puis montrez ses conséquences majeures pour l’Algérie, la France et le reste de l’Afrique.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Colonie de peuplement : statut de départements français, ~1 million d’Européens (« Pieds-Noirs »), inégalités politiques et foncières.',
              '1er novembre 1954 : « Toussaint rouge » lancée par le FLN.',
              '18 mars 1962 : accords d’Évian ; 5 juillet 1962 : indépendance officielle.'
            ],
            reformulation: 'Retracer pourquoi la décolonisation algérienne a pris la forme d’une guerre longue et analyser ses répercussions des deux côtés de la Méditerranée.'
          },
          problematique:
            'Pourquoi l’émancipation de l’Algérie a-t-elle débouché sur l’une des guerres de décolonisation les plus longues et meurtrières du XXe siècle, et comment a-t-elle transformé la France et l’Afrique ?',
          introduction:
            'À la différence des protectorats tunisien et marocain devenus indépendants en 1956, l’Algérie constituait depuis 1830 une colonie de peuplement intégrée administrativement à la France. Le blocage des réformes politiques et les inégalités subies par la majorité musulmane déclenchent le 1er novembre 1954 une insurrection armée menée par le Front de Libération Nationale (FLN). Quelles ont été les causes et les étapes de ce conflit, et quelles conséquences profondes a-t-il entraînées ?',
          plan: [
            {
              titre: 'I. Causes et engrenage d’une guerre de libération totale (1954–1958)',
              sousParties: [
                {
                  titre: 'A. Les racines du conflit et le déclenchement du 1er novembre 1954',
                  developpement: 'La majorité algérienne subit la spoliation des meilleures terres, la pauvreté et l’inégalité civique (échec des promesses de réforme, répression sanglante de Sétif et Guelma en mai 1945). Convaincus que la voie légale est bloquée, les jeunes militants du FLN déclenchent la lutte armée.',
                  exemple: 'Création du FLN et de l’Armée de Libération Nationale (ALN) ; internationalisation du combat dès Bandung (1955).'
                },
                {
                  titre: 'B. L’escalade militaire et la crise de la IVe République',
                  developpement: 'Paris refuse de parler de guerre (« maintien de l’ordre »), envoie le contingent (plus de 400 000 soldats) et recourt à des méthodes brutales (bataille d’Alger en 1957, usage de la torture). L’impasse politique provoque le soulèvement d’Alger du 13 mai 1958 et le retour au pouvoir du général de Gaulle.',
                  exemple: 'Naissance de la Ve République en 1958 et fondation du GPRA (Gouvernement provisoire de la République algérienne).'
                }
              ],
              transition: 'Conscient que la victoire militaire ne résout pas le problème politique, de Gaulle s’engage progressivement vers l’autodétermination.'
            },
            {
              titre: 'II. Vers les accords d’Évian (1962) et les conséquences durables',
              sousParties: [
                {
                  titre: 'A. De l’autodétermination (1959) aux accords d’Évian (mars 1962)',
                  developpement: 'En septembre 1959, de Gaulle reconnaît le droit des Algériens à l’autodétermination. Malgré l’opposition violente des partisans de l’Algérie française (putsch des généraux en avril 1961, attentats de l’OAS), les négociations aboutissent aux accords d’Évian (18 mars 1962) et à l’indépendance proclamée le 5 juillet 1962.',
                  exemple: 'Exode massif de près d’un million de Pieds-Noirs vers la métropole au printemps 1962.'
                },
                {
                  titre: 'B. Un bilan humain lourd et un impact majeur sur l’Afrique',
                  developpement: 'La guerre fait des centaines de milliers de victimes et laisse une mémoire douloureuse. Sur le plan géopolitique, elle accélère la décolonisation pacifique de l’Afrique noire française en 1960 (Paris voulant éviter d’autres conflits) et fait de l’Algérie indépendante un phare du mouvement des Non-Alignés.',
                  exemple: 'Alger accueille en 1973 le sommet des Non-Alignés qui lance la revendication du NOEI.'
                }
              ]
            }
          ],
          conclusion:
            'La guerre d’Algérie a mis fin au mythe de l’empire colonial français, bouleversé les institutions de la France et consacré l’émergence d’un État algérien souverain devenu acteur majeur du Tiers-Monde.',
          baremeCorrecteur: [
            'Introduction et spécificité de la colonie de peuplement : 2 pts',
            'Causes et étapes 1954–1958 (Sétif 45, FLN, bataille d’Alger, 13 mai 58) : 3,5 pts',
            'Autodétermination, Évian 1962 et conséquences : 3 pts',
            'Rédaction et conclusion : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg22-h3',
        partLabel: 'HISTOIRE · Sujet 3 : Commentaire de texte historique (au choix)',
        title: 'La fin de l’apartheid en Afrique du Sud (discours de Nelson Mandela, mai 1994)',
        points: 10,
        quoteBox: {
          title: 'Extrait du discours d’investiture de Nelson Mandela (Pretoria, 10 mai 1994)',
          paragraphs: [
            '« Le temps est venu de panser les blessures. Le moment est venu de combler les fossés qui nous séparent. Le temps de construire est arrivé. Nous avons enfin achevé notre émancipation politique. Nous nous engageons à libérer tout notre peuple de la pauvreté, de la privation, de la souffrance et des discriminations.',
            'Jamais, jamais et jamais plus cette terre magnifique ne connaîtra l’oppression de l’homme par l’homme. Que règne la liberté ! »'
          ],
          source: 'Nelson Mandela, discours d’investiture à Pretoria, 10 mai 1994 (extraits).'
        },
        questions: [
          { text: 'Présenter l’auteur, la date et le contexte historique qui a permis cet événement majeur en Afrique du Sud.', bareme: '3 pts' },
          { text: 'Dégager les grands objectifs politiques, moraux et sociaux fixés par Nelson Mandela dans ce discours.', bareme: '4 pts' },
          { text: 'Montrer l’importance symbolique de la fin de l’apartheid pour l’ensemble du continent africain.', bareme: '3 pts' }
        ],
        solutionSteps: [
          '1. Auteur et contexte (3 pts) : Nelson Mandela, leader historique de l’ANC emprisonné pendant 27 ans (notamment à Robben Island), prononce ce discours le 10 mai 1994 lors de son investiture comme premier président noir d’Afrique du Sud, après les premières élections multiraciales au suffrage universel (avril 1994). Ce tournant résulte de décennies de lutte interne (Soweto 1976), des sanctions internationales, de la fin de la Guerre froide et des négociations engagées avec Frederik de Klerk dès 1990.',
          '2. Objectifs du discours (4 pts) : (a) Réconciliation nationale (« panser les blessures », « combler les fossés ») pour éviter une guerre civile entre communautés ; (b) Refus définitif du racisme institutionnel et de l’oppression ; (c) Passage de l’émancipation politique à la justice sociale (lutte contre la pauvreté et les inégalités héritées de l’apartheid).',
          '3. Portée continentale (3 pts) : La chute de l’apartheid achève la libération politique du continent africain engagée dans les années 1950–1960. Elle permet la réintégration pleine de l’Afrique du Sud dans l’OUA puis l’Union africaine et offre au monde un modèle de transition pacifique (« Nation arc-en-ciel », Commission Vérité et Réconciliation).'
        ],
        finalResult: 'Achèvement de la décolonisation politique de l’Afrique en 1994 : réconciliation nationale, démocratie multiraciale et défi de la justice sociale.'
      },
      {
        id: 'bac-l-hg22-g1',
        partLabel: 'GÉOGRAPHIE · Sujet 1 : Dissertation (au choix)',
        title: 'L’espace Asie-Pacifique : un nouveau centre de gravité de l’économie mondiale',
        points: 10,
        statement:
          'Sujet : Montrez comment l’espace Asie-Pacifique (Japon, Chine, NPI et pays de l’ASEAN) s’est imposé comme un moteur majeur de l’économie mondiale, tout en soulignant les contrastes de développement et les tensions qui le traversent.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Asie-Pacifique : Japon, Chine, 4 Dragons (Corée du Sud, Taïwan, Singapour, Hong Kong), Bébés Tigres (ASEAN).',
              'Moteur économique : modèle de « vol d’oies sauvages », ports géants, technologies, forte croissance.',
              'Limites : écarts de richesse, vieillissement/pression démographique, tensions géopolitiques.'
            ],
            reformulation: 'Expliquer l’essor économique spectaculaire de l’Asie orientale et pacifique puis ses disparités internes et tensions.'
          },
          problematique:
            'Comment l’espace Asie-Pacifique est-il devenu le premier pôle productif et maritime de la planète, et quels déséquilibres internes nuancent son dynamisme ?',
          introduction:
            'Depuis la seconde moitié du XXe siècle, le centre de gravité de l’économie mondiale s’est déplacé de l’Atlantique Nord vers le Pacifique. Autour du Japon, des quatre « Dragons », de la Chine et des économies dynamiques de l’ASEAN, l’Asie-Pacifique concentre aujourd’hui la majeure partie de la production industrielle mondiale et les plus grands ports de la planète. Quels sont les facteurs de ce dynamisme et quels contrastes ou tensions fragilisent cet espace ?',
          plan: [
            {
              titre: 'I. L’Asie-Pacifique, atelier et moteur de la mondialisation',
              sousParties: [
                {
                  titre: 'A. Une diffusion en cascade du développement industriel',
                  developpement: 'Après le miracle économique japonais, les Nouveaux Pays Industrialisés (Corée du Sud, Taïwan, Singapour, Hong Kong) puis la Chine et les pays de l’ASEAN (Vietnam, Indonésie, Thaïlande) ont adopté une stratégie d’industrialisation tournée vers l’exportation, montée en gamme vers l’électronique et le numérique.',
                  exemple: 'Firmes de rang mondial : Samsung (Corée du Sud), TSMC (Taïwan), Toyota (Japon), Huawei et BYD (Chine).'
                },
                {
                  titre: 'B. Des façades maritimes et une intégration régionale puissantes',
                  developpement: 'La région regroupe la majorité des dix premiers ports à conteneurs du monde (Shanghai, Singapour, Ningbo, Busan) et s’appuie sur des accords commerciaux majeurs (ASEAN, RCEP).',
                  exemple: 'Le détroit de Malacca et la mer de Chine méridionale, artères vitales du commerce mondial.'
                }
              ],
              transition: 'Ce succès global ne doit cependant pas masquer de profonds écarts de richesse et des rivalités stratégiques.'
            },
            {
              titre: 'II. Contrastes socio-spatiaux et tensions géopolitiques',
              sousParties: [
                {
                  titre: 'A. Des niveaux de développement très inégaux',
                  developpement: 'L’espace associe des pays très riches et vieillissants (Japon, Singapour, Corée du Sud) à des pays encore en développement (Cambodge, Laos, Myanmar) et connaît de vives inégalités entre métropoles littorales et campagnes intérieures.',
                  exemple: 'Contraste marqué entre le niveau de vie de Singapour et celui des zones rurales d’Asie du Sud-Est.'
                },
                {
                  titre: 'B. Vulnérabilités environnementales et rivalités géopolitiques',
                  developpement: 'L’industrialisation rapide aggrave la pollution et les risques climatiques (typhons, montée des eaux). Sur le plan politique, les tensions persistent autour de Taïwan, de la péninsule coréenne et des îlots de mer de Chine.',
                  exemple: 'Rivalité stratégique sino-américaine dans l’espace Indo-Pacifique.'
                }
              ]
            }
          ],
          conclusion:
            'L’Asie-Pacifique s’impose au XXIe siècle comme un pilier incontournable de la croissance mondiale. Sa stabilité future dépendra de la gestion pacifique de ses tensions territoriales et de la réduction de ses fractures sociales et écologiques.',
          baremeCorrecteur: [
            'Introduction et problématique : 2 pts',
            'Modèle de développement, FTN et façades maritimes : 3,5 pts',
            'Contrastes de richesse, environnement et tensions géopolitiques : 3 pts',
            'Conclusion et vocabulaire : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg22-g2',
        partLabel: 'GÉOGRAPHIE · Sujet 2 : Dissertation (au choix)',
        title: 'Agriculture et sécurité alimentaire en Afrique subsaharienne',
        points: 10,
        statement:
          'Sujet : Analysez les obstacles qui freinent encore la modernisation de l’agriculture en Afrique subsaharienne, puis présentez les leviers permettant d’atteindre la souveraineté alimentaire.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Agriculture subsaharienne : vivrière (mil, sorgho, riz, manioc) et commerciale (arachide, cacao, coton).',
              'Sécurité / souveraineté alimentaire : produire localement assez pour nourrir une population en forte croissance.',
              'Leviers : maîtrise de l’eau, mécanisation, transformation locale (agropoles), désenclavement.'
            ],
            reformulation: 'Identifier les blocages structurels du secteur agricole africain puis les solutions concrètes pour assurer l’autosuffisance.'
          },
          problematique:
            'Comment l’Afrique subsaharienne, malgré un immense potentiel en terres arables et en main-d’œuvre, peine-t-elle encore à assurer sa souveraineté alimentaire, et par quels moyens peut-elle relever ce défi ?',
          introduction:
            'Disposant de près de 60 % des terres arables non cultivées de la planète et d’une population jeune, l’Afrique subsaharienne possède un potentiel agricole considérable. Pourtant, de nombreux pays du continent restent fortement dépendants des importations de céréales (riz, blé) et exposés aux chocs climatiques et inflationnistes. Quels obstacles freinent la productivité agricole africaine et quels leviers permettent de bâtir une véritable souveraineté alimentaire ?',
          plan: [
            {
              titre: 'I. Les obstacles naturels, techniques et économiques de l’agriculture africaine',
              sousParties: [
                {
                  titre: 'A. Aléas climatiques et faible maîtrise de l’eau',
                  developpement: 'L’agriculture demeure très majoritairement pluviale (< 10 % des terres irriguées), ce qui la rend vulnérable aux sécheresses sahéliennes, à l’irrégularité des pluies et à la dégradation des sols.',
                  exemple: 'Vulnérabilité du bassin arachidier sénégalais face aux déficits pluviométriques.'
                },
                {
                  titre: 'B. Contraintes techniques, foncières et commerciales',
                  developpement: 'La faiblesse de la mécanisation, le coût élevé des engrais et semences certifiées, l’accès limité au crédit rural, l’enclavement des zones de production et la concurrence des importations subventionnées pénalisent les paysans locaux.',
                  exemple: 'Pertes post-récolte importantes faute d’entrepôts frigorifiques et de pistes rurales.'
                }
              ],
              transition: 'Face à la croissance démographique, la transformation structurelle du secteur agricole est devenue une priorité stratégique.'
            },
            {
              titre: 'II. Les leviers de la souveraineté alimentaire',
              sousParties: [
                {
                  titre: 'A. Modernisation agricole, irrigation et agroécologie',
                  developpement: 'Développer l’irrigation le long des grands bassins fluviaux (fleuves Sénégal, Niger), diffuser des semences adaptées au changement climatique, encourager la mécanisation coopérative et les pratiques agroécologiques durables.',
                  exemple: 'Aménagements hydro-agricoles de la SAED dans la vallée du fleuve Sénégal pour la riziculture.'
                },
                {
                  titre: 'B. Transformation locale, agropoles et intégration régionale',
                  developpement: 'Créer des chaînes de valeur locales (transformation des céréales locales, fruits, lait) à travers des agropoles, améliorer les pistes rurales et favoriser le commerce alimentaire intra-africain.',
                  exemple: 'Développement des agropoles au Sénégal (Sud, Centre, Nord) et valorisation des céréales locales (mil, fonio, riz local).'
                }
              ]
            }
          ],
          conclusion:
            'Atteindre la souveraineté alimentaire en Afrique subsaharienne n’est pas un problème de manque de terres, mais de modernisation, d’investissement hydraulique et de valorisation des filières locales au profit des agriculteurs.',
          baremeCorrecteur: [
            'Introduction et problématique : 2 pts',
            'Obstacles climatiques, techniques et économiques : 3,5 pts',
            'Solutions concrètes illustrées (vallée du fleuve Sénégal, agropoles) : 3 pts',
            'Conclusion et clarté : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg22-g3',
        partLabel: 'GÉOGRAPHIE · Sujet 3 : Commentaire de documents statistiques (au choix)',
        title: 'La place inégale des grands ensembles dans le commerce mondial',
        points: 10,
        documents: [
          {
            label: 'Document 1',
            title: 'Part des grandes régions dans les exportations mondiales de marchandises (ordres de grandeur)',
            dataTable: {
              headers: ['Région du monde', 'Part dans la population mondiale (%)', 'Part dans les exportations mondiales (%)', 'Profil principal des exportations'],
              rows: [
                ['Asie (dont Chine, Japon, ASEAN)', '~59 %', '~36 %', 'Produits manufacturés, électronique, équipements'],
                ['Europe (dont UE)', '~9 %', '~35 %', 'Machines, chimie-pharmacie, agroalimentaire, luxe'],
                ['Amérique du Nord', '~6 %', '~14 %', 'Haute technologie, énergie, agroalimentaire'],
                ['Afrique', '~18 %', '~3 %', 'Hydrocarbures, minerais, produits agricoles bruts']
              ]
            },
            source: 'Synthèse pédagogique BAC Sénégal (d’après OMC).'
          }
        ],
        questions: [
          { text: 'Décrire la répartition des exportations mondiales de marchandises en la comparant au poids démographique de chaque région.', bareme: '3,5 pts' },
          { text: 'Expliquer pourquoi l’Afrique ne représente qu’environ 3 % du commerce mondial alors qu’elle rassemble 18 % de l’humanité.', bareme: '3,5 pts' },
          { text: 'Indiquer deux stratégies majeures permettant à l’Afrique d’accroître sa part et sa valeur ajoutée dans les échanges mondiaux.', bareme: '3 pts' }
        ],
        solutionSteps: [
          '1. Analyse comparative (3,5 pts) : Trois grands pôles (Asie 36 %, Europe 35 %, Amérique du Nord 14 %) concentrent environ 85 % des exportations mondiales de marchandises. L’Europe (9 % de la population, 35 % des exportations) et l’Amérique du Nord (6 % / 14 %) sont nettement surreprésentées, tandis que l’Asie s’est imposée comme premier pôle exportateur grâce à son industrialisation. À l’inverse, l’Afrique (18 % de la population) reste très marginalisée (~3 %).',
          '2. Causes de la marginalisation africaine (3,5 pts) : Spécialisation dans les produits bruts à faible valeur ajoutée (pétrole, minerais, cacao, coton) soumis à la volatilité des cours mondiaux ; faible industrialisation locale ; déficit d’infrastructures logistiques et énergétiques ; faiblesse des échanges intra-africains.',
          '3. Stratégies d’amélioration (3 pts) : (a) Transformer localement les matières premières (industrialisation minière et agro-industrielle) pour capter la valeur ajoutée ; (b) Mettre en œuvre effectivement la Zone de Libre-Échange Continentale Africaine (ZLECAf) en développant les corridors de transport et les financements industriels.'
        ],
        finalResult: 'Domination de la Triade élargie (85 % des exportations), marginalisation africaine (~3 %) liée à l’exportation de produits bruts, et levier de l’industrialisation + ZLECAf.'
      }
    ]
  ),

  makeLHG(
    2021,
    'Épreuve complète BAC L1/L2 Histoire-Géographie 2021 (4h · Coef 4/6) : Histoire (Les causes et conséquences de la Seconde Guerre mondiale, L’évolution politique du Sénégal de 1960 à 2000, Commentaire sur le Plan Marshall 1947) et Géographie (ALENA/ACEUM et dynamiques nord-américaines, L’intégration régionale en Afrique de l’Ouest, Statistiques énergie/ressources).',
    [
      {
        id: 'bac-l-hg21-h1',
        partLabel: 'HISTOIRE · Sujet 1 : Dissertation (au choix)',
        title: 'Les conséquences de la Seconde Guerre mondiale (1945) : un monde bouleversé',
        points: 10,
        statement:
          'Sujet : Montrez en quoi la Seconde Guerre mondiale a profondément bouleversé les équilibres humains, géopolitiques et moraux du monde en 1945, ouvrant la voie à la bipolarisation et à la décolonisation.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Bilan humain et moral : 50 à 60 millions de morts, Shoah, bombe atomique (Hiroshima et Nagasaki).',
              'Bouleversement géopolitique : déclin de l’Europe, émergence des deux superpuissances (États-Unis et URSS).',
              'Nouvel ordre : ONU (1945), procès de Nuremberg, essor des mouvements anticoloniaux.'
            ],
            reformulation: 'Analyser les ruptures majeures produites par 1945 sur le plan humain, géopolitique et colonial.'
          },
          problematique:
            'Dans quelle mesure l’année 1945 constitue-t-elle une rupture historique totale qui redéfinit durablement la carte politique, économique et morale du monde ?',
          introduction:
            'Par son ampleur planétaire, son caractère total et la mobilisation de technologies de destruction inédites, la Seconde Guerre mondiale (1939–1945) fut le conflit le plus meurtrier de l’histoire humaine. En mai puis en septembre 1945, la victoire des Alliés laisse un monde traumatisé et méconnaissable. Comment ce conflit a-t-il transformé les rapports de force internationaux et enclenché les grandes mutations de la seconde moitié du XXe siècle ?',
          plan: [
            {
              titre: 'I. Un traumatisme humain, matériel et moral sans précédent',
              sousParties: [
                {
                  titre: 'A. Un bilan humain et matériel catastrophique',
                  developpement: 'Entre 50 et 60 millions de personnes périssent, en majorité des civils (URSS, Chine, Pologne, Allemagne). L’Europe et l’Asie orientale sont en ruines : villes détruites, infrastructures anéanties, économies exsangues.',
                  exemple: 'L’URSS perd à elle seule plus de 26 millions d’habitants ; des centaines de milliers de soldats africains ont combattu sur les fronts européens et africains.'
                },
                {
                  titre: 'B. Un choc moral et la naissance d’une justice internationale',
                  developpement: 'La découverte des camps d’extermination nazis (génocide de 6 millions de Juifs) et l’emploi de l’arme atomique à Hiroshima et Nagasaki (août 1945) créent un traumatisme universel. Les procès de Nuremberg et de Tokyo définissent la notion de « crime contre l’humanité ».',
                  exemple: 'Création de l’ONU à San Francisco (juin 1945) pour garantir la paix collective.'
                }
              ],
              transition: 'Ce cataclysme entraîne un basculement radical des centres de pouvoir mondiaux.'
            },
            {
              titre: 'II. Un nouvel ordre géopolitique : déclin européen, superpuissances et décolonisation',
              sousParties: [
                {
                  titre: 'A. Le déclin de l’Europe et l’avènement des deux Grands',
                  developpement: 'L’Europe, ruinée et bientôt divisée (conférences de Yalta et Potsdam), perd sa domination séculaire. Les États-Unis (première puissance économique et nucléaire, accords de Bretton Woods de 1944) et l’URSS (prestige de l’Armée rouge, contrôle de l’Europe centrale) dominent désormais le monde.',
                  exemple: 'Mise en place rapide des rivalités qui débouchent sur la Guerre froide dès 1947.'
                },
                {
                  titre: 'B. L’accélération décisive de la décolonisation',
                  developpement: 'Affaiblies matériellement et moralement, les métropoles coloniales (France, Royaume-Uni, Pays-Bas) font face à l’éveil nationaliste en Asie et en Afrique, encouragé par la Charte de l’ONU et par l’anticolonialisme affiché des deux superpuissances.',
                  exemple: 'Indépendance de l’Inde dès 1947 et montée des revendications en Afrique noire (Brazzaville 1944, RDA 1946).'
                }
              ]
            }
          ],
          conclusion:
            'L’année 1945 ouvre véritablement le monde contemporain : sur les ruines de l’hégémonie européenne naissent l’ordre onusien, la bipolarisation américano-soviétique et le grand mouvement d’émancipation des peuples colonisés.',
          baremeCorrecteur: [
            'Introduction et problématique : 2 pts',
            'Bilan humain, matériel, moral (Shoah, Hiroshima, Nuremberg, ONU) : 3,5 pts',
            'Déclin européen, superpuissances et décolonisation : 3 pts',
            'Conclusion et clarté : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg21-h2',
        partLabel: 'HISTOIRE · Sujet 2 : Dissertation (au choix)',
        title: 'Les grandes étapes de la vie politique du Sénégal indépendant (1960–2000)',
        points: 10,
        statement:
          'Sujet : Retracez les grandes étapes de l’évolution politique et démocratique du Sénégal de son indépendance en 1960 à l’alternance historique de mars 2000.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              '1960–1962 : régime parlementaire bicéphale (Senghor / Mamadou Dia), crise de décembre 1962.',
              '1963–1980 : régime présidentiel, parti dominant puis ouverture au multipartisme limité (1976).',
              '1981–2000 : Abdou Diouf, multipartisme intégral (1981), alternance démocratique de mars 2000 (Abdoulaye Wade).'
            ],
            reformulation: 'Montrer comment le Sénégal a construit progressivement un modèle démocratique stable en Afrique de l’Ouest entre 1960 et 2000.'
          },
          problematique:
            'Comment le Sénégal est-il passé, entre 1960 et 2000, d’un pouvoir fortement centralisé autour d’un parti dominant à une démocratie pluraliste consacrée par une alternance pacifique ?',
          introduction:
            'Indépendant en 1960 après l’éclatement de la Fédération du Mali, le Sénégal s’est distingué en Afrique de l’Ouest par sa stabilité institutionnelle et l’absence de coup d’État militaire. Son parcours politique entre 1960 et 2000 n’en a pas moins connu des crises majeures et d’importantes réformes qui ont progressivement élargi l’espace démocratique. Quelles ont été les étapes clés de cette construction politique jusqu’à l’alternance de mars 2000 ?',
          plan: [
            {
              titre: 'I. L’ère Senghor : consolidation de l’État et ouverture progressive (1960–1980)',
              sousParties: [
                {
                  titre: 'A. De la crise de décembre 1962 au régime présidentiel fort',
                  developpement: 'La Constitution de 1960 instaure un exécutif bicéphale entre Léopold Sédar Senghor (président de la République) et Mamadou Dia (président du Conseil). Leurs divergences sur les choix économiques et politiques culminent dans la crise de décembre 1962. La Constitution de 1963 supprime le poste de président du Conseil et renforce l’exécutif autour de l’UPS (futur Parti socialiste).',
                  exemple: 'Concentration du pouvoir suivie de la contestation étudiante et syndicale de mai 1968.'
                },
                {
                  titre: 'B. L’amorce du pluralisme et le départ volontaire de Senghor (1974–1980)',
                  developpement: 'Dès 1974, le Parti Démocratique Sénégalais (PDS) d’Abdoulaye Wade est reconnu. La réforme constitutionnelle de 1976 instaure un multipartisme limité à trois courants (puis quatre en 1978). Fait rare en Afrique, Senghor démissionne volontairement le 31 décembre 1980 au profit de son Premier ministre Abdou Diouf.',
                  exemple: 'Transition constitutionnelle pacifique au 1er janvier 1981.'
                }
              ],
              transition: 'Sous la présidence d’Abdou Diouf, la libéralisation politique s’approfondit malgré des difficultés économiques et sociales.'
            },
            {
              titre: 'II. L’ère Abdou Diouf : multipartisme intégral et marche vers l’alternance (1981–2000)',
              sousParties: [
                {
                  titre: 'A. Le multipartisme intégral (1981) et les réformes électorales',
                  developpement: 'Abdou Diouf supprime la limitation du nombre de partis en 1981, favorisant l’essor d’une presse indépendante et d’une société civile active. Face aux contestations post-électorales (notamment en 1988), un nouveau code électoral consensuel est adopté en 1992 (isoloir obligatoire, carte d’électeur, présence des partis dans les bureaux de vote).',
                  exemple: 'Création de l’Observatoire national des élections (ONEL) en 1997.'
                },
                {
                  titre: 'B. L’alternance démocratique historique du 19 mars 2000',
                  developpement: 'Dans un contexte d’usure du Parti socialiste après quarante ans de pouvoir et de difficultés sociales (ajustements structurels, dévaluation du franc CFA en 1994), la coalition Sopi menée par Abdoulaye Wade l’emporte au second tour. Abdou Diouf reconnaît immédiatement sa défaite, consacrant la maturité démocratique du pays.',
                  exemple: 'Passation de pouvoir pacifique le 1er avril 2000.'
                }
              ]
            }
          ],
          conclusion:
            'De 1960 à 2000, le Sénégal a forgé une culture démocratique singulière fondée sur le dialogue institutionnel, le pluralisme politique et le respect du verdict des urnes, confirmé par les alternances ultérieures de 2012 et 2024.',
          baremeCorrecteur: [
            'Chronologie exacte (1960, 1962–63, 1974–76, 1980–81, 1992, 2000) : 3,5 pts',
            'Rôle des acteurs (Senghor, Mamadou Dia, Abdou Diouf, Abdoulaye Wade) : 3 pts',
            'Analyse de la démocratisation et des réformes électorales : 2 pts',
            'Rédaction et conclusion : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg21-h3',
        partLabel: 'HISTOIRE · Sujet 3 : Commentaire de texte historique (au choix)',
        title: 'Le discours de George Marshall à Harvard (5 juin 1947)',
        points: 10,
        quoteBox: {
          title: 'Extrait du discours du secrétaire d’État américain George Marshall (5 juin 1947)',
          paragraphs: [
            '« La vérité est que les besoins de l’Europe pendant les trois ou quatre prochaines années en produits alimentaires et autres articles essentiels provenant de l’étranger dépassent tellement sa capacité actuelle de paiement qu’elle doit recevoir une aide supplémentaire très importante, sinon elle s’exposera à une dislocation économique, sociale et politique très grave.',
            'Notre politique n’est dirigée contre aucun pays ni aucune doctrine, mais contre la faim, la pauvreté, le désespoir et le chaos. Son but doit être la renaissance d’une économie active dans le monde, afin de permettre l’apparition de conditions politiques et sociales dans lesquelles puissent exister des institutions libres. »'
          ],
          source: 'George C. Marshall, discours à l’université Harvard, 5 juin 1947 (extraits).'
        },
        questions: [
          { text: 'Présenter l’auteur, la date et le contexte de ce discours dans les débuts de la Guerre froide (1947).', bareme: '3 pts' },
          { text: 'Analyser les objectifs officiels (humanitaires et économiques) et les objectifs politiques implicites de l’aide américaine.', bareme: '4 pts' },
          { text: 'Expliquer la réaction de l’URSS et les conséquences de ce plan sur la division de l’Europe.', bareme: '3 pts' }
        ],
        solutionSteps: [
          '1. Contexte (3 pts) : Le 5 juin 1947, trois mois après la doctrine Truman de l’endiguement (mars 1947), le secrétaire d’État américain George Marshall propose une aide financière massive à la reconstruction de l’Europe (13 milliards de dollars entre 1948 et 1951). L’Europe sort ruinée de la guerre et connaît de graves pénuries et grèves.',
          '2. Objectifs officiels et implicites (4 pts) : Officiellement, le plan vise à combattre la faim, relancer la production européenne et éviter la crise sociale. Implicitement, il sert trois buts stratégiques : (a) endiguer la progression des partis communistes en Europe de l’Ouest (France, Italie) en restaurant la prospérité (« institutions libres ») ; (b) offrir des débouchés à l’industrie américaine ; (c) souder le bloc occidental autour des États-Unis.',
          '3. Réaction soviétique et conséquences (3 pts) : Staline dénonce un instrument d’impérialisme américain et interdit aux pays d’Europe de l’Est (Pologne, Tchécoslovaquie) d’accepter l’aide. En réponse, Moscou formule la doctrine Jdanov (septembre 1947), crée le Kominform puis le CAEM (1949). Le Plan Marshall accélère ainsi le relèvement de l’Europe de l’Ouest (OECE, 1948) tout en scellant la coupure de l’Europe en deux blocs.'
        ],
        finalResult: 'Plan Marshall (1947) : outil de reconstruction économique et d’endiguement du communisme, catalyseur de la division de l’Europe.'
      },
      {
        id: 'bac-l-hg21-g1',
        partLabel: 'GÉOGRAPHIE · Sujet 1 : Dissertation (au choix)',
        title: 'L’espace nord-américain (ALENA / ACEUM) : une intégration asymétrique',
        points: 10,
        statement:
          'Sujet : Montrez comment l’accord de libre-échange nord-américain (ALENA puis ACEUM) a renforcé les complémentarités économiques entre les États-Unis, le Canada et le Mexique, tout en analysant les asymétries et tensions qu’il révèle.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'ALENA (1994) remplacé par l’ACEUM (2020) : espace de libre-échange de ~500 millions d’habitants.',
              'Complémentarités : capitaux et technologies (États-Unis), énergie/matières premières (Canada), main-d’œuvre industrielle (Mexique).',
              'Asymétries : domination américaine, question migratoire et mur à la frontière sud.'
            ],
            reformulation: 'Expliquer le fonctionnement complémentaire de l’espace nord-américain et ses déséquilibres internes.'
          },
          problematique:
            'Dans quelle mesure l’intégration économique nord-américaine profite-t-elle aux trois pays membres malgré la forte asymétrie qui favorise les États-Unis ?',
          introduction:
            'Entré en vigueur en 1994 sous le nom d’ALENA puis renégocié en 2020 sous le nom d’ACEUM, l’espace de libre-échange nord-américain associe les États-Unis, le Canada et le Mexique dans l’un des plus puissants marchés régionaux du monde (~500 millions d’habitants). Contrairement à l’Union européenne, cette intégration est strictement économique et réunit deux pays très développés et un pays émergent. Quelles complémentarités crée-t-elle et quelles asymétries persistent en son sein ?',
          plan: [
            {
              titre: 'I. Un espace fortement intégré fondé sur des complémentarités productives',
              sousParties: [
                {
                  titre: 'A. Une division régionale du travail efficace',
                  developpement: 'Les États-Unis apportent leurs capitaux, leur recherche et leur immense marché de consommation ; le Canada fournit des ressources énergétiques, forestières, minières et une industrie intégrée (automobile en Ontario) ; le Mexique offre une main-d’œuvre jeune et compétitive ainsi que du pétrole.',
                  exemple: 'Essor des usines d’assemblage (maquiladoras) dans le nord du Mexique (Tijuana, Ciudad Juárez, Monterrey).'
                },
                {
                  titre: 'B. Des échanges commerciaux et des flux transfrontaliers massifs',
                  developpement: 'La suppression de l’essentiel des droits de douane a multiplié les échanges intra-régionaux : le Canada et le Mexique réalisent plus des trois quarts de leurs exportations vers les États-Unis, via des corridors routiers et ferroviaires très denses.',
                  exemple: 'Couloir industriel Grands Lacs–Saint-Laurent entre les États-Unis et le Canada.'
                }
              ],
              transition: 'Cette interdépendance est cependant marquée par un fort déséquilibre au profit de la puissance américaine.'
            },
            {
              titre: 'II. Une intégration asymétrique génératrice de tensions',
              sousParties: [
                {
                  titre: 'A. L’hégémonie américaine et la dépendance des voisins',
                  developpement: 'Les États-Unis pèsent pour plus de 80 % du PIB de l’ensemble. La renégociation de l’ALENA en ACEUM (2020) sous pression américaine a imposé des règles d’origine plus strictes dans l’automobile pour relocaliser une partie de la production aux États-Unis.',
                  exemple: 'Vulnérabilité des économies canadienne et mexicaine aux décisions commerciales de Washington.'
                },
                {
                  titre: 'B. Une frontière sud fermée aux hommes et des inégalités persistantes',
                  developpement: 'Si les marchandises circulent librement, la frontière américano-mexicaine reste fortement militarisée pour freiner l’immigration irrégulière. Par ailleurs, la concurrence de l’agro-industrie américaine a fragilisé une partie de la petite paysannerie mexicaine.',
                  exemple: 'Contraste saisissant entre San Diego (Californie) et Tijuana (Mexique).'
                }
              ]
            }
          ],
          conclusion:
            'L’espace nord-américain offre un exemple d’intégration commerciale puissante fondée sur la complémentarité. Toutefois, son caractère purement économique et l’écrasante domination américaine entretiennent des déséquilibres sociaux et migratoires durables.',
          baremeCorrecteur: [
            'Introduction et distinction ALENA 1994 / ACEUM 2020 : 2 pts',
            'Complémentarités et maquiladoras : 3,5 pts',
            'Asymétries économiques et question frontalière : 3 pts',
            'Conclusion et vocabulaire : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg21-g2',
        partLabel: 'GÉOGRAPHIE · Sujet 2 : Dissertation (au choix)',
        title: 'L’intégration régionale en Afrique de l’Ouest (CEDEAO et UEMOA) : bilan et perspectives',
        points: 10,
        statement:
          'Sujet : Après avoir présenté les objectifs et les principaux acquis de l’UEMOA et de la CEDEAO, analysez les obstacles politiques, économiques et infrastructurels qui freinent encore l’intégration ouest-africaine.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'CEDEAO (créée en 1975) : espace anglophone, francophone et lusophone de ~430 M d’habitants.',
              'UEMOA (créée en 1994) : 8 États partageant le franc CFA et un tarif extérieur commun.',
              'Acquis vs obstacles : libre circulation, passeport CEDEAO, mais faible commerce intra-régional et crises politiques.'
            ],
            reformulation: 'Dresser le bilan équilibré de l’intégration ouest-africaine (acquis et blocages) et dégager ses perspectives.'
          },
          problematique:
            'Dans quelle mesure la CEDEAO et l’UEMOA ont-elles fait progresser l’unité économique de l’Afrique de l’Ouest, et quels défis majeurs doivent-elles surmonter pour réaliser un véritable marché commun ?',
          introduction:
            'Face à la balkanisation héritée des indépendances de 1960 et à l’exiguïté des marchés nationaux, les États d’Afrique de l’Ouest ont très tôt misé sur l’intégration régionale avec la création de la CEDEAO en 1975 puis de l’UEMOA en 1994. Près d’un demi-siècle plus tard, le bilan est contrasté : si des avancées réelles facilitent les mobilités, les échanges commerciaux internes restent modestes et les tensions politiques fragilisent l’édifice. Quels sont les acquis de cette intégration et quels obstacles freinent encore son plein essor ?',
          plan: [
            {
              titre: 'I. Des acquis institutionnels et humains indéniables',
              sousParties: [
                {
                  titre: 'A. Libre circulation des personnes et harmonisation économique',
                  developpement: 'La CEDEAO a instauré la libre circulation sans visa et un passeport commun, faisant de l’Afrique de l’Ouest l’espace le plus avancé du continent en matière de mobilité. L’UEMOA dispose d’une banque centrale commune (BCEAO), d’une bourse régionale (BRVM à Abidjan) et d’un Tarif Extérieur Commun (TEC) étendu à la CEDEAO.',
                  exemple: 'Mobilités commerciales, universitaires et professionnelles intenses entre le Sénégal, la Côte d’Ivoire, le Mali et le Ghana.'
                },
                {
                  titre: 'B. Des projets d’infrastructures et de sécurité collective',
                  developpement: 'Les deux organisations coordonnent des corridors routiers (Dakar–Bamako, Abidjan–Lagos), le système d’échanges d’énergie électrique ouest-africain (EEEOA) et des mécanismes de médiation régionale.',
                  exemple: 'Interconnexions électriques de l’OMVS (barrages de Manantali et Félou) bénéficiant au Sénégal, au Mali et à la Mauritanie.'
                }
              ],
              transition: 'Malgré ces avancées, l’intégration ouest-africaine se heurte à des blocages structurels et politiques sérieux.'
            },
            {
              titre: 'II. Des obstacles économiques, matériels et politiques persistants',
              sousParties: [
                {
                  titre: 'A. Faiblesse des complémentarités et insuffisance des infrastructures',
                  developpement: 'Le commerce intra-régional stagne autour de 10 à 12 % en raison d’économies concurrentes (exportation de matières premières brutes), de l’insuffisance des voies ferrées inter-États, des tracasseries routières et de la coexistence de plusieurs monnaies (report répété de la monnaie unique Eco).',
                  exemple: 'Temps d’attente encore longs aux postes frontaliers malgré les textes communautaires.'
                },
                {
                  titre: 'B. Instabilité politique, défis sécuritaires et recompositions',
                  developpement: 'L’insécurité au Sahel, la résurgence des coups d’État militaires et les tensions diplomatiques (retrait annoncé de certains États sahéliens) fragilisent la cohésion politique de la CEDEAO et ralentissent les projets communs.',
                  exemple: 'Nécessité de concilier dialogue politique, sécurité collective et intégration économique dans le cadre élargi de la ZLECAf.'
                }
              ]
            }
          ],
          conclusion:
            'La CEDEAO et l’UEMOA ont posé les jalons essentiels d’un espace ouest-africain solidaire. Pour franchir un nouveau cap, les États doivent prioriser les infrastructures transfrontalières, l’industrialisation locale et la stabilité politique.',
          baremeCorrecteur: [
            'Introduction et repères (1975 CEDEAO, 1994 UEMOA) : 2 pts',
            'Acquis (libre circulation, TEC, BCEAO, OMVS) : 3,5 pts',
            'Obstacles économiques, monétaires et politiques : 3 pts',
            'Conclusion et clarté : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg21-g3',
        partLabel: 'GÉOGRAPHIE · Sujet 3 : Commentaire de documents statistiques (au choix)',
        title: 'Consommation énergétique et développement inégal dans le monde',
        points: 10,
        documents: [
          {
            label: 'Document 1',
            title: 'Consommation d’électricité par habitant et accès à l’électricité (ordres de grandeur)',
            dataTable: {
              headers: ['Pays / Région', 'Consommation électrique (kWh / hab. / an)', 'Taux d’accès à l’électricité (%)'],
              rows: [
                ['États-Unis', '~12 000 kWh', '100 %'],
                ['Union européenne (moyenne)', '~5 500 kWh', '100 %'],
                ['Chine', '~6 000 kWh', '100 %'],
                ['Sénégal', '~450 kWh', '~70 % (fort contraste urbain/rural)'],
                ['Afrique subsaharienne (moyenne)', '~500 kWh', '~50 %']
              ]
            },
            source: 'Synthèse pédagogique BAC Sénégal (d’après AIE / Banque mondiale).'
          }
        ],
        questions: [
          { text: 'Analyser les écarts de consommation et d’accès à l’électricité révélés par le tableau.', bareme: '3,5 pts' },
          { text: 'Expliquer en quoi le déficit énergétique constitue un frein majeur à l’industrialisation et au développement humain en Afrique subsaharienne.', bareme: '3,5 pts' },
          { text: 'Montrer comment le mix énergétique (solaire, éolien, hydroélectricité, gaz) peut accélérer l’électrification durable du Sénégal.', bareme: '3 pts' }
        ],
        solutionSteps: [
          '1. Analyse des écarts (3,5 pts) : Les inégalités énergétiques sont abyssales : un habitant des États-Unis consomme environ 24 fois plus d’électricité qu’un habitant d’Afrique subsaharienne (~12 000 contre ~500 kWh/an), et la Chine a désormais dépassé la moyenne européenne (~6 000 kWh/an). En Afrique subsaharienne, près de la moitié de la population reste privée d’accès fiable à l’électricité, alors que le Sénégal affiche un taux supérieur à la moyenne régionale (~70 %), mais avec un écart marqué entre villes (Dakar) et zones rurales.',
          '2. Frein au développement (3,5 pts) : Sans électricité abondante et abordable, les industries ne peuvent tourner de façon compétitive, la chaîne du froid (pêche, agriculture, vaccins) est fragilisée, et l’éducation comme le numérique rural progressent plus lentement.',
          '3. Perspectives durables au Sénégal (3 pts) : Le Sénégal mise sur un mix énergétique équilibré combinant énergies renouvelables (centrales solaires de Bokhol, Malicounda, parc éolien de Taïba Ndiaye, hydroélectricité de l’OMVS) et valorisation du gaz naturel (stratégie Gas-to-Power) afin d’atteindre l’accès universel et de réduire le coût du kilowattheure.'
        ],
        finalResult: 'Écarts massifs Nord/Sud d’accès à l’énergie, rôle clé de l’électricité dans l’industrialisation et atout du mix renouvelable + gaz au Sénégal.'
      }
    ]
  ),

  makeLHG(
    2020,
    'Épreuve complète BAC L1/L2 Histoire-Géographie 2020 (4h · Coef 4/6) : Histoire (Les grandes civilisations face à la mondialisation, La question palestinienne 1947–1993, Commentaire sur le discours de Kwame Nkrumah 1957) et Géographie (La mondialisation : acteurs et territoires inégaux, Les atouts et contraintes du développement du Sénégal, Statistiques IDE dans le monde).',
    [
      {
        id: 'bac-l-hg20-h1',
        partLabel: 'HISTOIRE · Sujet 1 : Dissertation (au choix)',
        title: 'La civilisation négro-africaine face aux contacts extérieurs et à la mondialisation',
        points: 10,
        statement:
          'Sujet : Après avoir rappelé les grands traits culturels et sociaux de la civilisation négro-africaine, montrez comment elle s’est transformée au contact des civilisations arabo-islamique et occidentale puis face à la mondialisation contemporaine.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Civilisation négro-africaine : solidarité communautaire, oralité, spiritualité, respect des aînés, arts et rythmes.',
              'Contacts extérieurs : islamisation (à partir du XIe siècle en Afrique de l’Ouest), traite atlantique et colonisation européenne.',
              'Mondialisation : acculturation/uniformisation mais aussi résilience, créativité culturelle et métissage.'
            ],
            reformulation: 'Présenter les fondements identitaires de la civilisation négro-africaine et analyser sa capacité d’adaptation face aux influences extérieures.'
          },
          problematique:
            'Comment la civilisation négro-africaine parvient-elle à préserver son identité profonde tout en intégrant les apports successifs de l’islam, de l’Occident et de la mondialisation ?',
          introduction:
            'Riche d’une histoire millénaire illustrée par les grands empires du Ghana, du Mali et du Songhaï, la civilisation négro-africaine repose sur des valeurs originales de solidarité, de spiritualité et de transmission orale. Au fil des siècles, elle a connu des contacts profonds avec le monde arabo-islamique puis avec l’Occident colonial, avant d’être plongée aujourd’hui dans la mondialisation numérique. Quels sont ses fondements essentiels et comment évolue-t-elle face aux mutations contemporaines ?',
          plan: [
            {
              titre: 'I. Les fondements originaux de la civilisation négro-africaine',
              sousParties: [
                {
                  titre: 'A. Organisation sociale communautaire et valeurs de solidarité',
                  developpement: 'La famille élargie, le lignage, le respect des anciens et l’entraide (teranga au Sénégal, ubuntu en Afrique australe) structurent la vie collective. La terre appartient traditionnellement à la communauté et non au seul individu.',
                  exemple: 'Le cousinage à plaisanterie (kal au Sénégal), mécanisme ancestral de cohésion sociale et de prévention des conflits.'
                },
                {
                  titre: 'B. Oralité, spiritualité et richesse artistique',
                  developpement: 'La transmission du savoir s’appuie sur la parole vivante (griots, contes, proverbes) et sur une spiritualité qui relie les vivants, les ancêtres et la nature. La sculpture, la musique et la danse accompagnent tous les rites sociaux.',
                  exemple: 'La Charte du Mandé (Kouroukan Fouga, XIIIe siècle) transmise par la tradition orale.'
                }
              ],
              transition: 'Loin d’être figée, cette civilisation a noué des échanges durables et parfois douloureux avec d’autres aires culturelles.'
            },
            {
              titre: 'II. Mutations historiques et défis de la mondialisation',
              sousParties: [
                {
                  titre: 'A. L’empreinte de l’islam, du christianisme et de la colonisation',
                  developpement: 'Dès le XIe siècle, l’islam s’enracine en Afrique de l’Ouest et s’y africanise (confréries soufies au Sénégal : Tidjaniyya, Mouridisme, Qadiriyya, Layènes ; centres savants de Tombouctou et Pire). La colonisation occidentale introduit l’école moderne, les langues européennes et l’économie monétaire, provoquant un choc culturel dénoncé par la Négritude.',
                  exemple: 'Synthèse originale défendue par Cheikh Ahmadou Bamba, El Hadji Malick Sy ou Léopold Sédar Senghor (« enracinement et ouverture »).'
                },
                {
                  titre: 'B. Face à la mondialisation : risques d’uniformisation et rayonnement créatif',
                  developpement: 'L’urbanisation rapide et les médias globaux affaiblissent certaines solidarités familiales et menacent des langues locales. Pourtant, la culture négro-africaine rayonne mondialement à travers la littérature, le cinéma, la mode et la musique (mbalax, afrobeats), réinventant son identité à l’ère numérique.',
                  exemple: 'Rayonnement international du cinéma (Ousmane Sembène, Mati Diop) et des musiques africaines contemporaines.'
                }
              ]
            }
          ],
          conclusion:
            'Fidèle à la formule senghorienne d’« enracinement et d’ouverture », la civilisation négro-africaine n’est pas un vestige du passé : elle demeure une culture vivante qui puise dans ses valeurs de solidarité pour dialoguer avec le monde contemporain.',
          baremeCorrecteur: [
            'Introduction et problématique : 2 pts',
            'Fondements sociaux, spirituels et culturels précis : 3,5 pts',
            'Contacts historiques (islam, Occident) et enjeux de la mondialisation : 3 pts',
            'Conclusion et qualité d’expression : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg20-h2',
        partLabel: 'HISTOIRE · Sujet 2 : Dissertation (au choix)',
        title: 'Le Proche-Orient et la question palestinienne (1947–1993)',
        points: 10,
        statement:
          'Sujet : Retracez les grandes étapes du conflit israélo-arabe et de la question palestinienne, du plan de partage de l’ONU (1947) aux accords d’Oslo (1993), en montrant pourquoi une paix durable reste difficile à établir.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              '1947 : plan de partage de la Palestine (résolution 181 de l’ONU) ; 14 mai 1948 : création d’Israël et 1re guerre israélo-arabe (Nakba).',
              'Guerres majeures : Suez (1956), Six-Jours (1967), Kippour (1973), Liban (1982).',
              'Tentatives de paix : Camp David (1978), première Intifada (1987), accords d’Oslo (1993).'
            ],
            reformulation: 'Expliquer les origines, l’escalade militaire et les tentatives diplomatiques du conflit israélo-palestinien entre 1947 et 1993.'
          },
          problematique:
            'Comment la confrontation de deux nationalismes sur une même terre, aggravée par les enjeux de la Guerre froide, a-t-elle fait de la question palestinienne l’un des conflits les plus durables du monde contemporain ?',
          introduction:
            'Au lendemain de la Seconde Guerre mondiale, le Royaume-Uni remet à l’ONU le dossier de la Palestine mandataire, où s’opposent les aspirations nationales du mouvement sioniste et celles du peuple palestinien. Le plan de partage voté en novembre 1947 ouvre un cycle de guerres régionales et d’exil qui marque profondément le Proche-Orient. Quelles ont été les grandes étapes de ce conflit jusqu’aux accords d’Oslo en 1993 et quels obstacles ont empêché son règlement définitif ?',
          plan: [
            {
              titre: 'I. De la création d’Israël aux guerres israélo-arabes (1947–1973)',
              sousParties: [
                {
                  titre: 'A. Le partage de 1947, la guerre de 1948–1949 et la question des réfugiés',
                  developpement: 'La résolution 181 de l’ONU prévoit deux États (juif et arabe) et un statut international pour Jérusalem. La proclamation de l’État d’Israël (14 mai 1948) déclenche la première guerre israélo-arabe : Israël étend son territoire, tandis que plus de 700 000 Palestiniens deviennent réfugiés (la Nakba).',
                  exemple: 'Création de l’Organisation de Libération de la Palestine (OLP) en 1964, dirigée par Yasser Arafat à partir de 1969.'
                },
                {
                  titre: 'B. Les guerres des Six-Jours (1967) et du Kippour (1973)',
                  developpement: 'En juin 1967, Israël conquiert la Cisjordanie, Jérusalem-Est, Gaza, le Sinaï et le Golan ; la résolution 242 de l’ONU demande le retrait des territoires occupés contre la reconnaissance d’Israël. En octobre 1973, l’offensive égypto-syrienne (guerre du Kippour) déclenche le premier choc pétrolier et relance la diplomatie.',
                  exemple: 'Soutien américain à Israël et soutien soviétique aux États arabes durant la Guerre froide.'
                }
              ],
              transition: 'À partir de la fin des années 1970, la voie diplomatique s’ouvre progressivement mais reste très fragile.'
            },
            {
              titre: 'II. Des accords de Camp David aux accords d’Oslo : espoirs et blocages (1978–1993)',
              sousParties: [
                {
                  titre: 'A. Paix séparée égypto-israélienne (1978) et première Intifada (1987)',
                  developpement: 'En 1978–1979, l’Égypte d’Anouar el-Sadate et Israël signent la paix à Camp David (restitution du Sinaï), sans régler le sort des Palestiniens. En décembre 1987 éclate dans les territoires occupés la première Intifada (« guerre des pierres »), qui impose la question palestinienne au cœur de l’actualité mondiale.',
                  exemple: 'Reconnaissance implicite du droit à l’existence d’Israël par l’OLP en 1988.'
                },
                {
                  titre: 'B. Les accords d’Oslo (1993) et les questions non résolues',
                  developpement: 'Après la fin de la Guerre froide et la conférence de Madrid (1991), Yitzhak Rabin et Yasser Arafat signent à Washington les accords d’Oslo (13 septembre 1993) : reconnaissance mutuelle et création d’une Autorité palestinienne autonome. Mais les dossiers les plus sensibles (statut de Jérusalem, colonies, retour des réfugiés, frontières définitives) sont reportés.',
                  exemple: 'L’assassinat de Rabin (1995) et la poursuite de la colonisation fragilisent rapidement le processus.'
                }
              ]
            }
          ],
          conclusion:
            'Entre 1947 et 1993, le conflit israélo-palestinien est passé d’un affrontement régional entre États à une tentative de règlement négocié à Oslo. Le report des questions fondamentales explique que l’aspiration à deux États vivant côte à côte en paix demeure encore aujourd’hui un défi majeur.',
          baremeCorrecteur: [
            'Repères chronologiques exacts (1947, 1948, 1967, 1973, 1978, 1987, 1993) : 3,5 pts',
            'Explication des enjeux (terres, réfugiés, Guerre froide) : 3 pts',
            'Analyse des tentatives de paix et de leurs limites : 2 pts',
            'Structure et rédaction : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg20-h3',
        partLabel: 'HISTOIRE · Sujet 3 : Commentaire de texte historique (au choix)',
        title: 'L’indépendance du Ghana et l’appel panafricain de Kwame Nkrumah (6 mars 1957)',
        points: 10,
        quoteBox: {
          title: 'Extrait du discours d’indépendance de Kwame Nkrumah (Accra, 6 mars 1957)',
          paragraphs: [
            '« Enfin la bataille est terminée ! Et ainsi le Ghana, votre pays bien-aimé, est libre pour toujours. Mais aujourd’hui, alors que nous célébrons notre liberté, nous devons nous rappeler que la tâche la plus difficile commence : nous devons prouver au monde que l’Africain est capable de gérer ses propres affaires.',
            'Notre indépendance n’a aucun sens si elle n’est pas liée à la libération totale du continent africain. »'
          ],
          source: 'Kwame Nkrumah, discours proclamant l’indépendance du Ghana à Accra, 6 mars 1957 (extraits).'
        },
        questions: [
          { text: 'Présenter l’auteur, la date et l’importance historique du 6 mars 1957 en Afrique subsaharienne.', bareme: '3 pts' },
          { text: 'Expliquer les deux grands messages de Nkrumah : le défi de la construction nationale et l’idéal panafricain.', bareme: '4 pts' },
          { text: 'Montrer l’influence exercée par l’indépendance du Ghana sur le reste du continent entre 1957 et 1963.', bareme: '3 pts' }
        ],
        solutionSteps: [
          '1. Auteur et date (3 pts) : Kwame Nkrumah, leader du CPP et artisan de l’émancipation pacifique de la Gold Coast, proclame le 6 mars 1957 l’indépendance du Ghana — premier territoire colonisé d’Afrique noire à accéder à la souveraineté après 1945 (le nom « Ghana » rend hommage au grand empire médiéval ouest-africain).',
          '2. Les deux messages clés (4 pts) : (a) La souveraineté est un début, non une fin : il faut réussir le développement économique, éducatif et institutionnel pour réfuter les préjugés coloniaux (« gérer ses propres affaires ») ; (b) La solidarité continentale est indispensable : aucune indépendance isolée n’est sûre tant que d’autres peuples africains restent colonisés ou soumis à l’apartheid.',
          '3. Influence continentale (3 pts) : L’événement crée une onde de choc dans toute l’Afrique : dès 1958, la Guinée vote « Non » au référendum français et Accra accueille la Conférence des peuples africains (où s’illustrent Patrice Lumumba et Frantz Fanon). En 1960, 17 pays africains deviennent indépendants, et l’idéal panafricain débouche sur la création de l’OUA en mai 1963.'
        ],
        finalResult: 'Le 6 mars 1957 : naissance du Ghana, défi de la souveraineté réussie et souffle décisif du panafricanisme jusqu’à l’OUA (1963).'
      },
      {
        id: 'bac-l-hg20-g1',
        partLabel: 'GÉOGRAPHIE · Sujet 1 : Dissertation (au choix)',
        title: 'La mondialisation : acteurs, flux et inégale intégration des territoires',
        points: 10,
        statement:
          'Sujet : Expliquez qui sont les principaux acteurs et moteurs de la mondialisation contemporaine, puis montrez qu’elle produit une intégration très inégale des territoires à l’échelle de la planète.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Mondialisation : mise en relation généralisée des espaces par les flux de marchandises, capitaux, informations et personnes.',
              'Acteurs : Firmes Transnationales (FTN), États, organisations internationales (OMC, FMI), ONG, diasporas.',
              'Inégale intégration : pôles dominants (Triade élargie), pays émergents (BRICS), marges (PMA).'
            ],
            reformulation: 'Identifier les moteurs et acteurs de la mondialisation puis montrer la hiérarchie territoriale qu’elle dessine.'
          },
          problematique:
            'Comment les acteurs de la mondialisation intensifient-ils l’interdépendance de la planète tout en renforçant la hiérarchie entre territoires intégrés et espaces marginalisés ?',
          introduction:
            'Portée par la révolution des transports maritimes (conteneurisation), les télécommunications numériques et la libéralisation des échanges, la mondialisation relie aujourd’hui presque tous les points du globe. Elle transforme les modes de production, de consommation et de déplacement, mais elle ne profite pas uniformément à tous les espaces. Quels en sont les principaux acteurs et pourquoi creuse-t-elle des écarts entre territoires moteurs et périphéries ?',
          plan: [
            {
              titre: 'I. Les acteurs et les moteurs de la mondialisation',
              sousParties: [
                {
                  titre: 'A. Firmes transnationales, États et institutions internationales',
                  developpement: 'Les Firmes Transnationales (FTN) organisent la division internationale du travail en localisant recherche, production et assemblage là où les coûts et compétences sont optimaux. Les États aménagent les infrastructures et négocient des accords régionaux (UE, ACEUM, ZLECAf), tandis que l’OMC et le FMI encadrent les échanges et la finance.',
                  exemple: 'Chaînes de valeur mondiales dans l’électronique (conception aux États-Unis, composants en Asie, assemblage en Chine ou au Vietnam).'
                },
                {
                  titre: 'B. Révolution des transports, numérique et acteurs transnationaux',
                  developpement: 'La conteneurisation a divisé le coût du fret maritime, faisant des océans les grandes autoroutes de l’économie. Les câbles sous-marins et Internet rendent les flux financiers et d’informations instantanés. Les diasporas jouent également un rôle financier majeur par leurs transferts de fonds.',
                  exemple: 'Les transferts de la diaspora sénégalaise représentent près de 10 % du PIB du Sénégal.'
                }
              ],
              transition: 'Loin d’uniformiser la planète, ces flux sélectionnent certains territoires et en contournent d’autres.'
            },
            {
              titre: 'II. Une hiérarchie territoriale marquée à toutes les échelles',
              sousParties: [
                {
                  titre: 'A. Des pôles dominants et des puissances émergentes',
                  developpement: 'Les échanges se concentrent entre les trois grands pôles de la Triade élargie (Amérique du Nord, Europe occidentale, Asie orientale) et les métropoles mondiales (New York, Londres, Tokyo, Shanghai). Les pays émergents (Chine, Inde, Brésil) captent une part croissante de la production industrielle.',
                  exemple: 'Les métropoles mondiales concentrent bourses, sièges sociaux et hubs aéroportuaires.'
                },
                {
                  titre: 'B. Des territoires en marge et des fractures internes',
                  developpement: 'De nombreux pays les moins avancés (en Afrique subsaharienne notamment) restent cantonnés au rôle de fournisseurs de matières premières brutes. Même au sein des pays riches ou émergents, la mondialisation oppose métropoles connectées et campagnes ou bassins industriels en déclin.',
                  exemple: 'Contraste entre les zones littorales branchées sur les ports (Dakar, Abidjan, Shanghai) et les régions intérieures enclavées.'
                }
              ]
            }
          ],
          conclusion:
            'La mondialisation est un processus sélectif qui rapproche les métropoles tout en accentuant certaines inégalités spatiales. L’enjeu majeur des pays africains est d’y participer non plus en simples exportateurs de produits bruts, mais en créant de la valeur ajoutée locale et régionale.',
          baremeCorrecteur: [
            'Introduction et définition rigoureuse de la mondialisation : 2 pts',
            'Acteurs et moteurs (FTN, conteneurisation, numérique, diasporas) : 3,5 pts',
            'Hiérarchie des territoires (Triade, BRICS, PMA, échelle locale) : 3 pts',
            'Conclusion et clarté : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg20-g2',
        partLabel: 'GÉOGRAPHIE · Sujet 2 : Dissertation (au choix)',
        title: 'Les atouts et les contraintes du développement économique du Sénégal',
        points: 10,
        statement:
          'Sujet : Analysez les principaux atouts géographiques, humains et économiques dont dispose le Sénégal pour son émergence, puis exposez les contraintes majeures qu’il doit surmonter.',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              'Atouts géographiques : position de carrefour atlantique (Dakar), 700 km de côtes, bassins fluviaux, ressources minières et gazières/pétrolières.',
              'Atouts humains et politiques : jeunesse dynamique, stabilité démocratique, diaspora active.',
              'Contraintes : aléas climatiques, déséquilibre Dakar/intérieur, chômage des jeunes, déficit énergétique et commercial.'
            ],
            reformulation: 'Dresser un diagnostic géographique complet du développement du Sénégal : potentiels et freins.'
          },
          problematique:
            'Comment le Sénégal peut-il valoriser sa position stratégique, sa jeunesse et ses ressources nouvelles tout en corrigeant ses déséquilibres territoriaux et structurels ?',
          introduction:
            'Situé à l’extrême ouest du continent africain, le Sénégal bénéficie d’une position géographique privilégiée de porte d’entrée sur l’Afrique de l’Ouest et d’une stabilité institutionnelle reconnue. Engagé dans une stratégie d’émergence économique, le pays dispose d’atouts humains, maritimes et miniers importants, mais reste confronté à des contraintes climatiques, sociales et territoriales persistantes. Quels sont les leviers majeurs du développement sénégalais et quels défis restent à relever ?',
          plan: [
            {
              titre: 'I. Les atouts majeurs du Sénégal',
              sousParties: [
                {
                  titre: 'A. Une position de carrefour et des ressources diversifiées',
                  developpement: 'Ouvert sur l’océan Atlantique (plus de 700 km de côtes poissonneuses et touristiques), le Sénégal possède un port autonome stratégique à Dakar desservant le Mali enclavé, un aéroport international moderne (AIBD) et un réseau autoroutier en expansion. Son sous-sol recèle phosphates, or, zircon, ainsi que les gisements pétroliers et gaziers (Sangomar, GTA).',
                  exemple: 'Potentiel hydro-agricole de la vallée du fleuve Sénégal et de la Casamance.'
                },
                {
                  titre: 'B. Un capital humain jeune, une stabilité politique et une diaspora engagée',
                  developpement: 'Plus de la moitié de la population a moins de 20 ans, offrant un fort potentiel d’innovation (numérique, entrepreneuriat). La stabilité démocratique rassure les investisseurs et la diaspora contribue fortement au financement des familles et de l’immobilier.',
                  exemple: 'Dynamisme de l’écosystème numérique dakarois et des PME de services.'
                }
              ],
              transition: 'La pleine valorisation de ces atouts se heurte toutefois à plusieurs freins structurels.'
            },
            {
              titre: 'II. Les contraintes structurelles et territoriales à surmonter',
              sousParties: [
                {
                  titre: 'A. Vulnérabilité climatique et déficit d’industrialisation',
                  developpement: 'Situé en zone sahélo-soudanienne, le Sénégal subit l’irrégularité des pluies, l’avancée de la salinisation des terres et l’érosion côtière (Saint-Louis, Bargny). La balance commerciale reste déficitaire en raison des importations alimentaires (riz, blé) et manufacturées.',
                  exemple: 'Nécessité de renforcer la transformation locale des produits agricoles et halieutiques.'
                },
                {
                  titre: 'B. Déséquilibre spatial Dakar/intérieur et défi de l’emploi des jeunes',
                  developpement: 'La macrocéphalie de Dakar accentue les inégalités avec les régions intérieures (Tambacounda, Kédougou, Matam). Chaque année, des centaines de milliers de jeunes arrivent sur un marché du travail encore dominé par le secteur informel.',
                  exemple: 'Enjeu des pôles territoriaux équilibrés, de la formation professionnelle et de la bonne gouvernance des revenus des hydrocarbures.'
                }
              ]
            }
          ],
          conclusion:
            'Le Sénégal réunit des atouts rares en Afrique de l’Ouest. Sa réussite vers un développement inclusif et durable dépendra de la décentralisation économique, de la souveraineté alimentaire, de la formation de sa jeunesse et d’une gestion rigoureuse de ses ressources naturelles.',
          baremeCorrecteur: [
            'Introduction et problématique : 2 pts',
            'Atouts géographiques, humains, infrastructures et ressources : 3,5 pts',
            'Contraintes climatiques, commerciales, territoriales et sociales : 3 pts',
            'Conclusion et précision des exemples sénégalais : 1,5 pt'
          ]
        }
      },
      {
        id: 'bac-l-hg20-g3',
        partLabel: 'GÉOGRAPHIE · Sujet 3 : Commentaire de documents statistiques (au choix)',
        title: 'L’inégale répartition des Investissements Directs Étrangers (IDE) dans le monde',
        points: 10,
        documents: [
          {
            label: 'Document 1',
            title: 'Répartition indicative des flux entrants d’IDE par grande région du monde (en % du total mondial)',
            dataTable: {
              headers: ['Grande région', 'Part des IDE entrants (%)', 'Facteurs principaux d’attractivité ou de frein'],
              rows: [
                ['Asie en développement (Chine, Inde, ASEAN)', '~42 %', 'Vastes marchés, infrastructures, chaînes industrielles'],
                ['Amérique du Nord (États-Unis, Canada)', '~26 %', 'Innovation, sécurité juridique, marchés financiers'],
                ['Europe', '~16 %', 'Marché unique, main-d’œuvre qualifiée, recherche'],
                ['Amérique latine et Caraïbes', '~12 %', 'Ressources naturelles, marchés émergents (Brésil, Mexique)'],
                ['Afrique', '~4 %', 'Secteur extractif dominant, mais essor des télécoms et énergies vertes']
              ]
            },
            source: 'Synthèse pédagogique BAC Sénégal (d’après CNUCED).'
          }
        ],
        questions: [
          { text: 'Décrire la répartition mondiale des IDE à partir du tableau : quelles régions captent l’essentiel des capitaux ?', bareme: '3,5 pts' },
          { text: 'Expliquer pourquoi l’Afrique n’attire encore qu’environ 4 % des IDE mondiaux et dans quels secteurs ces capitaux se concentrent.', bareme: '3,5 pts' },
          { text: 'Indiquer les conditions nécessaires pour attirer davantage d’investissements productifs et durables en Afrique de l’Ouest.', bareme: '3 pts' }
        ],
        solutionSteps: [
          '1. Répartition mondiale (3,5 pts) : Les flux d’IDE sont très concentrés : l’Asie en développement (~42 %), l’Amérique du Nord (~26 %) et l’Europe (~16 %) captent à elles seules 84 % des investissements étrangers dans le monde. L’Amérique latine en reçoit environ 12 %, tandis que l’Afrique reste loin derrière avec seulement ~4 %.',
          '2. Situation de l’Afrique (3,5 pts) : La faible part africaine s’explique par la taille réduite des marchés nationaux fragmentés, le coût élevé de l’énergie et de la logistique, ainsi que la perception du risque politique dans certaines zones. Historiquement, les IDE en Afrique se sont concentrés dans les industries extractives (pétrole, gaz, mines), même si les télécommunications, la finance mobile, les infrastructures et les énergies renouvelables progressent rapidement.',
          '3. Conditions d’attractivité durable (3 pts) : Garantir la stabilité politique et la sécurité juridique, améliorer la fourniture d’électricité et les transports régionaux, former une main-d’œuvre technique qualifiée et élargir les marchés grâce à l’intégration régionale (CEDEAO, ZLECAf) afin d’attirer des investissements industriels créateurs d’emplois.'
        ],
        finalResult: 'Concentration des IDE sur l’Asie et le Nord (84 %), part africaine modeste (~4 %) à diversifier au-delà du secteur extractif.'
      }
    ]
  )
];
