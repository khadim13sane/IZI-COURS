/**
 * Annales complètes BAC Terminale S1 — SVT (Sessions 2025 à 2020 · Sénégal)
 * Format : svt | Durée : 2 h 00 | Coef : 2 | Maîtrise des connaissances (8) + Compétences méthodologiques (12) = 20/20 pts
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

const makeS1Svt = (cfg) => ({
  id: `bac-s1-svt-${cfg.year}-officiel`,
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: 'Terminale S1',
  seriesCodes: ['S1'],
  sessionLabel: 'Session normale · 1er groupe',
  year: cfg.year,
  coefficient: 2,
  durationMinutes: 120,
  durationLabel: '2 h 00',
  totalPoints: 20,
  isFree: cfg.year === 2025,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: `Annales du BAC S1 — SVT · Session ${cfg.year}`,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description: cfg.description,
  exercises: cfg.exercises
});

export const BAC_S1_SVT_PAPERS = [
  makeS1Svt({
    year: 2025,
    description: 'Épreuve complète BAC S1 SVT (2h · Coef 2) : Potentiel de repos et potentiel d’action (8 pts) + Régulation hormonale de la glycémie (12 pts).',
    exercises: [
      {
        id: 's1-svt25-p1',
        partLabel: 'Partie I — Maîtrise des connaissances',
        title: 'Genèse et propagation du potentiel d’action',
        points: 8,
        questions: [
          { text: 'Expliquer l’origine ionique du potentiel de repos ($-70\\text{ mV}$) et les mouvements d’ions $\\text{Na}^+$ et $\\text{K}^+$ lors de la dépolarisation et de la repolarisation.', bareme: '8 pts' }
        ],
        solutionSteps: [
          '1. Potentiel de repos ($-70\\text{ mV}$) maintenu par la répartition inégale des ions et la pompe $\\text{Na}^+/\\text{K}^+$ ATPase. Dépolarisation : ouverture des canaux $\\text{Na}^+$ voltage-dépendants (entrée massive de $\\text{Na}^+$ jusqu’à $+30\\text{ mV}$). Repolarisation : fermeture des canaux $\\text{Na}^+$ et ouverture des canaux $\\text{K}^+$ (sortie de $\\text{K}^+$).'
        ],
        synthesisBox: 'Entrée de Na⁺ = dépolarisation · Sortie de K⁺ = repolarisation · Pompe Na⁺/K⁺ = retour au repos.'
      },
      {
        id: 's1-svt25-p2',
        partLabel: 'Partie II — Compétences méthodologiques',
        title: 'Expériences d’ablation et de greffe du pancréas',
        points: 12,
        documents: [
          {
            label: 'Document 1',
            title: 'Effets de la pancréatectomie et de la greffe pancréatique chez le chien',
            dataTable: {
              headers: ['Expérience', 'Glycémie (g/L)', 'Conclusion'],
              rows: [
                ['Animal témoin', '1,0', 'Normoglycémie'],
                ['Ablation totale du pancréas', '3,5 (hyperglycémie)', 'Rôle hypoglycémiant du pancréas'],
                ['Greffe d’un pancréas relié au sang uniquement', '1,0 (retour normal)', 'Action par voie hormonale (sanguine)']
              ]
            }
          }
        ],
        questions: [
          { text: 'Analyser ces trois résultats expérimentaux pour démontrer le caractère endocrine du pancréas dans la régulation glycémique.', bareme: '12 pts' }
        ],
        docInterpretation: 'La pancréatectomie provoque un diabète sévère, immédiatement corrigé par un pancréas greffé relié uniquement à la circulation sanguine (sans connexion nerveuse), prouvant une régulation hormonale via l’insuline.',
        solutionSteps: [
          '1. L’ablation provoque une hyperglycémie (3,5 g/L) : le pancréas est indispensable pour abaisser la glycémie.',
          '2. La greffe vasculaire (sans nerfs) rétablit une glycémie normale (1,0 g/L) : le pancréas agit par voie sanguine en sécrétant une hormone hypoglycémiante (l’insuline).'
        ],
        synthesisBox: 'Pancréas endocrine → Insuline dans le sang → Maintien de la glycémie à ~1 g/L.'
      }
    ]
  }),
  makeS1Svt({
    year: 2024,
    description: 'Épreuve complète BAC S1 SVT (2h · Coef 2) : Immunité humorale vs cellulaire (8 pts) + Analyse d’un croisement monohybride (12 pts).',
    exercises: [
      {
        id: 's1-svt24-p1',
        partLabel: 'Partie I — Maîtrise des connaissances',
        title: 'Comparaison RIMH et RIMC',
        points: 8,
        questions: [{ text: 'Comparer la réponse immunitaire à médiation humorale (RIMH) et à médiation cellulaire (RIMC) : cellules effectrices, cibles et mode d’action.', bareme: '8 pts' }],
        solutionSteps: ['1. RIMH : LB → plasmocytes → anticorps circulants neutralisant les antigènes extracellulaires (bactéries, toxines) par complexes immuns phagocytés. RIMC : LT8 → LT cytotoxiques lysant les cellules infectées par un virus ou cancéreuses (perforine).'],
        synthesisBox: 'RIMH = anticorps (milieu extracellulaire) · RIMC = LTc (cellules infectées).'
      },
      {
        id: 's1-svt24-p2',
        partLabel: 'Partie II — Compétences méthodologiques',
        title: 'Monohybridisme avec dominance complète et codominance',
        points: 12,
        documents: [{ label: 'Document 1', title: 'Croisement de deux lignées pures de belles-de-nuit (fleurs rouges × fleurs blanches)', text: 'En F1, 100 % des plantes ont des fleurs roses. L’autofécondation de F1 donne en F2 : 25 % rouges, 50 % roses et 25 % blanches.' }],
        questions: [{ text: 'Interpréter les résultats de F1 et F2 à l’aide d’un échiquier de croisement.', bareme: '12 pts' }],
        docInterpretation: 'L’apparition d’un phénotype intermédiaire rose en F1 et les proportions 1/4 : 1/2 : 1/4 en F2 traduisent une absence de dominance (codominance) pour un gène à deux allèles R et B.',
        solutionSteps: ['1. F1 homogène $[RB]$ (rose) : les deux allèles sont codominants. F2 : $\\frac{1}{4}\\,R//R$ (rouge), $\\frac{1}{2}\\,R//B$ (rose), $\\frac{1}{4}\\,B//B$ (blanc).'],
        synthesisBox: 'Codominance : F2 donne 25 % – 50 % – 25 %.'
      }
    ]
  }),
  makeS1Svt({
    year: 2023,
    description: 'Épreuve complète BAC S1 SVT (2h · Coef 2) : Activité synaptique (8 pts) + Étude de l’immunité spécifique sur souris (12 pts).',
    exercises: [
      {
        id: 's1-svt23-p1',
        partLabel: 'Partie I — Maîtrise des connaissances',
        title: 'Synapse excitatrice (PPSE) vs synapse inhibitrice (PPSI)',
        points: 8,
        questions: [{ text: 'Distinguer un PPSE d’un PPSI et expliquer le rôle intégrateur du neurone postsynaptique (sommations spatiale et temporelle).', bareme: '8 pts' }],
        solutionSteps: ['1. PPSE : dépolarisation (entrée de $\\text{Na}^+$) rapprochant du seuil ; PPSI : hyperpolarisation (entrée de $\\text{Cl}^-$ ou sortie de $\\text{K}^+$) éloignant du seuil. Le neurone réalise la somme algébrique des PPSE et PPSI reçus simultanément (sommation spatiale) ou successivement (sommation temporelle).'],
        synthesisBox: 'Neurone = intégrateur qui déclenche un PA si la somme PPSE + PPSI atteint le seuil.'
      },
      {
        id: 's1-svt23-p2',
        partLabel: 'Partie II — Compétences méthodologiques',
        title: 'Transfert d’immunité (Sérum vs Lymphocytes)',
        points: 12,
        documents: [{ label: 'Document 1', title: 'Protection contre le bacille de Koch (tuberculose)', dataTable: { headers: ['Lot', 'Transfert depuis souris immunisée', 'Résultat après injection BK'], rows: [['Lot 1', 'Sérum seul', 'Mort (non protégé)'], ['Lot 2', 'Lymphocytes T vivants', 'Survie (protégé)']] } }],
        questions: [{ text: 'Déduire de ces résultats la nature de la réponse immunitaire mise en jeu contre la tuberculose.', bareme: '12 pts' }],
        docInterpretation: 'Seul le transfert de lymphocytes T (et non du sérum) confère la protection : il s’agit d’une réponse immunitaire à médiation cellulaire (RIMC).',
        solutionSteps: ['1. Le sérum (anticorps) ne protège pas, tandis que les lymphocytes T assurent la survie : l’immunité contre le bacille de Koch est à médiation cellulaire (RIMC).'],
        synthesisBox: 'Transfert par sérum = RIMH · Transfert par lymphocytes T = RIMC.'
      }
    ]
  }),
  makeS1Svt({
    year: 2022,
    description: 'Épreuve complète BAC S1 SVT (2h · Coef 2) : Reproduction humaine et fécondation (8 pts) + Régulation de la pression artérielle (12 pts).',
    exercises: [
      {
        id: 's1-svt22-p1',
        partLabel: 'Partie I — Maîtrise des connaissances',
        title: 'Étapes de la fécondation et blocage de la polyspermie',
        points: 8,
        questions: [{ text: 'Décrire les grandes étapes de la fécondation humaine (capacitation, réaction acrosomique, réaction corticale, caryogamie).', bareme: '8 pts' }],
        solutionSteps: ['1. Capacitation des spermatozoïdes → traversée de la zone pellucide (réaction acrosomique) → fusion membranaire → réaction corticale empêchant la polyspermie → achèvement de la méiose II de l’ovocyte → fusion des pronucléi (caryogamie) rétablissant la diploïdie ($2n = 46$).'],
        synthesisBox: 'Fécondation = monospermie assurée par réaction corticale + retour à $2n = 46$ chromosomes.'
      },
      {
        id: 's1-svt22-p2',
        partLabel: 'Partie II — Compétences méthodologiques',
        title: 'Action des nerfs sympathique et parasympathique sur le cœur',
        points: 12,
        documents: [{ label: 'Document 1', title: 'Effet de la section et de la stimulation des nerfs cardiaques', dataTable: { headers: ['Manipulation', 'Fréquence cardiaque (bat/min)'], rows: [['Repos normal', '70'], ['Section des deux nerfs X (parasympathique)', '120 (tachycardie)'], ['Stimulation du nerf X', '40 (bradycardie)']] } }],
        questions: [{ text: 'Interpréter ces résultats et conclure sur le rôle permanent du nerf X au repos.', bareme: '12 pts' }],
        docInterpretation: 'La section du nerf X accélère immédiatement le cœur (de 70 à 120 bat/min) et sa stimulation le ralentit (40 bat/min) : le nerf parasympathique X exerce un frein permanent (tonus cardio-modérateur) sur le cœur.',
        solutionSteps: ['1. Au repos, le nerf parasympathique X freine en permanence l’automatisme cardiaque (tissu nodal). Sa section lève ce frein (tachycardie) ; sa stimulation l’accentue (bradycardie).'],
        synthesisBox: 'Nerf X = cardio-modérateur permanent · Nerf sympathique = cardio-accélérateur.'
      }
    ]
  }),
  makeS1Svt({
    year: 2021,
    description: 'Épreuve complète BAC S1 SVT (2h · Coef 2) : Hérédité liée au sexe (8 pts) + Contraction musculaire (12 pts).',
    exercises: [
      {
        id: 's1-svt21-p1',
        partLabel: 'Partie I — Maîtrise des connaissances',
        title: 'Hérédité récessive liée au chromosome X (Daltonisme / Hémophilie)',
        points: 8,
        questions: [{ text: 'Expliquer pourquoi les maladies récessives liées au chromosome X touchent beaucoup plus fréquemment les garçons que les filles.', bareme: '8 pts' }],
        solutionSteps: ['1. Un garçon ($XY$) est hémizygote : un seul allèle récessif $X^m$ transmis par sa mère conductrice ($X^N X^m$) suffit pour qu’il soit malade. Une fille ($XX$) doit hériter de deux allèles $X^m$ (père malade ET mère conductrice ou malade).'],
        synthesisBox: 'Hérédité récessive liée à X : garçons atteints dès 1 allèle $X^m$, père malade ne transmet jamais à ses fils.'
      },
      {
        id: 's1-svt21-p2',
        partLabel: 'Partie II — Compétences méthodologiques',
        title: 'Rôle de l’ATP et des ions Ca²⁺ dans la contraction de fibres musculaires',
        points: 12,
        documents: [{ label: 'Document 1', title: 'Tension développée par une myofibrille isolée', dataTable: { headers: ['Milieu expérimental', 'Contraction observée'], rows: [['Milieu sans ATP + Ca²⁺', 'Aucune contraction'], ['Milieu avec ATP + chélateur de Ca²⁺', 'Aucune contraction'], ['Milieu avec ATP + Ca²⁺', 'Contraction maximale']] } }],
        questions: [{ text: 'Conclure sur les conditions biochimiques indispensables à la contraction musculaire.', bareme: '12 pts' }],
        docInterpretation: 'Ni l’ATP seul ni le $\\text{Ca}^{2+}$ seul ne suffisent : leur présence simultanée est strictement indispensable au glissement des myofilaments.',
        solutionSteps: ['1. Les ions $\\text{Ca}^{2+}$ démasquent les sites de liaison sur l’actine et l’hydrolyse de l’ATP fournit l’énergie mécanique aux têtes de myosine.'],
        synthesisBox: 'Contraction musculaire = présence simultanée d’ATP et d’ions Ca²⁺.'
      }
    ]
  }),
  makeS1Svt({
    year: 2020,
    description: 'Épreuve complète BAC S1 SVT (2h · Coef 2) : Automatisme cardiaque (8 pts) + Vitesse de conduction nerveuse (12 pts).',
    exercises: [
      {
        id: 's1-svt20-p1',
        partLabel: 'Partie I — Maîtrise des connaissances',
        title: 'Tissu nodal et automatisme cardiaque',
        points: 8,
        questions: [{ text: 'Citer dans l’ordre les structures du tissu nodal qui assurent la naissance et la propagation de l’onde de contraction cardiaque.', bareme: '8 pts' }],
        solutionSteps: ['1. Nœud sinusal (pacemaker dans l’oreillette droite) → Nœud septal (auriculo-ventriculaire) → Faisceau de His → Réseau de Purkinje (ventricules).'],
        synthesisBox: 'Nœud sinusal → Nœud septal → Faisceau de His → Réseau de Purkinje.'
      },
      {
        id: 's1-svt20-p2',
        partLabel: 'Partie II — Compétences méthodologiques',
        title: 'Facteurs influençant la vitesse de conduction d’une fibre nerveuse',
        points: 12,
        documents: [{ label: 'Document 1', title: 'Comparaison de deux fibres nerveuses', dataTable: { headers: ['Type de fibre', 'Diamètre (µm)', 'Gaine de myéline', 'Vitesse (m/s)'], rows: [['Fibre A (myélinisée)', '15', 'Oui (nœuds de Ranvier)', '90'], ['Fibre B (amyélinique)', '15', 'Non', '5']] } }],
        questions: [{ text: 'Expliquer pourquoi la fibre A conduit l’influx 18 fois plus vite que la fibre B à diamètre égal.', bareme: '12 pts' }],
        docInterpretation: 'La gaine de myéline isolante impose une conduction saltatoire de nœud de Ranvier en nœud de Ranvier, beaucoup plus rapide que la conduction continue de proche en proche.',
        solutionSteps: ['1. Sur la fibre myélinisée A, la conduction est saltatoire (sauts d’un nœud de Ranvier au suivant), atteignant 90 m/s contre 5 m/s en conduction continue sur la fibre B.'],
        synthesisBox: 'Myéline = conduction saltatoire rapide · Gros diamètre = vitesse accrue.'
      }
    ]
  })
];
