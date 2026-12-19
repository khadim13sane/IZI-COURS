/**
 * BAC 2026, Histoire-Géographie, séries L2 · LA · L1a · L1b · L’1 (et S1 · S2 · S2A · S4 · S5), 1er groupe, session normale
 * (Office du Baccalauréat, code 2026GLS19-20NA0127).
 * Transcription de l'épreuve et des grilles officielles de correction :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-HG-L-S-1erGr__2026-07_HG-LS-1er-gr-26.pdf
 *   scripts/pdfs/officedubac/2026/corrige__Grille-HG-1erGr__2026-07_GRILLES-HG-BAC-2026.docx.pdf
 * Concordance vérifiée : mêmes quatre sujets (Chine et guerre froide ; commentaire Thioub ; BRICS ; Chine et États-Unis).
 * Les grilles officielles tiennent lieu de corrigé : elles ne proposent que des « exemples » d'indicateurs, reproduits tels quels
 * (y compris la liste de cinq BRICS puis l'élargissement à « six pays » citée dans la consigne 3 de géographie).
 * Le code de la page 1 de l'épreuve est imprimé « 2026GLS19-20NA01NO 1 » (coquille), celui de la page 2 est « 2026GLS19-20NA0127 ».
 * Les graphiques demandés (consignes de géographie, sujet 2) ne sont pas reproduits.
 * Passage souligné du texte de commentaire d'histoire (sujet 2) : de « Certes les situations… » à « …statu quo colonial. (…) ».
 */
const r = String.raw;

export const BAC_L_HG_2026_OFFICE = {
  id: 'bac-l-hg-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'hg',
  subjectSlug: 'histoire-geo',
  subjectLabel: 'Histoire-Géographie',
  typeEpreuve: 'lettres_sh',
  series: 'Terminale L1a · L1b · L’1 · L2 · LA · S1 · S2 · S2A · S4 · S5',
  seriesCodes: ['L1', 'L2', 'S1', 'S2'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Grilles officielles de correction',
  title: 'BAC 2026 — Histoire-Géographie L-S · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: '6 (L2) / 4 (LA) / 2 (L1a, L1b, L’1, S)',
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et grilles officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète d’Histoire-Géographie (4 h) : en histoire, la Chine dans la guerre froide (dissertation) ou le nationalisme africain (commentaire de texte d’Ibrahima Thioub) ; en géographie, les BRICS (dissertation) ou la Chine et les États-Unis (commentaire de documents), avec les grilles officielles de correction.',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026GLS19-20NA0127',
    duree: '4 heures',
    series: 'L2 (coef. 6) · LA (coef. 4) · L1a – L1b – L’1 (coef. 2) · S1 – S2 – S2A – S4 – S5 (coef. 2)',
    coef: 'Séries L et S',
    discipline: 'H I S T O I R E  –  G É O G R A P H I E',
    notice: 'A. Histoire et B. Géographie : traiter au choix un des deux sujets de chaque partie. Chaque sujet est évalué sur 20 points selon les grilles officielles.'
  },
  exercises: [
    {
      id: 'bac-l-hg26o-h1',
      partLabel: 'A. HISTOIRE',
      title: 'SUJET 1 : DISSERTATION',
      pointsLabel: '20 points',
      introBlock: r`**CONTEXTE :**

En 1949, la Chine choisit de « pencher d’un seul côté » en adoptant le modèle soviétique (…). Mais la rivalité avec le grand frère soviétique se fait rapidement sentir. (…) Mao entreprend par ailleurs de restaurer la puissance (…) de la Chine (…). La Chine joue un rôle majeur dans la guerre froide en Asie (…)

Source : Sabine Dullin, Stanislas Jeannesson, Jérémie Tamiatto et Aurélie Boissière, « Chine, nouveau pôle de la guerre froide » in Atlas de la guerre froide. 1947-1990 : un conflit global et multiforme, Atlas 2020, pages 42 – 43.

**CONSIGNE :**

À partir des propos ci-dessus et de tes connaissances, explique le rôle de la Chine dans la guerre froide en Asie puis, analyse les stratégies mises en œuvre pour s’affirmer dans le monde entre 1955 et 1975.`,
      inkSolution: [
        {
          label: 'Grille · Contexte, compétence évaluée et ressources',
          items: [
            { ref: 'Contexte de la production', body: 'Après la victoire du Parti communiste en 1949, Mao proclame la République populaire de Chine. En pleine guerre froide, « l’Empire du Milieu » s’impose progressivement comme un acteur majeur en Asie. Entre 1955 et 1975, elle développe une politique étrangère qui lui permet de s’affirmer sur la scène internationale.' },
            { ref: 'Compétence évaluée', body: 'Analyser une situation historique en mobilisant des ressources pertinentes, selon les normes de la méthodologie de la dissertation historique.' },
            { ref: 'Ressources', body: 'Prétexte du sujet ; acquis de formation notamment au niveau des leçons 2, 3, 4, 5, 6, 7, 8, 9 du programme de Terminale.' }
          ]
        },
        {
          label: 'Grille · Consigne d’ordre méthodologique : production structurée, cohérente et présentée selon les normes de la dissertation',
          points: '5 points',
          items: [
            { ref: 'CM · Pertinence et cohérence', body: '- Une introduction est proposée avec une contextualisation, une problématique et un plan cohérent.', bareme: '1,5/5' },
            { body: '- Un développement respectant le plan proposé avec des transitions adéquates entre les différentes parties.', bareme: '1/5' },
            { body: '- La conclusion résume le développement et répond à la question posée par le sujet annoncé dans l’introduction.', bareme: '1,5/5' },
            { ref: 'CP · Formulation correcte', body: 'Respect des règles de grammaire et de la syntaxe, écriture lisible.', bareme: '1/5' }
          ]
        },
        {
          label: 'Grille · Consigne 1 : explique le rôle de la Chine dans la guerre froide en Asie',
          points: '7 points',
          items: [
            { ref: 'CM1 · Pertinence', body: 'Le rôle de la Chine dans la guerre froide en Asie est expliqué :\n- Elle participe à la guerre de Corée (1950-1953). La Chine participe directement à ce conflit en envoyant des milliers de « volontaires » pour soutenir la Corée du Nord contre la Corée du Sud et les troupes de l’ONU dirigées par le général américain MacArthur.\n- Dans la guerre d’Indochine (1946-1954), elle soutient le Vietminh, elle participe à la conférence de Genève en juillet 1954 qui accorde l’indépendance aux États indochinois (Cambodge, Laos) et qui divise le Vietnam en deux États.\n- Elle apporte un soutien politique, militaire et matériel aux mouvements communistes au Vietnam contre les États-Unis, au Laos et au Cambodge, etc.', bareme: '4/7' },
            { ref: 'CM2 · Outils et concepts', body: 'Guerre froide, communisme, 17e et 38e parallèles, décolonisation, modèle soviétique, rivalité idéologique, etc.', bareme: '0,5/7' },
            { ref: 'CM3 · Cohérence', body: 'Enchaînement logique et respect de la chronologie des faits relatés.', bareme: '1,5/7' },
            { ref: 'CP · Formulation correcte', body: 'Respect des règles grammaticales et de la syntaxe, écritures lisibles sans ratures, paragraphes bien délimités.', bareme: '1/7' }
          ]
        },
        {
          label: 'Grille · Consigne 2 : analyse les stratégies mises en œuvre pour s’affirmer dans le monde entre 1955 et 1975',
          points: '8 points',
          items: [
            { ref: 'CM1 · Pertinence', body: 'Les stratégies mises en œuvre pour s’affirmer dans le monde entre 1955 et 1975 sont analysées. Exemples :\n- La Chine participe à la conférence de Bandung de 1955 qui rassemble les pays nouvellement indépendants d’Asie et d’Afrique. Elle défend l’anticolonialisme, la solidarité entre les pays du Tiers-Monde et la coexistence pacifique.\n- Elle apporte un soutien politique, militaire et économique à plusieurs mouvements nationalistes (Indochine, Algérie, Angola).\n- L’Empire du Milieu cherche ainsi à gagner des alliés parmi les pays du Tiers-Monde.\n- La Chine soutient les nouveaux pays indépendants d’Asie et d’Afrique.\n- La Chine devient une puissance nucléaire (1964).\n- Le pays retrouve son siège au Conseil de sécurité des Nations unies (1971).\n- Elle mène une diplomatie plus ouverte après la rupture avec l’URSS (rapprochement avec les États-Unis, réconciliation avec le Japon).', bareme: '4,5/8' },
            { ref: 'CM1 · Outils et concepts', body: 'Tiers-Monde, conférence de Bandung, puissance nucléaire, anticolonialisme, Conseil de sécurité, non-alignement, coexistence pacifique, neutralisme, etc.', bareme: '0,5/8' },
            { ref: 'CM3 · Cohérence', body: 'Enchaînement logique et respect de la chronologie des faits relatés.', bareme: '1,5/8' },
            { ref: 'CP · Formulation correcte', body: 'Respect des règles grammaticales et de la syntaxe, écritures lisibles sans ratures, paragraphes bien délimités.', bareme: '1,5/8' }
          ]
        }
      ]
    },
    {
      id: 'bac-l-hg26o-h2',
      partLabel: 'A. HISTOIRE',
      title: 'SUJET 2 : COMMENTAIRE',
      pointsLabel: '20 points',
      introBlock: r`**Texte :**

Dès avant la fin du second conflit mondial, la France a entrepris une série de réformes dans ses colonies d’Afrique au sud du Sahara (…). Certes les situations ont été fort diverses, d’un territoire à l’autre, mais les organisations et les hommes qui ont conduit le combat d’émancipation ont eu à confronter la brutale réponse de l’administration et la résistance des milieux partisans du maintien du statu quo colonial. (…) (passage souligné dans l’original, de « Certes… » à « …statu quo colonial. (…) »)

(…) François Mitterrand, (…) prenant la mesure des évolutions introduites par la guerre en Afrique en général et au Maghreb en particulier, (…) dégage les conditions de possibilité du maintien de la domination (…). Si la France reste sourde au signal fort qu’est l’évolution désastreuse de sa situation en Asie, elle risque d’expérimenter la première l’inévitable « effondrement des vastes constructions coloniales » (…). « La tentative de restaurer un système périmé » (…) est nécessairement vouée à l’échec. Les nombreuses transformations apportées par la guerre ont sérieusement atteint les capacités (…) à contenir la montée de nouvelles élites issues de l’école coloniale (…)

Source : Ibrahima Thioub, « Les luttes nationalistes et politique coloniale », Lettre n° 12 in www.mitterrand.org, mise en ligne le 9 juin 2005, 13 min. de lecture, consulté le 2 janvier 2026.`,
      parts: [
        {
          title: 'CONSIGNE',
          points: '20 points',
          questions: [
            { num: '1-', text: 'Présente le contexte des faits relatés dans le texte en expliquant deux facteurs de la montée du nationalisme africain liés à la situation politique et économique de l’Empire colonial français entre 1939 et 1946.', bareme: '06 points' },
            { num: '2-', text: 'À l’aide du passage souligné, analyse la diversité de la réaction des Africains face à l’attitude de la France.', bareme: '07 points' },
            { num: '3-', text: 'Évalue le rôle des élites citées dans le dernier paragraphe dans la lutte pour l’émancipation.', bareme: '07 points' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Grille · Contexte, ressources et compétence évaluée',
          items: [
            { ref: 'Contexte de la production', body: 'À la veille de la Seconde Guerre mondiale, l’Afrique est largement dominée par les puissances coloniales européennes notamment la France. Entre 1939 et 1945, les territoires africains participent activement à l’effort de guerre en fournissant des soldats, des travailleurs et des ressources économiques. En retour, les populations africaines espèrent obtenir davantage de droits politiques et de meilleures conditions de vie. Malgré quelques promesses de réformes, la France maintient l’essentiel de son système colonial. Dans ce contexte, le nationalisme africain se développe. Les élites africaines issues de l’école coloniale jouent un rôle majeur.' },
            { ref: 'Ressources', body: 'Texte (Ibrahima Thioub, « Les luttes nationalistes et politique coloniale », Lettre n° 12, mitterrand.org, 9 juin 2005, consulté le 2 janvier 2026) ; acquis de formation notamment au niveau des leçons 1, 2, 3, 4, 5, 6, 7, 8, 9 du programme d’histoire de Terminale.' },
            { ref: 'Compétence évaluée', body: 'Analyser un document historique à partir de ressources externes (texte) et internes (acquis de formation), en utilisant les concepts de la discipline et en respectant la chronologie.' }
          ]
        },
        {
          label: 'Grille · Consigne 1 : contexte historique et deux facteurs de la montée du nationalisme africain (1939-1946)',
          points: '6 points',
          items: [
            { ref: 'CM1 · Pertinence', body: 'Le contexte historique est présenté à travers l’explication de deux facteurs de la montée du nationalisme africain liés à la situation politique et économique de l’Empire colonial français entre 1939 et 1946. Exemples :\n- Un facteur lié à la situation politique : la Seconde Guerre mondiale fragilise la puissance de la France. Les Africains participent à l’effort de guerre et réclament davantage de droits politiques et sociaux. La conférence de Brazzaville promet des réformes mais refuse l’indépendance. Ainsi, les mouvements nationalistes se radicalisent et profitent d’un environnement favorable.\n- Un facteur lié à la situation économique : la Seconde Guerre entraîne des difficultés économiques (baisse de la production agricole et industrielle, paralysie du commerce, hausse des impôts, pénuries, réquisitions, travail forcé, endettement, etc.). La France veut continuer à s’appuyer sur ses territoires afin de relancer son économie. La hausse des impôts, les réquisitions de vivres, le travail forcé, le pillage des ressources, etc. accentuent le mécontentement des populations africaines et renforcent le sentiment nationaliste, etc.', bareme: '4/6' },
            { ref: 'CM2 · Outils et concepts', body: 'Empire colonial français, sentiment nationaliste, autodétermination, réformes coloniales, statu quo colonial, etc.', bareme: '0,5/6' },
            { ref: 'CM3 · Cohérence', body: 'Enchaînement logique et respect de la chronologie des faits relatés.', bareme: '0,5/6' },
            { ref: 'CP · Formulation correcte', body: 'Respect des règles grammaticales et de la syntaxe, écritures lisibles sans ratures, paragraphes bien délimités.', bareme: '1/6' }
          ]
        },
        {
          label: 'Grille · Consigne 2 : diversité de la réaction des Africains face à l’attitude de la France',
          points: '7 points',
          items: [
            { ref: 'CM1 · Pertinence', body: 'À l’aide du passage souligné, la diversité de la réaction des Africains face à l’attitude de la France est analysée :\n- Certains dirigeants africains étaient favorables au statu quo colonial ou à la négociation avec la métropole (l’attitude de Félix Houphouët-Boigny face à la loi-cadre et de Senghor sur la Communauté française, Ferhat Abbas en Algérie).\n- D’autres dirigeants se sont radicalisés face à l’entêtement de la France (PAI, PRA-Sénégal, Messali Hadj en Algérie). Cette situation débouche sur des contestations et des répressions violentes, etc.', bareme: '4/7' },
            { ref: 'CM2 · Outils et concepts', body: 'Radicalisme, entêtement, réalisme, émancipation, négociations, insurrection, etc.', bareme: '0,5/7' },
            { ref: 'CM3 · Cohérence', body: 'Enchaînement logique et respect de la chronologie des faits relatés.', bareme: '1,5/7' },
            { ref: 'CP · Formulation correcte', body: 'Respect des règles grammaticales et de la syntaxe, écritures lisibles sans ratures, paragraphes bien délimités.', bareme: '1/7' }
          ]
        },
        {
          label: 'Grille · Consigne 3 : rôle des élites citées dans le dernier paragraphe dans la lutte pour l’émancipation',
          points: '7 points',
          items: [
            { ref: 'CM1 · Pertinence', body: 'Le rôle des élites citées dans le dernier paragraphe dans la lutte pour l’émancipation est évalué :\n- Les élites issues de l’école coloniale française sont identifiées. Exemples : élites intellectuelles, leaders syndicaux, mouvements estudiantins.\n- Aspects positifs de leur rôle dans la lutte pour l’émancipation à travers leurs écrits (des livres publiés par la revue Présence africaine, la publication de journaux, de tracts), la création de partis politiques, de mouvements estudiantins, de syndicats, elles participent à l’éveil des consciences et à la lutte pour l’émancipation.\n- Les limites de l’action des élites : attitude ambiguë ou timorée de certains sur la question de l’indépendance immédiate ;\n- certaines élites ont participé au maintien du système colonial ;\n- volonté de maintenir les relations privilégiées avec l’ancienne métropole, ce qui débouche sur le néocolonialisme, etc.', bareme: '4/7' },
            { ref: 'CM2 · Outils et concepts', body: 'Émancipation, néocolonialisme, élites nationalistes, décolonisation, etc.', bareme: '0,5/7' },
            { ref: 'CM3 · Cohérence', body: 'Enchaînement logique et respect de la chronologie des faits relatés.', bareme: '1,5/7' },
            { ref: 'CP · Formulation correcte', body: 'Respect des règles grammaticales et de la syntaxe, écritures lisibles sans ratures, paragraphes bien délimités.', bareme: '1/7' }
          ]
        }
      ]
    },
    {
      id: 'bac-l-hg26o-g1',
      partLabel: 'B. GÉOGRAPHIE',
      title: 'SUJET 1 : DISSERTATION',
      pointsLabel: '20 points',
      introBlock: r`**CONTEXTE :**

« Avec plus de 40 % de la population mondiale, un quart du PIB et une banque d’investissement, les BRICS s’imposent désormais comme une structure incontournable, mais leur poids reste limité dans les votes au FMI ou à la Banque mondiale (15 %), de sorte qu’un élargissement pourrait se traduire par une influence beaucoup plus grande sur ces institutions nées du système Bretton Woods. La suprématie occidentale dans ces organisations internationales serait alors remise en cause, et le G7, dont les BRICS sont de plus en plus cités comme le principal concurrent, y perdrait aussi en influence. »

Source : L’Année stratégique 2024

**CONSIGNE :**

À la lumière des propos ci-dessus, identifie les pays membres des BRICS, analyse deux facteurs de leur émergence, ensuite explique leurs rapports économiques et politiques, puis dégage l’impact de leur élargissement actuel sur la gouvernance mondiale.

Le produit attendu devra répondre aux normes d’une dissertation.`,
      inkSolution: [
        {
          label: 'Grille · Contexte, compétences évaluées et ressources',
          items: [
            { ref: 'Contexte de production', body: 'Le XXIe siècle laisse progressivement place à un monde de plus en plus multipolaire. L’émergence de puissances régionales comme le Brésil, la Russie, l’Inde, la Chine et l’Afrique du Sud, regroupées au sein des BRICS, remet en cause la suprématie des puissances occidentales traditionnelles. Ces pays, forts de nombreux atouts, revendiquent une refonte de la gouvernance mondiale, notamment au sein des institutions de Bretton Woods (FMI, Banque mondiale) trop favorables aux pays du Nord. En 2024, l’élargissement du groupe à de nouveaux membres (Iran, Égypte, Éthiopie, Indonésie, Émirats arabes unis) accentue encore leur poids démographique et économique, interroge sur l’avenir du G7 et sur la redistribution des cartes du pouvoir mondial.' },
            { ref: 'Compétences évaluées', body: 'Analyser une situation géopolitique et économique en mobilisant des ressources pertinentes, selon les normes de la dissertation.' },
            { ref: 'Ressources', body: 'Contexte ; acquis présumés de formation : leçons 1, 5, 6, 7, 9, 10, 11, 12, 13, 14, etc. du programme de géographie de Terminale.' }
          ]
        },
        {
          label: 'Grille · Consigne d’ordre méthodologique : production structurée, cohérente et présentée selon les normes de la dissertation',
          points: '5 points',
          items: [
            { ref: 'CM · Pertinence et cohérence', body: '- Une introduction est proposée avec une contextualisation, une problématique et un plan cohérent.', bareme: '1,5/5' },
            { body: '- Un développement respectant le plan proposé avec des transitions adéquates entre les différentes parties.', bareme: '1/5' },
            { body: '- La conclusion résume le développement, répond à la question posée par le sujet annoncé dans l’introduction et ouvre des perspectives.', bareme: '1,5/5' },
            { ref: 'CP · Formulation correcte', body: 'Respect des règles de grammaire et de la syntaxe, écriture lisible.', bareme: '1/5' }
          ]
        },
        {
          label: 'Grille · Consigne 1 : identifie les pays membres des BRICS, analyse deux facteurs de leur émergence',
          points: '5 points',
          items: [
            { ref: 'CM1 · Pertinence', body: '- Les pays membres des BRICS sont identifiés : Brésil, Russie, Inde, Chine, Afrique du Sud.\n- Deux facteurs d’émergence sont clairement identifiés et analysés. Exemples :\n- La dynamique démographique : une population nombreuse offrant un vaste marché de consommation et une main-d’œuvre abondante (Inde, Chine…).\n- Les ressources naturelles et énergétiques : Russie (hydrocarbures), Brésil (minerais, agriculture), etc.\n- La croissance économique soutenue : une industrialisation rapide (Chine, Inde) et des réformes économiques favorisant l’insertion dans la mondialisation.\n- Etc.', bareme: '2,5/5' },
            { ref: 'CM2 · Outils et concepts', body: 'Pays émergents, PIB, puissances moyennes, mondialisation, BRICS, TAN, multipolarité, développement, ressources stratégiques, marché intérieur, etc.', bareme: '0,5/5' },
            { ref: 'CM3 · Cohérence', body: 'Mise en relation des différents éléments dans l’analyse et suite dans les idées.', bareme: '1/5' },
            { ref: 'CP · Formulation correcte', body: 'Respect des règles grammaticales et de la syntaxe, écriture lisible, sans ratures, paragraphes bien délimités.', bareme: '1/5' }
          ]
        },
        {
          label: 'Grille · Consigne 2 : explique leurs rapports économiques et politiques',
          points: '5 points',
          items: [
            { ref: 'CM1 · Pertinence', body: 'Les rapports économiques et politiques des BRICS sont expliqués :\n- Rapports politiques. Exemples : volonté commune de contestation de l’hégémonie occidentale, promotion d’un monde multipolaire, alliance Chine-Russie pour contrer l’influence des États-Unis, organisation de sommets de haut niveau, etc. Cependant, tensions frontalières persistantes entre pays (Inde-Chine dans l’Himalaya), hétérogénéité politique (démocraties en Inde et au Brésil ; régimes autoritaires en Chine et en Russie), etc.\n- Rapports économiques. Exemples : échanges de marchandises (le Brésil, la Russie et l’Afrique du Sud alimentent l’industrie chinoise), stratégie commune de dédollarisation par l’utilisation croissante des monnaies nationales (yuan, rouble, roupie, etc.), stratégie commune (création de la NBD), projet de monnaie commune. Cependant, asymétrie commerciale (domination de la Chine dans les échanges intra-BRICS), rivalités technologiques (Chine contre Inde dans le numérique), etc.', bareme: '2,5/5' },
            { ref: 'CM2 · Outils et concepts', body: 'BRICS, asymétrie, Nouvelle Banque de développement (NBD), multipolarité, Sud global, dédollarisation, gouvernance mondiale, institutions de Bretton Woods, etc.', bareme: '0,5/5' },
            { ref: 'CM3 · Cohérence', body: 'Mise en relation des différents éléments dans l’analyse et suite dans les idées.', bareme: '1/5' },
            { ref: 'CP · Formulation correcte', body: 'Respect des règles grammaticales et de la syntaxe, écriture lisible, sans ratures, paragraphes bien délimités.', bareme: '1/5' }
          ]
        },
        {
          label: 'Grille · Consigne 3 : dégage l’impact de l’élargissement actuel des BRICS sur la gouvernance mondiale',
          points: '5 points',
          items: [
            { ref: 'CM1 · Pertinence', body: 'L’impact de l’élargissement actuel des BRICS sur la gouvernance mondiale est dégagé. L’élargissement porte sur six pays (Égypte, Éthiopie, Iran, Arabie saoudite, Émirats arabes unis et Indonésie) avec comme impact, exemples :\n- Sur la gouvernance économique : montée en puissance de la NBD, PIB combiné des BRICS+ dépassant désormais celui du G7, intégration de géants pétroliers (EAU, Arabie saoudite, Iran) permettant au bloc de contrôler plus de 40 % de la production mondiale de pétrole, réduction de l’influence des pays occidentaux au FMI et à la Banque mondiale, etc.\n- Sur la gouvernance politique : renforcement de l’idée d’un monde multipolaire, alternative au G7, voix plus forte des pays émergents sur des sujets géopolitiques majeurs (conflits, changement climatique).\n- Au plan démographique : le groupe représente près de la moitié de la population mondiale, renforçant ainsi sa légitimité au sein du Sud global, etc.', bareme: '2,5/5' },
            { ref: 'CM2 · Outils et concepts', body: 'Réforme des institutions, multipolarité, gouvernance mondiale, rapport de force, NBD, G7, BRICS+, etc.', bareme: '0,5/5' },
            { ref: 'CM3 · Cohérence', body: 'Mise en relation des différents éléments dans l’analyse et suite dans les idées.', bareme: '1/5' },
            { ref: 'CP · Formulation correcte', body: 'Respect des règles grammaticales et de la syntaxe, écriture lisible, sans ratures, paragraphes bien délimités.', bareme: '1/5' }
          ]
        }
      ]
    },
    {
      id: 'bac-l-hg26o-g2',
      partLabel: 'B. GÉOGRAPHIE',
      title: 'SUJET 2 : COMMENTAIRE DE DOCUMENTS',
      pointsLabel: '20 points',
      intro: 'Thème : La Chine et les États-Unis entre confrontation économique et défi démographique.',
      documents: [
        {
          label: 'Document 1',
          title: 'Évolution des indicateurs socioéconomiques de la Chine et des États-Unis',
          dataTable: {
            headers: ['Pays', 'Année', 'Population (millions d’habitants)', 'Taux de natalité (‰)', 'Taux de mortalité (‰)', 'PIB global (milliards de dollars)', 'Part dans le PIB mondial (%)', 'Exportations (milliards de dollars)', 'Importations (milliards de dollars)'],
            rows: [
              ['Chine', '2011', '1344,13', '12,6', '7,2', '7318,5', '10,9', '2080,8', '1980,0'],
              ['Chine', '2023', '1410,71', '6,39', '7,87', '18270,35', '17,26', '3576,7', '2587,2'],
              ['USA', '2011', '311,59', '13,7', '8,4', '14991,3', '21,49', '2061,3', '2661,1'],
              ['USA', '2023', '334,91', '10,7', '9,2', '27720,73', '26,18', '2065,1', '3359,3']
            ]
          },
          source: 'L’Année stratégique 2014, 2026.'
        },
        {
          label: 'Document 2',
          text: 'La Chine a connu pendant trente ans une croissance économique forte qui devrait en faire la prochaine première puissance mondiale. En 2011, elle a dépassé le Japon en termes de PIB et compte faire de même avec les États-Unis d’ici une génération. En 1980, la Chine représentait moins de 1 % des exportations dans le monde. En 2023, elle en représente plus de 14 %. Entre 1980 et 2021, le PIB chinois estimé en dollars constants a été multiplié par 40. Le PIB chinois représentait 10 % du PIB des États-Unis en 2001, année de son entrée au sein de l’Organisation mondiale du commerce (OMC), il en représente désormais près de 70 %. Mais après la crise déclenchée par la pandémie de Covid-19, la Chine connaît un ralentissement économique. Sa croissance reste supérieure à celle des États-Unis, mais l’écart se réduit (3 % en 2022, 5,3 % en 2023, 4 % en 2024, contre 1,9 % pour les États-Unis en 2022, 2,5 % en 2023, 2,8 % en 2024). La Chine se situe désormais au 2e rang mondial en termes économiques et occupe la première place dans le commerce extérieur mondial. L’économie chinoise est passée de 2 à 17 % de l’économie mondiale.',
          source: 'Pascal Boniface, Comprendre le monde, les relations internationales expliquées à tous, 8e édition, Armand Colin.'
        },
        {
          label: 'Document 3',
          text: 'La Chine va devoir affronter deux tendances lourdes et handicapantes pour son économie : le vieillissement prématuré de sa population (avec à la clé, l’explosion des dépenses de santé et une pression accrue sur les actifs) et des déséquilibres croissants entre hommes et femmes. On va passer d’un pays où la cellule familiale est de deux parents qui s’occupent d’un enfant unique à une société où cet enfant devra prendre soin de ses deux parents à la retraite. Cela conduit les autorités chinoises à abandonner la politique de l’enfant unique fin 2015 pour faire face au nouveau défi du vieillissement de la population, mais sans pour autant obtenir une reprise de la natalité. En 2022, la Chine connaît sa première contraction démographique depuis soixante ans. Elle a été dépassée par l’Inde en termes de population début 2023. Il n’y a eu que 10 millions de naissances en 2023.',
          source: 'Pascal Boniface, Comprendre le monde, les relations internationales expliquées à tous, 8e édition, Armand Colin.'
        }
      ],
      parts: [
        {
          title: 'CONSIGNES',
          points: '20 points',
          questions: [
            { num: '1-', text: 'À partir du document 2, représente graphiquement sur le même repère l’évolution de la croissance économique de la Chine et des États-Unis de 2022 à 2024. Interprète le graphique réalisé en considérant l’évolution du solde commercial de la Chine et des États-Unis entre 2011 et 2023 (document 1) et en t’appuyant sur le document 2.', bareme: '07 points' },
            { num: '2-', text: 'À partir du document 1, estime la population de la Chine en 2050 (considérer les indicateurs de 2023). Commente le résultat obtenu en t’appuyant sur le document 3.', bareme: '06 points' },
            { num: '3-', text: 'À l’aide des différents documents, analyse l’impact de la situation économique et démographique des deux pays dans le renforcement de leur leadership mondial.', bareme: '07 points' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Grille · Contexte, compétences évaluées et ressources',
          items: [
            { ref: 'Contexte de la production', body: 'Si les États-Unis exercent depuis longtemps une hégémonie mondiale sans partage, l’essor fulgurant de la Chine a progressivement érodé cette suprématie. Ce duel au sommet se manifeste au plan économique avec des défis majeurs pour les deux pays remettant en cause la dynamique de leur leadership mondial.' },
            { ref: 'Compétences évaluées', body: 'Analyser une situation géopolitique, économique et démographique à partir de ressources externes (documents) et internes (acquis de formation), en utilisant les outils et concepts de la discipline.' },
            { ref: 'Ressources', body: 'Document 1 : évolution des indicateurs socioéconomiques de la Chine et des États-Unis (L’Année stratégique 2014, 2026) ; documents 2 et 3 : textes de Pascal Boniface, sans titre explicite (croissance économique chinoise ; défis démographiques de la Chine) ; acquis présumés de formation, notamment leçons 1, 5, 11 et 12 de la classe de Terminale.' }
          ]
        },
        {
          label: 'Grille · Consigne 1 : croissance 2022-2024 et solde commercial 2011-2023',
          points: '7 points',
          items: [
            { ref: 'CM1 · Pertinence', body: '- Les données de l’évolution de la croissance économique de la Chine et des États-Unis de 2022 à 2024 sont relevées du document 2 puis représentées : courbes d’évolution, diagrammes à barres, bâtons (ou bâtonnets).\n- Les soldes commerciaux de la Chine et des États-Unis entre 2011 et 2023 sont calculés : SC = Exportations − Importations. Chine : 2011 = 2080,8 − 1980,0 = 100,8 milliards de dollars ; 2023 = 3576,7 − 2587,2 = 989,5 milliards de dollars. États-Unis : 2011 = 2061,3 − 2661,1 = −599,8 milliards de dollars ; 2023 = 2065,1 − 3359,3 = −1294,2 milliards de dollars.\n- L’interprétation du graphique prend en compte plusieurs aspects : croissance chinoise supérieure à celle des États-Unis sur la période, réduction de l’écart (ralentissement chinois post-Covid) ; solde commercial excédentaire, avec une forte hausse en volume pour la Chine ; déficit commercial qui se creuse davantage pour les États-Unis, d’où des tendances contraires occasionnant des rivalités et tensions commerciales, etc.', bareme: '3,5/7' },
            { ref: 'CM2 · Outils et concepts', body: 'Taux de croissance, solde commercial, excédent/déficit commercial, PIB, ralentissement économique, émergence, etc.', bareme: '1/7' },
            { ref: 'CM3 · Cohérence', body: '- Congruence entre le titre, le repère, l’échelle et la légende.\n- Corrélation entre le repère et les informations du document 1.\n- Mise en relation des différents éléments dans l’interprétation et suite dans les idées.', bareme: '1/7' },
            { ref: 'CP', body: 'Graphique sans ratures ni surcharges, respect des règles grammaticales et de la syntaxe, écriture lisible, etc.', bareme: '1,5/7' }
          ]
        },
        {
          label: 'Grille · Consigne 2 : population de la Chine en 2050',
          points: '6 points',
          items: [
            { ref: 'CM1 · Pertinence', body: 'La population de la Chine en 2050 est estimée. Les formules de calcul sont correctement posées :\nPn = P0 (1 + TAN)^n, avec TAN = (TN − TM) / 10, soit TAN = (6,39 − 7,87) / 10 = −0,148 %, et n = 2050 − 2023 = 27.\nPop 2050 = 1 410,71 millions d’habitants × (1 − 0,00148)^27 = 1 410,71 × (0,99852)^27 = 1 410,71 × 0,9607994317 = 1 355,409366 millions d’habitants.\nLe résultat obtenu est commenté en s’appuyant sur le document 3. Exemples : baisse significative de la population (décroissance démographique), lien avec le vieillissement prématuré, contraction démographique et défi pour les actifs de prendre en charge les retraités, Chine dépassée par l’Inde en 2023, etc.', bareme: '3/6' },
            { ref: 'CM2 · Outils et concepts', body: 'Taux d’accroissement naturel, décroissance démographique, projection, vieillissement de la population, contraction démographique, indice de fécondité, seuil de renouvellement, dénatalité, etc.', bareme: '0,5/6' },
            { ref: 'CM3 · Cohérence', body: 'Mise en relation des différents éléments dans l’analyse et suite dans les idées.', bareme: '1/6' },
            { ref: 'CP', body: 'Respect des règles grammaticales et de la syntaxe, écriture lisible, sans ratures, paragraphes bien délimités.', bareme: '1,5/6' }
          ]
        },
        {
          label: 'Grille · Consigne 3 : impact de la situation économique et démographique sur le leadership mondial',
          points: '7 points',
          items: [
            { ref: 'CM1 · Pertinence', body: 'L’impact de la situation économique et démographique des deux pays dans le renforcement de leur leadership mondial est analysé à l’aide des différents documents. Deux éléments déterminent leur capacité à projeter leur puissance. Exemples :\n- Au plan économique. Pour les États-Unis : résilience économique, suprématie financière du dollar américain, principale monnaie de réserve mondiale, autorisant un endettement à des coûts moindres et d’imposer des sanctions économiques extraterritoriales ; leader dans l’économie numérique grâce au « brain-drain », domination dans les secteurs très stratégiques de pointe (IA, logiciels, biotechnologies). Pour la Chine : percée économique, grand exportateur de biens dans le monde, monopole quasi total sur les chaînes d’approvisionnement, des technologies de transition.\n- Au plan démographique. Les États-Unis ont une démographie plus dynamique (croissance positive, taux de natalité plus élevé), le levier migratoire compense le vieillissement et apporte une main-d’œuvre pour les secteurs essentiels et des cerveaux hautement qualifiés. La Chine fait face à un défi démographique majeur (vieillissement, décroissance) qui pourrait freiner son ascension et son leadership à long terme. Son taux de fécondité avoisine 1,0 enfant par femme ; d’ici 2050 plus de 30 % de la population aura plus de 65 ans, d’où « l’explosion des dépenses de santé et une pression accrue sur les dépenses » (document 3).\n- En définitive, la suprématie américaine est contestée/menacée sur le plan économique par une Chine en plein essor, mais les fragilités démographiques chinoises (main-d’œuvre, charges sociales) sont un frein qui pourrait, à long terme, profiter aux États-Unis dans le leadership mondial.', bareme: '3,5/7' },
            { ref: 'CM2 · Outils et concepts', body: 'Leadership mondial, PIB, TAN, ISF, déficit commercial, croissance démographique, vieillissement, brain-drain, puissance économique, soft power, main-d’œuvre, etc.', bareme: '1/7' },
            { ref: 'CM3 · Cohérence', body: 'Mise en relation des différents éléments dans l’analyse et suite dans les idées.', bareme: '1/7' },
            { ref: 'CP', body: 'Respect des règles grammaticales et de la syntaxe, écriture lisible, sans ratures, paragraphes bien délimités.', bareme: '1,5/7' }
          ]
        }
      ]
    }
  ]
};
