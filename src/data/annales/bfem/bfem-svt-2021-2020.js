/**
 * Annales complètes BFEM 3ème — SVT (Sessions 2021, 2020 · Sénégal)
 * Format : svt | Durée : 1 h 30 | Coef : 2 | Partie I (Maîtrise des connaissances · 8 pts) + Partie II (Compétences méthodologiques · 12 pts)
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

const EARTH_LAYERS_2021_SVG = `
<svg viewBox="0 0 340 205" width="340" height="205" role="img" aria-label="Coupe schématique de la structure interne de la Terre" class="ar-svg-figure">
  <!-- Secteur terrestre -->
  <path d="M 170,188 L 48,54 A 180,180 0 0,1 292,54 Z" fill="#E2E8F0" stroke="#0D244D" stroke-width="2" />
  <!-- Manteau -->
  <path d="M 170,188 L 58,65 A 165,165 0 0,1 282,65 Z" fill="#FDE68A" stroke="#D97706" stroke-width="1.5" />
  <!-- Noyau externe -->
  <path d="M 170,188 L 106,118 A 95,95 0 0,1 234,118 Z" fill="#FCA5A5" stroke="#B91C1C" stroke-width="1.5" />
  <!-- Noyau interne -->
  <path d="M 170,188 L 143,158 A 40,40 0 0,1 197,158 Z" fill="#DC2626" stroke="#7F1D1D" stroke-width="1.5" />
  <text x="170" y="34" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0D244D">Croûte (0–30 km) · Moho</text>
  <text x="170" y="88" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#92400E">Manteau (solide · jusqu'à 2 900 km)</text>
  <text x="170" y="138" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#7F1D1D">Noyau externe (liquide)</text>
  <text x="170" y="176" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#FFFFFF">Graine</text>
  <text x="170" y="201" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="600" fill="#334155">Discontinuité de Gutenberg à 2 900 km (disparition des ondes S)</text>
</svg>
`;

export const BFEM_SVT_2021 = {
  id: 'bfem-svt-2021-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2021,
  coefficient: 2,
  durationMinutes: 90,
  durationLabel: '1 h 30',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — SVT · Session 2021',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète de SVT sur 20 points : Partie I (Infections microbiennes, asepsie, antisepsie et antibiotiques) et Partie II (Ondes sismiques et structure interne du globe avec schéma SVG).',
  exercises: [
    {
      id: 'bfem-svt-21-p1',
      partLabel: 'Partie I — Maîtrise des connaissances',
      title: 'Lutte contre les infections microbiennes',
      points: 8,
      questions: [
        { text: 'Définir l’asepsie et l’antisepsie en donnant un exemple concret pour chacune.', bareme: '3 pts' },
        { text: 'Expliquer sur quel type de microbes agissent les antibiotiques et pourquoi ils sont inefficaces contre la grippe.', bareme: '2,5 pts' },
        { text: 'Définir un antibiogramme et préciser son utilité pour le médecin.', bareme: '2,5 pts' }
      ],
      solutionSteps: [
        '1. Asepsie : ensemble des méthodes préventives empêchant l’introduction des microbes dans l’organisme ou sur le matériel (ex. stérilisation des instruments chirurgicaux, port de gants stériles). Antisepsie : destruction des microbes déjà présents sur une plaie ou la peau à l’aide d’un antiseptique (ex. application de Bétadine ou d’alcool sur une coupure).',
        '2. Les antibiotiques agissent uniquement contre les bactéries (ils les tuent ou bloquent leur multiplication). La grippe étant causée par un virus, les antibiotiques sont totalement inefficaces contre elle.',
        '3. Un antibiogramme est un test de laboratoire qui mesure la sensibilité d’une souche bactérienne à différents antibiotiques (auréole d’inhibition), permettant au médecin de prescrire l’antibiotique le plus efficace.'
      ],
      synthesisBox:
        'Asepsie (prévenir la contamination) · Antisepsie (désinfecter une plaie) · Antibiotiques (bactéries uniquement, jamais les virus).'
    },
    {
      id: 'bfem-svt-21-p2',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Ondes sismiques et structure interne du globe terrestre',
      points: 12,
      intro: 'L’étude de la propagation des ondes sismiques P (primaires) et S (secondaires) permet aux géophysiciens de connaître les couches internes de la Terre.',
      documents: [
        {
          label: 'Document 1',
          title: 'Vitesse des ondes P et S en fonction de la profondeur',
          dataTable: {
            headers: ['Profondeur (km)', '0–30 km', '100 km', '2 800 km', '3 000 km', '5 200 km'],
            rows: [
              ['Vitesse ondes P (km/s)', '6,5', '8,1', '13,6', '8,1', '11,2'],
              ['Vitesse ondes S (km/s)', '3,8', '4,5', '7,2', '0 (disparaissent)', '3,5 (réapparaissent)']
            ]
          },
          source: 'Données géophysiques adaptées — Programme SVT 3ème'
        },
        {
          label: 'Document 2',
          title: 'Structure interne schématique de la Terre',
          figureSvg: EARTH_LAYERS_2021_SVG,
          figureCaption: 'Coupe schématique montrant la croûte, le manteau, le noyau externe liquide et la graine solide.'
        }
      ],
      questions: [
        { text: 'Rappeler la propriété des ondes S vis-à-vis des milieux liquides.', bareme: '2 pts' },
        { text: 'À partir du Document 1, expliquer ce que révèle la brusque disparition des ondes S à 2 900 km de profondeur (discontinuité de Gutenberg).', bareme: '4 pts' },
        { text: 'Que signifie l’augmentation brutale de la vitesse des ondes P de $6,5$ à $8,1\\text{ km/s}$ vers $30\\text{ km}$ de profondeur ?', bareme: '3 pts' },
        { text: 'Nommer les quatre grandes enveloppes concentriques de la Terre de la surface vers le centre en précisant leur état physique.', bareme: '3 pts' }
      ],
      docInterpretation:
        'Les ondes P traversent les solides et les liquides, tandis que les ondes S ne se propagent que dans les solides. Leur disparition totale entre 2 900 km et 5 100 km prouve que le noyau externe est liquide.',
      solutionSteps: [
        '1. Les ondes S (transversales) ne se propagent que dans les milieux solides et sont arrêtées par les milieux liquides.',
        '2. À 2 900 km (discontinuité de Gutenberg), la chute de vitesse des ondes P et la disparition complète des ondes S prouvent le passage du manteau solide au noyau externe liquide.',
        '3. Vers 30 km (discontinuité de Mohorovičić ou Moho), le saut de vitesse traduit un changement de nature des roches entre la croûte terrestre et le manteau supérieur plus dense.',
        '4. De la surface au centre : (1) Croûte (solide), (2) Manteau (solide, avec asthénosphère ductile), (3) Noyau externe (liquide), (4) Noyau interne ou graine (solide).'
      ],
      synthesisBox:
        'Les variations brutales de vitesse des ondes P et S révèlent les discontinuités internes (Moho à 30 km, Gutenberg à 2 900 km, Lehmann à 5 100 km).'
    }
  ]
};

export const BFEM_SVT_2020 = {
  id: 'bfem-svt-2020-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2020,
  coefficient: 2,
  durationMinutes: 90,
  durationLabel: '1 h 30',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — SVT · Session 2020',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète de SVT sur 20 points : Partie I (Groupes sanguins ABO/Rhésus et transfusion sanguine) et Partie II (Métamorphisme et cycle des roches).',
  exercises: [
    {
      id: 'bfem-svt-20-p1',
      partLabel: 'Partie I — Maîtrise des connaissances',
      title: 'Groupes sanguins et règles de la transfusion sanguine',
      points: 8,
      questions: [
        { text: 'Compléter les caractéristiques des quatre groupes du système ABO (antigènes sur les hématies et anticorps dans le plasma).', bareme: '3 pts' },
        { text: 'Expliquer quel accident grave se produit lors d’une transfusion incompatible.', bareme: '2,5 pts' },
        { text: 'Pourquoi qualifie-t-on le groupe O de « donneur universel » et le groupe AB de « receveur universel » dans le système ABO ?', bareme: '2,5 pts' }
      ],
      solutionTable: {
        headers: ['Groupe sanguin', 'Antigène(s) sur les hématies', 'Anticorps dans le plasma'],
        rows: [
          ['A', 'Antigène A', 'Anti-B'],
          ['B', 'Antigène B', 'Anti-A'],
          ['AB', 'Antigènes A et B', 'Aucun'],
          ['O', 'Aucun', 'Anti-A et Anti-B']
        ]
      },
      solutionSteps: [
        '1. Voir tableau complet ci-dessus.',
        '2. En cas de transfusion incompatible, les anticorps du receveur se fixent sur les antigènes des hématies du donneur : cela provoque une agglutination (formation de caillots qui obstruent les vaisseaux) suivie d’une hémolyse pouvant être mortelle.',
        '3. Les hématies du groupe O ne portent aucun antigène A ou B (elles ne sont agglutinées par aucun receveur) ; le plasma du groupe AB ne possède aucun anticorps anti-A ou anti-B (il peut recevoir de tous les groupes ABO).'
      ],
      synthesisBox:
        'Règle d’or de transfusion : les antigènes des hématies du donneur ne doivent jamais rencontrer les anticorps correspondants du receveur.'
    },
    {
      id: 'bfem-svt-20-p2',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Le métamorphisme et la transformation des roches en profondeur',
      points: 12,
      intro: 'Dans les chaînes de montagnes anciennes comme les formations géologiques du Sénégal oriental (Kédougou), on observe le passage progressif d’une roche argileuse au schiste, puis au micaschiste et enfin au gneiss.',
      documents: [
        {
          label: 'Document 1',
          title: 'Évolution minéralogique et structurale d’une argile enfouie en profondeur',
          dataTable: {
            headers: ['Roche', 'Profondeur indicative', 'Température', 'Structure observée'],
            rows: [
              ['Argile (roche mère)', '0 à 2 km', '< 150 °C', 'Roche sédimentaire meuble, litée'],
              ['Schiste', '5 à 10 km', '200 – 350 °C', 'Schistosité (feuillets fins)'],
              ['Micaschiste', '12 à 18 km', '400 – 550 °C', 'Foliation riche en micas brillants'],
              ['Gneiss', '20 à 25 km', '600 – 700 °C', 'Foliation en bandes claires et sombres']
            ]
          },
          source: 'Adaptation pédagogique — Programme officiel SVT 3ème (Sénégal)'
        }
      ],
      questions: [
        { text: 'Identifier les deux facteurs physiques majeurs qui augmentent avec la profondeur dans le Document 1.', bareme: '2,5 pts' },
        { text: 'Définir le métamorphisme et expliquer pourquoi ces transformations se font à l’état solide.', bareme: '3,5 pts' },
        { text: 'Décrire l’évolution de la structure de la roche depuis l’argile jusqu’au gneiss.', bareme: '3 pts' },
        { text: 'Que se passe-t-il si la température dépasse $750\\,^\\circ\\text{C}$ ? Quelle grande famille de roches obtient-on après refroidissement ?', bareme: '3 pts' }
      ],
      docInterpretation:
        'L’enfouissement soumet l’argile à une hausse simultanée de pression (liée à la profondeur) et de température (de 150 °C à 700 °C), provoquant une recristallisation à l’état solide et l’apparition d’une schistosité puis d’une foliation.',
      solutionSteps: [
        '1. Les deux facteurs sont la pression (qui croît avec la profondeur) et la température.',
        '2. Le métamorphisme est l’ensemble des transformations minéralogiques et structurales subies par une roche préexistante à l’état solide sous l’effet d’une augmentation de pression et/ou de température.',
        '3. On passe d’une argile meuble à un schiste feuilleté (schistosité), puis au micaschiste et au gneiss à structure foliée (alternance de lits clairs de quartz/feldspath et de lits sombres de micas).',
        '4. Au-delà de $750\\,^\\circ\\text{C}$, la roche entre en fusion partielle puis totale (anatexie) pour donner un magma : son refroidissement produira des roches magmatiques (comme le granite).'
      ],
      synthesisBox:
        'Cycle des roches : Argile (sédimentaire) —[P, T à l’état solide]→ Schiste → Micaschiste → Gneiss (métamorphiques) —[Fusion > 750 °C]→ Magma → Granite (magmatique).'
    }
  ]
};
