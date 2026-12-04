/**
 * Bibliothèque de schémas pédagogiques SVG originaux pour Daraji.
 * Thème Indigo (#1E1B4B), Violet (#4C3DB5 / #EDE9FE) et Corail (#C94635 / #FDECE9).
 */

import { escapeHtml } from '../utils/dom.js';

const DIAGRAMS = {
  placeValue: {
    caption: 'Tableau de numération décimale : partie entière, virgule et rangs décimaux',
    svg: `<svg viewBox="0 0 640 150" role="img" aria-label="Tableau de numération décimale">
      <rect x="10" y="12" width="620" height="126" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <rect x="10" y="12" width="260" height="36" rx="10" fill="#EDE9FE"/>
      <rect x="270" y="12" width="60" height="126" fill="#FDECE9"/>
      <rect x="330" y="12" width="300" height="36" rx="10" fill="#EAE6F7"/>
      <text x="140" y="35" text-anchor="middle" font-size="13" font-weight="700" fill="#1E1B4B">PARTIE ENTIÈRE</text>
      <text x="300" y="35" text-anchor="middle" font-size="13" font-weight="800" fill="#992A1E">Virgule</text>
      <text x="480" y="35" text-anchor="middle" font-size="13" font-weight="700" fill="#1E1B4B">PARTIE DÉCIMALE</text>
      <line x1="95" y1="48" x2="95" y2="138" stroke="#EAE6F7" stroke-width="1.5"/>
      <line x1="185" y1="48" x2="185" y2="138" stroke="#EAE6F7" stroke-width="1.5"/>
      <line x1="430" y1="48" x2="430" y2="138" stroke="#EAE6F7" stroke-width="1.5"/>
      <line x1="530" y1="48" x2="530" y2="138" stroke="#EAE6F7" stroke-width="1.5"/>
      <text x="52" y="72" text-anchor="middle" font-size="11" fill="#57518F">Centaines</text>
      <text x="140" y="72" text-anchor="middle" font-size="11" fill="#57518F">Dizaines</text>
      <text x="228" y="72" text-anchor="middle" font-size="11" fill="#57518F">Unités</text>
      <text x="300" y="112" text-anchor="middle" font-size="32" font-weight="800" fill="#C94635">,</text>
      <text x="380" y="72" text-anchor="middle" font-size="11" fill="#57518F">Dixièmes (1/10)</text>
      <text x="480" y="72" text-anchor="middle" font-size="11" fill="#57518F">Centièmes (1/100)</text>
      <text x="580" y="72" text-anchor="middle" font-size="11" fill="#57518F">Millièmes (1/1000)</text>
      <text x="52" y="114" text-anchor="middle" font-size="24" font-weight="800" fill="#1E1B4B">3</text>
      <text x="140" y="114" text-anchor="middle" font-size="24" font-weight="800" fill="#1E1B4B">4</text>
      <text x="228" y="114" text-anchor="middle" font-size="24" font-weight="800" fill="#1E1B4B">8</text>
      <text x="380" y="114" text-anchor="middle" font-size="24" font-weight="800" fill="#4C3DB5">2</text>
      <text x="480" y="114" text-anchor="middle" font-size="24" font-weight="800" fill="#4C3DB5">5</text>
      <text x="580" y="114" text-anchor="middle" font-size="24" font-weight="800" fill="#4C3DB5">7</text>
    </svg>`
  },
  additionSchema: {
    caption: 'Addition posée : alignement vertical des virgules et des rangs',
    svg: `<svg viewBox="0 0 560 155" role="img" aria-label="Addition posée avec alignement des virgules">
      <rect x="15" y="10" width="530" height="135" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <rect x="148" y="20" width="22" height="112" rx="4" fill="#FDECE9"/>
      <text x="160" y="52" text-anchor="middle" font-size="22" font-weight="800" fill="#C94635">,</text>
      <text x="160" y="84" text-anchor="middle" font-size="22" font-weight="800" fill="#C94635">,</text>
      <text x="160" y="122" text-anchor="middle" font-size="22" font-weight="800" fill="#C94635">,</text>
      <text x="135" y="52" text-anchor="end" font-size="20" font-weight="700" fill="#1E1B4B">1</text>
      <text x="188" y="52" text-anchor="middle" font-size="20" font-weight="700" fill="#1E1B4B">3</text>
      <text x="218" y="52" text-anchor="middle" font-size="20" font-weight="700" fill="#1E1B4B">5</text>
      <text x="95" y="84" text-anchor="middle" font-size="20" font-weight="800" fill="#4C3DB5">+</text>
      <text x="135" y="84" text-anchor="end" font-size="20" font-weight="700" fill="#1E1B4B">4</text>
      <text x="188" y="84" text-anchor="middle" font-size="20" font-weight="700" fill="#1E1B4B">8</text>
      <text x="218" y="84" text-anchor="middle" font-size="20" font-weight="700" fill="#7E6FE0">0</text>
      <line x1="82" y1="96" x2="238" y2="96" stroke="#1E1B4B" stroke-width="2.5"/>
      <text x="135" y="122" text-anchor="end" font-size="20" font-weight="800" fill="#1E1B4B">6</text>
      <text x="188" y="122" text-anchor="middle" font-size="20" font-weight="800" fill="#1E1B4B">1</text>
      <text x="218" y="122" text-anchor="middle" font-size="20" font-weight="800" fill="#1E1B4B">5</text>
      <text x="130" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#C94635">+1 retenue</text>
      <rect x="275" y="28" width="245" height="98" rx="10" fill="#F6F4FB" stroke="#D8D2EE"/>
      <text x="292" y="56" font-size="13" font-weight="700" fill="#1E1B4B">1. Aligner les virgules</text>
      <text x="292" y="80" font-size="13" fill="#312C6E">2. Compléter 4,8 → 4,80</text>
      <text x="292" y="104" font-size="13" fill="#312C6E">3. Additionner de droite à gauche</text>
    </svg>`
  },
  subtractionSchema: {
    caption: 'Soustraction posée et contrôle par l’addition',
    svg: `<svg viewBox="0 0 560 150" role="img" aria-label="Soustraction posée 20,00 - 6,75">
      <rect x="15" y="10" width="530" height="130" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <text x="135" y="50" text-anchor="end" font-size="20" font-weight="700" fill="#1E1B4B">20,</text>
      <text x="155" y="50" font-size="20" font-weight="700" fill="#4C3DB5">00</text>
      <text x="80" y="82" font-size="20" font-weight="800" fill="#C94635">−</text>
      <text x="135" y="82" text-anchor="end" font-size="20" font-weight="700" fill="#1E1B4B">6,</text>
      <text x="155" y="82" font-size="20" font-weight="700" fill="#1E1B4B">75</text>
      <line x1="72" y1="94" x2="195" y2="94" stroke="#1E1B4B" stroke-width="2.5"/>
      <text x="135" y="120" text-anchor="end" font-size="20" font-weight="800" fill="#1E1B4B">13,</text>
      <text x="155" y="120" font-size="20" font-weight="800" fill="#1E1B4B">25</text>
      <path d="M 215 75 L 265 75" stroke="#4C3DB5" stroke-width="2.5" marker-end="url(#arr)"/>
      <rect x="275" y="26" width="245" height="96" rx="10" fill="#FDECE9" stroke="#EE6F5D"/>
      <text x="292" y="56" font-size="13" font-weight="700" fill="#992A1E">Vérification obligatoire :</text>
      <text x="292" y="82" font-size="15" font-weight="700" fill="#1E1B4B">13,25 + 6,75 = 20,00</text>
      <text x="292" y="106" font-size="12" fill="#312C6E">Dans D, a − b existe si a ≥ b</text>
    </svg>`
  },
  numberLineCompare: {
    caption: 'Comparer, encadrer et intercaler sur une droite graduée',
    svg: `<svg viewBox="0 0 600 130" role="img" aria-label="Droite graduée entre 6,4 et 6,5">
      <rect x="10" y="10" width="580" height="110" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <line x1="50" y1="70" x2="550" y2="70" stroke="#1E1B4B" stroke-width="3"/>
      <polygon points="550,64 564,70 550,76" fill="#1E1B4B"/>
      <line x1="90" y1="54" x2="90" y2="86" stroke="#4C3DB5" stroke-width="3"/>
      <line x1="500" y1="54" x2="500" y2="86" stroke="#4C3DB5" stroke-width="3"/>
      <circle cx="295" cy="70" r="6" fill="#C94635"/>
      <text x="90" y="44" text-anchor="middle" font-size="14" font-weight="800" fill="#4C3DB5">6,4 (= 6,40)</text>
      <text x="295" y="44" text-anchor="middle" font-size="14" font-weight="800" fill="#C94635">6,45 (intercalé)</text>
      <text x="500" y="44" text-anchor="middle" font-size="14" font-weight="800" fill="#4C3DB5">6,5 (= 6,50)</text>
      <text x="295" y="106" text-anchor="middle" font-size="12" fill="#57518F">6,40 &lt; 6,45 &lt; 6,50 : on peut toujours intercaler un nombre décimal</text>
    </svg>`
  },
  relativesLine: {
    caption: 'Droite graduée des nombres décimaux relatifs : négatifs à gauche, positifs à droite',
    svg: `<svg viewBox="0 0 600 130" role="img" aria-label="Droite graduée des nombres relatifs">
      <rect x="10" y="10" width="580" height="110" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <line x1="40" y1="68" x2="555" y2="68" stroke="#1E1B4B" stroke-width="3"/>
      <polygon points="555,62 568,68 555,74" fill="#1E1B4B"/>
      <circle cx="140" cy="68" r="5" fill="#C94635"/>
      <circle cx="300" cy="68" r="6" fill="#1E1B4B"/>
      <circle cx="460" cy="68" r="5" fill="#4C3DB5"/>
      <text x="140" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#C94635">−3,5</text>
      <text x="300" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#1E1B4B">0 (origine)</text>
      <text x="460" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#4C3DB5">+3,5 (opposé)</text>
      <text x="140" y="102" text-anchor="middle" font-size="12" fill="#992A1E">Nombres négatifs (&lt; 0)</text>
      <text x="460" y="102" text-anchor="middle" font-size="12" fill="#4C3DB5">Nombres positifs (&gt; 0)</text>
    </svg>`
  },
  cartesianGrid: {
    caption: 'Repère orthogonal du plan : abscisse (horizontal) et ordonnée (vertical)',
    svg: `<svg viewBox="0 0 560 190" role="img" aria-label="Repère orthogonal du plan">
      <rect x="10" y="10" width="540" height="170" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <line x1="60" y1="115" x2="360" y2="115" stroke="#1E1B4B" stroke-width="2.5"/>
      <line x1="180" y1="25" x2="180" y2="165" stroke="#1E1B4B" stroke-width="2.5"/>
      <line x1="270" y1="55" x2="270" y2="115" stroke="#4C3DB5" stroke-dasharray="4 4" stroke-width="2"/>
      <line x1="180" y1="55" x2="270" y2="55" stroke="#C94635" stroke-dasharray="4 4" stroke-width="2"/>
      <circle cx="270" cy="55" r="6" fill="#C94635"/>
      <text x="282" y="52" font-size="14" font-weight="800" fill="#C94635">M(3 ; 2)</text>
      <text x="170" y="132" text-anchor="end" font-size="12" font-weight="700" fill="#1E1B4B">O(0;0)</text>
      <text x="355" y="133" font-size="12" font-weight="700" fill="#4C3DB5">Abscisses (x)</text>
      <text x="188" y="34" font-size="12" font-weight="700" fill="#C94635">Ordonnées (y)</text>
      <rect x="385" y="36" width="145" height="92" rx="10" fill="#F6F4FB" stroke="#D8D2EE"/>
      <text x="400" y="64" font-size="13" font-weight="700" fill="#1E1B4B">Ordre fixe :</text>
      <text x="400" y="88" font-size="13" fill="#4C3DB5">1er : abscisse</text>
      <text x="400" y="110" font-size="13" fill="#C94635">2e : ordonnée</text>
    </svg>`
  },
  geomNotations: {
    caption: 'Droite (AB), demi-droite [AB), segment [AB] et milieu I',
    svg: `<svg viewBox="0 0 600 150" role="img" aria-label="Notations géométriques">
      <rect x="10" y="10" width="580" height="130" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <line x1="40" y1="42" x2="250" y2="42" stroke="#4C3DB5" stroke-width="2.5"/>
      <circle cx="100" cy="42" r="4" fill="#1E1B4B"/><circle cx="190" cy="42" r="4" fill="#1E1B4B"/>
      <text x="100" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#1E1B4B">A</text>
      <text x="190" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#1E1B4B">B</text>
      <text x="275" y="46" font-size="13" font-weight="700" fill="#4C3DB5">(AB) : droite illimitée</text>
      <line x1="100" y1="80" x2="250" y2="80" stroke="#C94635" stroke-width="2.5"/>
      <circle cx="100" cy="80" r="4" fill="#1E1B4B"/><circle cx="190" cy="80" r="4" fill="#1E1B4B"/>
      <text x="275" y="84" font-size="13" font-weight="700" fill="#C94635">[AB) : demi-droite d’origine A</text>
      <line x1="100" y1="118" x2="190" y2="118" stroke="#1E1B4B" stroke-width="3.5"/>
      <circle cx="100" cy="118" r="4" fill="#1E1B4B"/><circle cx="145" cy="118" r="4" fill="#C94635"/><circle cx="190" cy="118" r="4" fill="#1E1B4B"/>
      <text x="145" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#C94635">I</text>
      <text x="275" y="122" font-size="13" font-weight="700" fill="#1E1B4B">[AB] : segment, I milieu (IA = IB)</text>
    </svg>`
  },
  circleParts: {
    caption: 'Vocabulaire du cercle : centre O, rayon, diamètre, corde et arc',
    svg: `<svg viewBox="0 0 560 190" role="img" aria-label="Éléments du cercle">
      <rect x="10" y="10" width="540" height="170" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <circle cx="155" cy="95" r="66" fill="#F4F1FD" stroke="#1E1B4B" stroke-width="3"/>
      <circle cx="155" cy="95" r="4" fill="#1E1B4B"/>
      <line x1="89" y1="95" x2="221" y2="95" stroke="#C94635" stroke-width="2.5"/>
      <line x1="155" y1="95" x2="202" y2="49" stroke="#4C3DB5" stroke-width="2.5"/>
      <line x1="108" y1="50" x2="195" y2="146" stroke="#312C6E" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="155" y="86" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">O</text>
      <text x="192" y="68" font-size="12" font-weight="700" fill="#4C3DB5">R</text>
      <text x="122" y="111" font-size="12" font-weight="700" fill="#C94635">Diamètre</text>
      <rect x="265" y="26" width="265" height="138" rx="10" fill="#F6F4FB" stroke="#D8D2EE"/>
      <text x="282" y="54" font-size="13" font-weight="700" fill="#4C3DB5">• Rayon OM = R</text>
      <text x="282" y="78" font-size="13" font-weight="700" fill="#C94635">• Diamètre D = 2 × R</text>
      <text x="282" y="102" font-size="13" fill="#1E1B4B">• Corde : relie 2 points du cercle</text>
      <text x="282" y="126" font-size="13" fill="#1E1B4B">• Disque : intérieur (OM ≤ R)</text>
      <text x="282" y="150" font-size="13" font-weight="700" fill="#1E1B4B">• Périmètre : 2 × π × R</text>
    </svg>`
  },
  perpParallel: {
    caption: 'Droites perpendiculaires (⊥), parallèles (//) et médiatrice d’un segment',
    svg: `<svg viewBox="0 0 600 160" role="img" aria-label="Droites perpendiculaires et parallèles">
      <rect x="10" y="10" width="580" height="140" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <line x1="50" y1="110" x2="210" y2="110" stroke="#1E1B4B" stroke-width="2.5"/>
      <line x1="130" y1="32" x2="130" y2="132" stroke="#C94635" stroke-width="2.5"/>
      <rect x="130" y="96" width="14" height="14" fill="none" stroke="#C94635" stroke-width="2"/>
      <text x="130" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#C94635">(d1) ⊥ (d2) : angle droit 90°</text>
      <line x1="330" y1="56" x2="540" y2="56" stroke="#4C3DB5" stroke-width="2.5"/>
      <line x1="330" y1="100" x2="540" y2="100" stroke="#4C3DB5" stroke-width="2.5"/>
      <text x="435" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#4C3DB5">(a) // (b) : aucun point commun</text>
    </svg>`
  },
  symmetryAxis: {
    caption: 'Symétrie orthogonale : (d) est la médiatrice du segment [AA’]',
    svg: `<svg viewBox="0 0 560 160" role="img" aria-label="Symétrie orthogonale">
      <rect x="10" y="10" width="540" height="140" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <line x1="210" y1="22" x2="210" y2="138" stroke="#4C3DB5" stroke-width="3"/>
      <text x="218" y="34" font-size="13" font-weight="800" fill="#4C3DB5">(d)</text>
      <line x1="110" y1="80" x2="310" y2="80" stroke="#C94635" stroke-width="2" stroke-dasharray="5 4"/>
      <rect x="210" y="68" width="12" height="12" fill="none" stroke="#1E1B4B" stroke-width="1.8"/>
      <circle cx="110" cy="80" r="5" fill="#1E1B4B"/><circle cx="310" cy="80" r="5" fill="#C94635"/>
      <text x="110" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#1E1B4B">A</text>
      <text x="310" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#C94635">A’</text>
      <text x="160" y="96" text-anchor="middle" font-size="12" fill="#1E1B4B">//</text>
      <text x="260" y="96" text-anchor="middle" font-size="12" fill="#1E1B4B">//</text>
      <text x="435" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#1E1B4B">HA = HA’</text>
      <text x="435" y="98" text-anchor="middle" font-size="12" fill="#57518F">et (AA’) ⊥ (d)</text>
    </svg>`
  },
  anglesTypes: {
    caption: 'Classification des angles : aigu, droit (90°), obtus et plat (180°)',
    svg: `<svg viewBox="0 0 600 140" role="img" aria-label="Types d'angles">
      <rect x="10" y="10" width="580" height="120" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <path d="M 45 95 L 120 95 M 45 95 L 105 45" stroke="#4C3DB5" stroke-width="2.5"/>
      <text x="82" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#4C3DB5">Aigu (&lt;90°)</text>
      <path d="M 185 95 L 255 95 M 185 95 L 185 38" stroke="#C94635" stroke-width="2.5"/>
      <rect x="185" y="81" width="14" height="14" fill="none" stroke="#C94635" stroke-width="2"/>
      <text x="215" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#C94635">Droit (90°)</text>
      <path d="M 335 95 L 405 95 M 335 95 L 295 45" stroke="#1E1B4B" stroke-width="2.5"/>
      <text x="355" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#1E1B4B">Obtus (&gt;90°)</text>
      <line x1="450" y1="95" x2="560" y2="95" stroke="#4C3DB5" stroke-width="2.5"/>
      <circle cx="505" cy="95" r="3.5" fill="#C94635"/>
      <text x="505" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#4C3DB5">Plat (180°)</text>
    </svg>`
  },
  polygonsSet: {
    caption: 'Triangles et quadrilatères usuels avec codage des propriétés',
    svg: `<svg viewBox="0 0 600 150" role="img" aria-label="Polygones usuels">
      <rect x="10" y="10" width="580" height="130" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <polygon points="45,105 135,105 90,35" fill="#F4F1FD" stroke="#4C3DB5" stroke-width="2.5"/>
      <text x="90" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#4C3DB5">Triangle équilatéral</text>
      <rect x="195" y="42" width="110" height="63" fill="#FDECE9" stroke="#C94635" stroke-width="2.5"/>
      <text x="250" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#C94635">Rectangle (4 angles droits)</text>
      <polygon points="395,38 438,73 395,108 352,73" fill="#F4F1FD" stroke="#1E1B4B" stroke-width="2.5"/>
      <text x="395" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#1E1B4B">Losange (4 côtés égaux)</text>
      <rect x="490" y="42" width="63" height="63" fill="#E5F6EF" stroke="#1E6B52" stroke-width="2.5"/>
      <text x="521" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#1E6B52">Carré</text>
    </svg>`
  },
  solids3d: {
    caption: 'Solides de l’espace : cube, pavé droit et cylindre de révolution',
    svg: `<svg viewBox="0 0 600 150" role="img" aria-label="Solides de l'espace">
      <rect x="10" y="10" width="580" height="130" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <rect x="55" y="50" width="55" height="55" fill="#F4F1FD" stroke="#4C3DB5" stroke-width="2"/>
      <polygon points="55,50 80,32 135,32 110,50" fill="#EDE9FE" stroke="#4C3DB5" stroke-width="2"/>
      <polygon points="110,50 135,32 135,87 110,105" fill="#D8D2EE" stroke="#4C3DB5" stroke-width="2"/>
      <text x="95" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#4C3DB5">Cube (V = a³)</text>
      <rect x="215" y="56" width="90" height="48" fill="#FDECE9" stroke="#C94635" stroke-width="2"/>
      <polygon points="215,56 242,36 332,36 305,56" fill="#FAD7D1" stroke="#C94635" stroke-width="2"/>
      <polygon points="305,56 332,36 332,84 305,104" fill="#F5BEB5" stroke="#C94635" stroke-width="2"/>
      <text x="272" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#C94635">Pavé droit (L×l×h)</text>
      <ellipse cx="475" cy="44" rx="40" ry="12" fill="#EDE9FE" stroke="#1E1B4B" stroke-width="2"/>
      <line x1="435" y1="44" x2="435" y2="96" stroke="#1E1B4B" stroke-width="2"/>
      <line x1="515" y1="44" x2="515" y2="96" stroke="#1E1B4B" stroke-width="2"/>
      <path d="M 435 96 A 40 12 0 0 0 515 96" fill="none" stroke="#1E1B4B" stroke-width="2"/>
      <text x="475" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#1E1B4B">Cylindre (π×R²×h)</text>
    </svg>`
  },
  globeCoords: {
    caption: 'Repérage sur la sphère terrestre : Équateur, parallèles (latitude) et méridiens (longitude)',
    svg: `<svg viewBox="0 0 560 180" role="img" aria-label="Repérage sur la sphère">
      <rect x="10" y="10" width="540" height="160" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <circle cx="150" cy="90" r="64" fill="#F4F1FD" stroke="#1E1B4B" stroke-width="2.5"/>
      <ellipse cx="150" cy="90" rx="64" ry="16" fill="none" stroke="#C94635" stroke-width="2.5"/>
      <ellipse cx="150" cy="90" rx="22" ry="64" fill="none" stroke="#4C3DB5" stroke-width="2"/>
      <circle cx="132" cy="70" r="5" fill="#C94635"/>
      <text x="140" y="64" font-size="11" font-weight="800" fill="#C94635">Dakar</text>
      <text x="150" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#1E1B4B">Pôle Nord (90° N)</text>
      <rect x="255" y="30" width="275" height="120" rx="10" fill="#F6F4FB" stroke="#D8D2EE"/>
      <text x="272" y="58" font-size="13" font-weight="700" fill="#C94635">• Équateur (0°) : sépare Nord et Sud</text>
      <text x="272" y="84" font-size="13" font-weight="700" fill="#4C3DB5">• Méridien 0° : sépare Est et Ouest</text>
      <text x="272" y="110" font-size="13" fill="#1E1B4B">• Sénégal : ~12°–17° N et ~11°–17,5° O</text>
    </svg>`
  },
  commSchema: {
    caption: 'Schéma de la situation de communication (6 composantes)',
    svg: `<svg viewBox="0 0 600 135" role="img" aria-label="Schéma de communication">
      <rect x="10" y="10" width="580" height="115" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <rect x="30" y="38" width="120" height="58" rx="10" fill="#EDE9FE" stroke="#4C3DB5" stroke-width="2"/>
      <text x="90" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#4C3DB5">ÉMETTEUR</text>
      <rect x="215" y="32" width="170" height="70" rx="10" fill="#FDECE9" stroke="#C94635" stroke-width="2"/>
      <text x="300" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="#992A1E">MESSAGE</text>
      <text x="300" y="80" text-anchor="middle" font-size="11" fill="#312C6E">Canal + Code + Contexte</text>
      <rect x="450" y="38" width="120" height="58" rx="10" fill="#EAE6F7" stroke="#1E1B4B" stroke-width="2"/>
      <text x="510" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#1E1B4B">RÉCEPTEUR</text>
      <line x1="150" y1="67" x2="210" y2="67" stroke="#1E1B4B" stroke-width="2.5"/>
      <line x1="385" y1="67" x2="445" y2="67" stroke="#1E1B4B" stroke-width="2.5"/>
    </svg>`
  },
  narrativeSchema: {
    caption: 'Les 5 étapes du schéma narratif d’un récit ou d’un conte',
    svg: `<svg viewBox="0 0 620 120" role="img" aria-label="Schéma narratif en 5 étapes">
      <rect x="10" y="10" width="600" height="100" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <rect x="24" y="34" width="104" height="52" rx="8" fill="#EDE9FE"/><text x="76" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1E1B4B">1. Situat. initiale</text>
      <rect x="140" y="34" width="104" height="52" rx="8" fill="#FDECE9"/><text x="192" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#992A1E">2. Perturbation</text>
      <rect x="256" y="34" width="104" height="52" rx="8" fill="#EDE9FE"/><text x="308" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#4C3DB5">3. Péripéties</text>
      <rect x="372" y="34" width="104" height="52" rx="8" fill="#FDECE9"/><text x="424" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#992A1E">4. Résolution</text>
      <rect x="488" y="34" width="108" height="52" rx="8" fill="#E5F6EF"/><text x="542" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1E6B52">5. Situat. finale</text>
    </svg>`
  },
  foodChain: {
    caption: 'Exemple de chaîne alimentaire : le sens des flèches signifie « est mangé par »',
    svg: `<svg viewBox="0 0 600 125" role="img" aria-label="Chaîne alimentaire">
      <rect x="10" y="10" width="580" height="105" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <rect x="30" y="34" width="145" height="56" rx="10" fill="#E5F6EF" stroke="#1E6B52" stroke-width="2"/>
      <text x="102" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="#1E6B52">Herbe verte</text>
      <text x="102" y="76" text-anchor="middle" font-size="11" fill="#1E6B52">Producteur</text>
      <rect x="225" y="34" width="145" height="56" rx="10" fill="#EDE9FE" stroke="#4C3DB5" stroke-width="2"/>
      <text x="297" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="#4C3DB5">Criquet</text>
      <text x="297" y="76" text-anchor="middle" font-size="11" fill="#4C3DB5">Consommateur 1</text>
      <rect x="420" y="34" width="150" height="56" rx="10" fill="#FDECE9" stroke="#C94635" stroke-width="2"/>
      <text x="495" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="#992A1E">Margouillat</text>
      <text x="495" y="76" text-anchor="middle" font-size="11" fill="#992A1E">Consommateur 2</text>
      <line x1="175" y1="62" x2="220" y2="62" stroke="#1E1B4B" stroke-width="2.5"/>
      <line x1="370" y1="62" x2="415" y2="62" stroke="#1E1B4B" stroke-width="2.5"/>
    </svg>`
  },
  cellSchema: {
    caption: 'Comparaison schématique : cellule animale et cellule végétale',
    svg: `<svg viewBox="0 0 580 165" role="img" aria-label="Cellule animale et cellule végétale">
      <rect x="10" y="10" width="560" height="145" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <ellipse cx="145" cy="82" rx="75" ry="48" fill="#FDECE9" stroke="#C94635" stroke-width="2.5"/>
      <circle cx="145" cy="82" r="18" fill="#4C3DB5"/>
      <text x="145" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#C94635">Cellule animale (membrane souple)</text>
      <rect x="330" y="34" width="180" height="92" rx="10" fill="#E5F6EF" stroke="#1E6B52" stroke-width="4"/>
      <rect x="338" y="42" width="164" height="76" rx="6" fill="none" stroke="#4C3DB5" stroke-width="1.8"/>
      <circle cx="385" cy="78" r="15" fill="#4C3DB5"/>
      <ellipse cx="445" cy="80" rx="40" ry="24" fill="#FFFFFF" stroke="#1E6B52" stroke-dasharray="3 2"/>
      <text x="420" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#1E6B52">Cellule végétale (paroi rigide + vacuole)</text>
    </svg>`
  },
  historyTimeline: {
    caption: 'Grands repères chronologiques de la Préhistoire et de l’Antiquité (6ème)',
    svg: `<svg viewBox="0 0 600 120" role="img" aria-label="Frise chronologique">
      <rect x="10" y="10" width="580" height="100" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <rect x="28" y="44" width="175" height="32" rx="6" fill="#EDE9FE"/>
      <rect x="208" y="44" width="245" height="32" rx="6" fill="#FDECE9"/>
      <rect x="458" y="44" width="114" height="32" rx="6" fill="#EAE6F7"/>
      <text x="115" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="#4C3DB5">PRÉHISTOIRE</text>
      <text x="330" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="#C94635">ANTIQUITÉ</text>
      <text x="515" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">MOYEN ÂGE</text>
      <text x="205" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#1E1B4B">v. 3000 av. J.-C. (Écriture)</text>
      <text x="455" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#1E1B4B">476 ap. J.-C. (Chute de Rome)</text>
    </svg>`
  },
  senegalRegions: {
    caption: 'Schéma de repérage des 6 grandes régions géographiques du Sénégal (6ème)',
    svg: `<svg viewBox="0 0 600 190" role="img" aria-label="6 régions géographiques du Sénégal">
      <rect x="10" y="10" width="580" height="170" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <path d="M 110 75 Q 150 30 330 45 L 430 95 L 410 155 L 220 145 L 145 155 L 125 120 Z" fill="#F6F4FB" stroke="#1E1B4B" stroke-width="2"/>
      <rect x="130" y="122" width="125" height="12" fill="#EDE9FE" stroke="#4C3DB5"/>
      <text x="275" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#4C3DB5">4. Vallée du Sénégal</text>
      <text x="295" y="82" text-anchor="middle" font-size="11" font-weight="800" fill="#1E1B4B">3. Ferlo</text>
      <text x="190" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#C94635">1. Bassin arachidier</text>
      <circle cx="114" cy="84" r="7" fill="#C94635"/><text x="68" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#C94635">2. Dakar</text>
      <text x="190" y="150" text-anchor="middle" font-size="11" font-weight="800" fill="#1E6B52">5. Casamance</text>
      <text x="365" y="125" text-anchor="middle" font-size="11" font-weight="800" fill="#4C3DB5">6. Haut-Sénégal</text>
      <text x="495" y="55" font-size="11" font-weight="700" fill="#1E1B4B">Nord : Mauritanie</text>
      <text x="495" y="85" font-size="11" font-weight="700" fill="#1E1B4B">Est : Mali</text>
      <text x="495" y="115" font-size="11" font-weight="700" fill="#1E1B4B">Sud : Guinée / G.-Bissau</text>
      <text x="495" y="145" font-size="11" font-weight="700" fill="#4C3DB5">Ouest : Atlantique</text>
    </svg>`
  },
  waloDieri: {
    caption: 'Coupe schématique de la vallée du fleuve Sénégal : opposition Diéri / Walo',
    svg: `<svg viewBox="0 0 580 145" role="img" aria-label="Coupe Diéri et Walo">
      <rect x="10" y="10" width="560" height="125" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <path d="M 30 58 L 175 58 L 235 95 L 365 95 L 405 112 L 455 112 L 495 95 L 545 95" fill="none" stroke="#1E1B4B" stroke-width="3"/>
      <rect x="405" y="96" width="50" height="16" fill="#4C3DB5" opacity="0.35"/>
      <text x="105" y="46" text-anchor="middle" font-size="13" font-weight="800" fill="#C94635">DIÉRI (terres hautes)</text>
      <text x="105" y="78" text-anchor="middle" font-size="11" fill="#57518F">Villages + mil sous pluie</text>
      <text x="300" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="#4C3DB5">WALO (inondable)</text>
      <text x="300" y="114" text-anchor="middle" font-size="11" fill="#312C6E">Décrue + riz irrigué</text>
      <text x="430" y="86" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">Fleuve</text>
    </svg>`
  },
  centralSymmetry: {
    caption: 'Symétrie centrale de centre O : O est le milieu du segment [AA’]',
    svg: `<svg viewBox="0 0 560 150" role="img" aria-label="Symétrie centrale de centre O">
      <rect x="10" y="10" width="540" height="130" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <line x1="95" y1="108" x2="345" y2="42" stroke="#4C3DB5" stroke-width="2.5" stroke-dasharray="5 4"/>
      <circle cx="95" cy="108" r="5" fill="#1E1B4B"/><circle cx="220" cy="75" r="5.5" fill="#C94635"/><circle cx="345" cy="42" r="5" fill="#4C3DB5"/>
      <text x="88" y="126" text-anchor="middle" font-size="13" font-weight="800" fill="#1E1B4B">A</text>
      <text x="224" y="64" text-anchor="middle" font-size="13" font-weight="800" fill="#C94635">O (centre)</text>
      <text x="355" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#4C3DB5">A’</text>
      <text x="455" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#1E1B4B">OA = OA’</text>
      <text x="455" y="94" text-anchor="middle" font-size="12" fill="#57518F">O milieu de [AA’]</text>
    </svg>`
  },
  parallelAngles: {
    caption: 'Droites parallèles coupées par une sécante : angles alternes-internes et correspondants égaux',
    svg: `<svg viewBox="0 0 580 165" role="img" aria-label="Angles alternes-internes et correspondants">
      <rect x="10" y="10" width="560" height="145" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <line x1="50" y1="55" x2="340" y2="55" stroke="#1E1B4B" stroke-width="2.5"/>
      <line x1="50" y1="115" x2="340" y2="115" stroke="#1E1B4B" stroke-width="2.5"/>
      <line x1="120" y1="145" x2="270" y2="25" stroke="#4C3DB5" stroke-width="2.5"/>
      <circle cx="232" cy="55" r="14" fill="#FDECE9" stroke="#C94635" stroke-width="2"/>
      <circle cx="158" cy="115" r="14" fill="#EDE9FE" stroke="#4C3DB5" stroke-width="2"/>
      <text x="455" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#C94635">Si (d1) // (d2) :</text>
      <text x="455" y="88" text-anchor="middle" font-size="12" fill="#1E1B4B">Alternes-internes égaux</text>
      <text x="455" y="110" text-anchor="middle" font-size="12" fill="#4C3DB5">Correspondants égaux</text>
    </svg>`
  },
  triangleLines: {
    caption: 'Droites remarquables du triangle : médiatrice, hauteur, médiane et cercle circonscrit',
    svg: `<svg viewBox="0 0 580 165" role="img" aria-label="Droites remarquables du triangle">
      <rect x="10" y="10" width="560" height="145" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <polygon points="80,130 260,130 155,34" fill="#F4F1FD" stroke="#1E1B4B" stroke-width="2.5"/>
      <line x1="155" y1="34" x2="155" y2="130" stroke="#C94635" stroke-width="2.2"/>
      <rect x="155" y="118" width="12" height="12" fill="none" stroke="#C94635" stroke-width="1.8"/>
      <line x1="155" y1="34" x2="170" y2="130" stroke="#4C3DB5" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="155" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">A</text>
      <text x="72" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">B</text>
      <text x="268" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">C</text>
      <text x="425" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#C94635">Hauteur : ⊥ au côté opposé</text>
      <text x="425" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#4C3DB5">Médiane : joint le milieu</text>
      <text x="425" y="106" text-anchor="middle" font-size="12" fill="#1E1B4B">Médiatrices → cercle circonscrit</text>
      <text x="425" y="128" text-anchor="middle" font-size="12" fill="#57518F">Somme des angles = 180°</text>
    </svg>`
  },
  complexSentence: {
    caption: 'Les trois liens dans la phrase complexe : juxtaposition, coordination et subordination',
    svg: `<svg viewBox="0 0 640 160" role="img" aria-label="Structure de la phrase complexe">
      <rect x="10" y="10" width="620" height="140" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <rect x="26" y="24" width="182" height="112" rx="10" fill="#EDE9FE"/>
      <text x="117" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#1E1B4B">Juxtaposition</text>
      <text x="117" y="72" text-anchor="middle" font-size="11" fill="#57518F">Virgule ,  Point-virgule ;</text>
      <text x="117" y="92" text-anchor="middle" font-size="11" fill="#57518F">ou Deux-points :</text>
      <text x="117" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#4C3DB5">P1 , P2 (indépendantes)</text>
      <rect x="229" y="24" width="182" height="112" rx="10" fill="#FDECE9"/>
      <text x="320" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#992A1E">Coordination</text>
      <text x="320" y="72" text-anchor="middle" font-size="11" fill="#57518F">mais, ou, et, donc,</text>
      <text x="320" y="92" text-anchor="middle" font-size="11" fill="#57518F">or, ni, car</text>
      <text x="320" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#C94635">P1 + conj. + P2</text>
      <rect x="432" y="24" width="182" height="112" rx="10" fill="#EAE6F7"/>
      <text x="523" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#1E1B4B">Subordination</text>
      <text x="523" y="72" text-anchor="middle" font-size="11" fill="#57518F">qui, que, parce que,</text>
      <text x="523" y="92" text-anchor="middle" font-size="11" fill="#57518F">quand, si...</text>
      <text x="523" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#1E1B4B">Principale + Subordonnée</text>
    </svg>`
  },
  flowerParts: {
    caption: 'Organisation d’une fleur complète et organes reproducteurs (étamines et pistil)',
    svg: `<svg viewBox="0 0 640 170" role="img" aria-label="Schéma des pièces florales">
      <rect x="10" y="10" width="620" height="150" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <line x1="160" y1="145" x2="160" y2="95" stroke="#1E1B4B" stroke-width="4"/>
      <ellipse cx="132" cy="95" rx="22" ry="8" fill="#57518F"/>
      <ellipse cx="188" cy="95" rx="22" ry="8" fill="#57518F"/>
      <ellipse cx="128" cy="65" rx="24" ry="28" fill="#FDECE9" stroke="#C94635" stroke-width="2"/>
      <ellipse cx="192" cy="65" rx="24" ry="28" fill="#FDECE9" stroke="#C94635" stroke-width="2"/>
      <rect x="148" y="42" width="24" height="52" rx="10" fill="#EDE9FE" stroke="#4C3DB5" stroke-width="2"/>
      <circle cx="160" cy="80" r="7" fill="#4C3DB5"/>
      <line x1="138" y1="88" x2="132" y2="48" stroke="#1E1B4B" stroke-width="2"/>
      <circle cx="132" cy="46" r="5" fill="#C94635"/>
      <line x1="182" y1="88" x2="188" y2="48" stroke="#1E1B4B" stroke-width="2"/>
      <circle cx="188" cy="46" r="5" fill="#C94635"/>
      <text x="360" y="44" font-size="13" font-weight="700" fill="#C94635">Étamines (organes mâles) → grains de pollen</text>
      <text x="360" y="72" font-size="13" font-weight="700" fill="#4C3DB5">Pistil (organe femelle) → ovaire + ovules</text>
      <text x="360" y="100" font-size="12" fill="#1E1B4B">Pétales (corolle) et sépales (calice) : protection</text>
      <text x="360" y="128" font-size="12" font-weight="700" fill="#57518F">Fécondation : ovule → graine ; ovaire → fruit</text>
    </svg>`
  },
  soilProfile: {
    caption: 'Profil vertical d’un sol : de la litière superficielle à la roche mère en profondeur',
    svg: `<svg viewBox="0 0 640 165" role="img" aria-label="Profil d’un sol">
      <rect x="10" y="10" width="620" height="145" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <rect x="26" y="24" width="210" height="22" fill="#EAE6F7" stroke="#57518F"/>
      <rect x="26" y="46" width="210" height="32" fill="#EDE9FE" stroke="#4C3DB5"/>
      <rect x="26" y="78" width="210" height="32" fill="#FDECE9" stroke="#C94635"/>
      <rect x="26" y="110" width="210" height="30" fill="#D8D2EE" stroke="#1E1B4B"/>
      <text x="131" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#1E1B4B">Litière (feuilles, débris)</text>
      <text x="131" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#4C3DB5">Couche humifère (humus)</text>
      <text x="131" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#992A1E">Couche minérale (sable, argile)</text>
      <text x="131" y="129" text-anchor="middle" font-size="11" font-weight="700" fill="#1E1B4B">Roche mère (sous-sol)</text>
      <text x="260" y="46" font-size="12" font-weight="700" fill="#1E1B4B">1. Décomposition par la faune et les micro-organismes</text>
      <text x="260" y="76" font-size="12" fill="#4C3DB5">2. Formation de l’humus riche en sels minéraux</text>
      <text x="260" y="106" font-size="12" fill="#992A1E">3. Altération lente de la roche mère par l’eau et l’air</text>
      <text x="260" y="134" font-size="12" font-weight="700" fill="#57518F">Un sol fertile est vivant et fragile contre l’érosion.</text>
    </svg>`
  },
  sedimentaryCycle: {
    caption: 'Étapes de formation d’une roche sédimentaire : érosion, transport, dépôt et diagenèse',
    svg: `<svg viewBox="0 0 640 150" role="img" aria-label="Formation des roches sédimentaires">
      <rect x="10" y="10" width="620" height="130" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <rect x="24" y="42" width="128" height="64" rx="10" fill="#FDECE9" stroke="#C94635" stroke-width="2"/>
      <text x="88" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#992A1E">1. Érosion</text>
      <text x="88" y="88" text-anchor="middle" font-size="11" fill="#57518F">Pluie, vent, mer</text>
      <text x="166" y="78" text-anchor="middle" font-size="18" font-weight="800" fill="#4C3DB5">→</text>
      <rect x="180" y="42" width="128" height="64" rx="10" fill="#EDE9FE" stroke="#4C3DB5" stroke-width="2"/>
      <text x="244" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">2. Transport</text>
      <text x="244" y="88" text-anchor="middle" font-size="11" fill="#57518F">Cours d’eau, vent</text>
      <text x="322" y="78" text-anchor="middle" font-size="18" font-weight="800" fill="#4C3DB5">→</text>
      <rect x="336" y="42" width="128" height="64" rx="10" fill="#EAE6F7" stroke="#57518F" stroke-width="2"/>
      <text x="400" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">3. Sédimentation</text>
      <text x="400" y="88" text-anchor="middle" font-size="11" fill="#57518F">Dépôt en strates</text>
      <text x="478" y="78" text-anchor="middle" font-size="18" font-weight="800" fill="#4C3DB5">→</text>
      <rect x="492" y="42" width="124" height="64" rx="10" fill="#1E1B4B"/>
      <text x="554" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">4. Diagenèse</text>
      <text x="554" y="88" text-anchor="middle" font-size="11" fill="#EDE9FE">Roche consolidée</text>
    </svg>`
  },
  westAfricaEmpires: {
    caption: 'Grands empires d’Afrique occidentale et Sénégambie (VIIIe – XVIe siècle)',
    svg: `<svg viewBox="0 0 640 160" role="img" aria-label="Frise des empires ouest-africains">
      <rect x="10" y="10" width="620" height="140" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <line x1="36" y1="78" x2="604" y2="78" stroke="#4C3DB5" stroke-width="3"/>
      <rect x="30" y="24" width="128" height="44" rx="8" fill="#EDE9FE" stroke="#4C3DB5"/>
      <text x="94" y="43" text-anchor="middle" font-size="11" font-weight="800" fill="#1E1B4B">Ghana (Wagadou)</text>
      <text x="94" y="59" text-anchor="middle" font-size="10" fill="#57518F">VIIIe – XIe s.</text>
      <rect x="180" y="24" width="128" height="44" rx="8" fill="#FDECE9" stroke="#C94635"/>
      <text x="244" y="43" text-anchor="middle" font-size="11" font-weight="800" fill="#992A1E">Empire du Mali</text>
      <text x="244" y="59" text-anchor="middle" font-size="10" fill="#57518F">XIIIe – XVe s.</text>
      <rect x="330" y="24" width="128" height="44" rx="8" fill="#EDE9FE" stroke="#4C3DB5"/>
      <text x="394" y="43" text-anchor="middle" font-size="11" font-weight="800" fill="#1E1B4B">Empire Sonrhaï</text>
      <text x="394" y="59" text-anchor="middle" font-size="10" fill="#57518F">XVe – XVIe s.</text>
      <rect x="480" y="24" width="132" height="44" rx="8" fill="#1E1B4B"/>
      <text x="546" y="43" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">Jolof &amp; Gaabu</text>
      <text x="546" y="59" text-anchor="middle" font-size="10" fill="#EDE9FE">XIIIe – XVIe s.</text>
      <text x="320" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#1E1B4B">Axes clés : commerce transsaharien (or, sel, manuscrits) • Tombouctou • Djenné • Sénégambie</text>
      <text x="320" y="130" text-anchor="middle" font-size="11" fill="#57518F">Tekrour et Fouta (vallée du fleuve Sénégal) dès le XIe siècle</text>
    </svg>`
  },
  senegalClimateZones: {
    caption: 'Gradient climatique et végétation du Sénégal du Nord au Sud (pluviométrie et domaines)',
    svg: `<svg viewBox="0 0 640 160" role="img" aria-label="Zones climatiques du Sénégal">
      <rect x="10" y="10" width="620" height="140" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <rect x="26" y="26" width="186" height="90" rx="10" fill="#FDECE9" stroke="#C94635" stroke-width="2"/>
      <text x="119" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="#992A1E">Nord : Domaine sahélien</text>
      <text x="119" y="68" text-anchor="middle" font-size="11" fill="#57518F">Pluies &lt; 400 mm/an</text>
      <text x="119" y="86" text-anchor="middle" font-size="11" fill="#1E1B4B">Steppe à épineux (Ferlo)</text>
      <text x="119" y="104" text-anchor="middle" font-size="10" fill="#57518F">Podor, Saint-Louis, Matam</text>
      <rect x="227" y="26" width="186" height="90" rx="10" fill="#EDE9FE" stroke="#4C3DB5" stroke-width="2"/>
      <text x="320" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">Centre : Domaine soudanien</text>
      <text x="320" y="68" text-anchor="middle" font-size="11" fill="#57518F">400 à 900 mm/an</text>
      <text x="320" y="86" text-anchor="middle" font-size="11" fill="#1E1B4B">Savane arborée / boisée</text>
      <text x="320" y="104" text-anchor="middle" font-size="10" fill="#57518F">Thiès, Kaolack, Tamba</text>
      <rect x="428" y="26" width="186" height="90" rx="10" fill="#EAE6F7" stroke="#57518F" stroke-width="2"/>
      <text x="521" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">Sud : Subguinéen</text>
      <text x="521" y="68" text-anchor="middle" font-size="11" fill="#57518F">Pluies &gt; 1 000 mm/an</text>
      <text x="521" y="86" text-anchor="middle" font-size="11" fill="#1E1B4B">Forêt claire &amp; mangrove</text>
      <text x="521" y="104" text-anchor="middle" font-size="10" fill="#57518F">Ziguinchor, Kolda, Kédougou</text>
      <text x="320" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#4C3DB5">Alizé maritime frais à l’Ouest (littoral) • Harmattan sec de l’intérieur • Mousson humide en hivernage</text>
    </svg>`
  },
  midlineTriangle: {
    caption: 'Théorème de la droite des milieux : (IJ) // (BC) et IJ = BC / 2',
    svg: `<svg viewBox="0 0 640 165" role="img" aria-label="Droite des milieux dans un triangle">
      <rect x="10" y="10" width="620" height="145" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <polygon points="150,28 50,136 250,136" fill="#EDE9FE" stroke="#1E1B4B" stroke-width="2.5"/>
      <line x1="100" y1="82" x2="200" y2="82" stroke="#C94635" stroke-width="3"/>
      <circle cx="100" cy="82" r="4" fill="#C94635"/>
      <circle cx="200" cy="82" r="4" fill="#C94635"/>
      <text x="150" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">A</text>
      <text x="38" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">B</text>
      <text x="262" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">C</text>
      <text x="86" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#C94635">I</text>
      <text x="214" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#C94635">J</text>
      <text x="300" y="54" font-size="13" font-weight="700" fill="#1E1B4B">Si I milieu de [AB] et J milieu de [AC] :</text>
      <text x="300" y="82" font-size="13" font-weight="800" fill="#C94635">• (IJ) est parallèle à (BC)</text>
      <text x="300" y="110" font-size="13" font-weight="800" fill="#4C3DB5">• IJ = BC / 2</text>
      <text x="300" y="136" font-size="12" fill="#57518F">Réciproque : I milieu de [AB] et (IJ) // (BC) → J milieu de [AC]</text>
    </svg>`
  },
  pythagorasTriangle: {
    caption: 'Triangle ABC rectangle en A : théorème de Pythagore (BC² = AB² + AC²)',
    svg: `<svg viewBox="0 0 640 165" role="img" aria-label="Triangle rectangle et théorème de Pythagore">
      <rect x="10" y="10" width="620" height="145" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <polygon points="64,34 64,134 234,134" fill="#FDECE9" stroke="#1E1B4B" stroke-width="2.5"/>
      <rect x="64" y="118" width="16" height="16" fill="none" stroke="#C94635" stroke-width="2"/>
      <text x="54" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">A</text>
      <text x="54" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">B</text>
      <text x="246" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">C</text>
      <text x="165" y="76" font-size="12" font-weight="700" fill="#C94635" transform="rotate(30 165,76)">Hypoténuse [BC]</text>
      <text x="290" y="54" font-size="14" font-weight="800" fill="#1E1B4B">Théorème de Pythagore :</text>
      <text x="290" y="84" font-size="14" font-weight="800" fill="#C94635">BC² = AB² + AC²</text>
      <text x="290" y="112" font-size="12" fill="#4C3DB5">Exemple : 3² + 4² = 9 + 16 = 25 = 5² → BC = 5</text>
      <text x="290" y="136" font-size="12" fill="#57518F">Réciproque : si BC² = AB² + AC², alors ABC est rectangle en A</text>
    </svg>`
  },
  vectorTranslation: {
    caption: 'Translation et vecteurs : ABDC est un parallélogramme équivaut à vect(AB) = vect(CD)',
    svg: `<svg viewBox="0 0 640 160" role="img" aria-label="Vecteurs égaux et translation">
      <rect x="10" y="10" width="620" height="140" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <line x1="60" y1="60" x2="210" y2="42" stroke="#4C3DB5" stroke-width="3"/>
      <polygon points="210,42 198,38 200,50" fill="#4C3DB5"/>
      <line x1="88" y1="118" x2="238" y2="100" stroke="#C94635" stroke-width="3"/>
      <polygon points="238,100 226,96 228,108" fill="#C94635"/>
      <line x1="60" y1="60" x2="88" y2="118" stroke="#D8D2EE" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="210" y1="42" x2="238" y2="100" stroke="#D8D2EE" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="50" y="58" font-size="12" font-weight="800" fill="#1E1B4B">A</text>
      <text x="218" y="42" font-size="12" font-weight="800" fill="#1E1B4B">B</text>
      <text x="78" y="132" font-size="12" font-weight="800" fill="#1E1B4B">C</text>
      <text x="246" y="110" font-size="12" font-weight="800" fill="#1E1B4B">D</text>
      <text x="300" y="52" font-size="13" font-weight="800" fill="#1E1B4B">Vecteurs égaux : même direction, même sens, même longueur</text>
      <text x="300" y="82" font-size="13" font-weight="700" fill="#4C3DB5">vect(AB) = vect(CD)  ↔  ABDC est un parallélogramme</text>
      <text x="300" y="112" font-size="12" fill="#57518F">Relation de Chasles : vect(AC) + vect(CB) = vect(AB)</text>
    </svg>`
  },
  electricCircuit: {
    caption: 'Circuit électrique simple en série : générateur (pile), interrupteur fermé, lampe et sens conventionnel du courant',
    svg: `<svg viewBox="0 0 640 160" role="img" aria-label="Circuit électrique simple">
      <rect x="10" y="10" width="620" height="140" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <rect x="50" y="34" width="220" height="92" fill="none" stroke="#1E1B4B" stroke-width="2.5"/>
      <rect x="38" y="64" width="24" height="32" fill="#FFFFFF"/>
      <line x1="40" y1="74" x2="60" y2="74" stroke="#C94635" stroke-width="4"/>
      <line x1="45" y1="86" x2="55" y2="86" stroke="#1E1B4B" stroke-width="4"/>
      <text x="26" y="74" font-size="11" font-weight="800" fill="#C94635">+</text>
      <text x="26" y="92" font-size="11" font-weight="800" fill="#1E1B4B">−</text>
      <circle cx="160" cy="34" r="14" fill="#FDECE9" stroke="#C94635" stroke-width="2.5"/>
      <line x1="150" y1="24" x2="170" y2="44" stroke="#C94635" stroke-width="2"/>
      <line x1="170" y1="24" x2="150" y2="44" stroke="#C94635" stroke-width="2"/>
      <rect x="135" y="118" width="50" height="16" fill="#FFFFFF"/>
      <circle cx="140" cy="126" r="3" fill="#4C3DB5"/>
      <circle cx="180" cy="126" r="3" fill="#4C3DB5"/>
      <line x1="140" y1="126" x2="180" y2="126" stroke="#4C3DB5" stroke-width="3"/>
      <text x="310" y="48" font-size="13" font-weight="800" fill="#1E1B4B">Sens conventionnel du courant : de + vers −</text>
      <text x="310" y="76" font-size="12" fill="#C94635">• Générateur (pile) : fournit l’énergie électrique</text>
      <text x="310" y="100" font-size="12" fill="#4C3DB5">• Récepteur (lampe) et interrupteur fermé : boucle continue</text>
      <text x="310" y="124" font-size="12" fill="#57518F">Circuit ouvert → courant nul (I = 0 A)</text>
    </svg>`
  },
  lightPropagation: {
    caption: 'Propagation rectiligne de la lumière, ombre propre, ombre portée et réflexion sur un miroir',
    svg: `<svg viewBox="0 0 640 160" role="img" aria-label="Propagation rectiligne de la lumière">
      <rect x="10" y="10" width="620" height="140" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <circle cx="52" cy="80" r="14" fill="#FDECE9" stroke="#C94635" stroke-width="2.5"/>
      <circle cx="152" cy="80" r="22" fill="#1E1B4B"/>
      <line x1="66" y1="74" x2="260" y2="42" stroke="#C94635" stroke-width="2"/>
      <line x1="66" y1="86" x2="260" y2="118" stroke="#C94635" stroke-width="2"/>
      <line x1="260" y1="26" x2="260" y2="134" stroke="#4C3DB5" stroke-width="4"/>
      <line x1="260" y1="42" x2="260" y2="118" stroke="#1E1B4B" stroke-width="6"/>
      <text x="52" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#C94635">Source S</text>
      <text x="152" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#1E1B4B">Objet opaque</text>
      <text x="260" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#4C3DB5">Écran (ombre portée)</text>
      <text x="310" y="54" font-size="13" font-weight="800" fill="#1E1B4B">Dans un milieu homogène et transparent :</text>
      <text x="310" y="80" font-size="12" fill="#C94635">• La lumière se propage en ligne droite (rayons)</text>
      <text x="310" y="104" font-size="12" fill="#4C3DB5">• Vitesse dans le vide : c = 300 000 km/s</text>
      <text x="310" y="128" font-size="12" fill="#57518F">• Réflexion : angle d’incidence i = angle de réflexion r</text>
    </svg>`
  },
  atomMolecule: {
    caption: 'De l’atome à la molécule et conservation de la masse au cours d’une réaction chimique',
    svg: `<svg viewBox="0 0 640 155" role="img" aria-label="Atomes et molécules">
      <rect x="10" y="10" width="620" height="135" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <circle cx="62" cy="76" r="18" fill="#1E1B4B"/>
      <text x="62" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">C</text>
      <text x="100" y="80" font-size="18" font-weight="800" fill="#4C3DB5">+</text>
      <circle cx="136" cy="76" r="14" fill="#C94635"/>
      <circle cx="164" cy="76" r="14" fill="#C94635"/>
      <text x="150" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#C94635">O₂</text>
      <text x="200" y="80" font-size="18" font-weight="800" fill="#4C3DB5">→</text>
      <circle cx="240" cy="76" r="13" fill="#C94635"/>
      <circle cx="266" cy="76" r="16" fill="#1E1B4B"/>
      <circle cx="292" cy="76" r="13" fill="#C94635"/>
      <text x="266" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#1E1B4B">CO₂</text>
      <text x="340" y="54" font-size="13" font-weight="800" fill="#1E1B4B">Loi de Lavoisier (conservation) :</text>
      <text x="340" y="80" font-size="12" fill="#4C3DB5">• Les atomes se conservent en genre et en nombre</text>
      <text x="340" y="104" font-size="12" fill="#C94635">• Masse des réactifs = Masse des produits</text>
      <text x="340" y="126" font-size="11" fill="#57518F">1 mole = 6,02 × 10²³ entités (nombre d’Avogadro)</text>
    </svg>`
  },
  bloodCirculation: {
    caption: 'Double circulation sanguine : petite circulation (cœur ↔ poumons) et grande circulation (cœur ↔ organes)',
    svg: `<svg viewBox="0 0 640 160" role="img" aria-label="Double circulation sanguine">
      <rect x="10" y="10" width="620" height="140" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <rect x="30" y="24" width="140" height="36" rx="8" fill="#EDE9FE" stroke="#4C3DB5" stroke-width="2"/>
      <text x="100" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">Poumons (O₂ / CO₂)</text>
      <rect x="46" y="70" width="108" height="34" rx="8" fill="#C94635"/>
      <text x="100" y="91" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">CŒUR (4 cavités)</text>
      <rect x="30" y="112" width="140" height="28" rx="8" fill="#FDECE9" stroke="#C94635" stroke-width="2"/>
      <text x="100" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#992A1E">Organes &amp; muscles</text>
      <text x="200" y="48" font-size="13" font-weight="800" fill="#4C3DB5">1. Petite circulation (pulmonaire) : le sang se charge en O₂</text>
      <text x="200" y="78" font-size="13" font-weight="800" fill="#C94635">2. Grande circulation (générale) : distribue O₂ et nutriments</text>
      <text x="200" y="106" font-size="12" fill="#1E1B4B">• Artères : du cœur vers les organes | Veines : retour au cœur</text>
      <text x="200" y="130" font-size="12" fill="#57518F">• Capillaires : échanges fins avec les cellules</text>
    </svg>`
  },
  volcanoEarthStructure: {
    caption: 'Structure interne du globe terrestre (croûte, manteau, noyau) et appareil volcanique',
    svg: `<svg viewBox="0 0 640 160" role="img" aria-label="Volcanisme et structure du globe">
      <rect x="10" y="10" width="620" height="140" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <polygon points="40,126 110,48 138,48 208,126" fill="#EDE9FE" stroke="#1E1B4B" stroke-width="2"/>
      <line x1="124" y1="48" x2="124" y2="126" stroke="#C94635" stroke-width="6"/>
      <ellipse cx="124" cy="128" rx="34" ry="12" fill="#C94635"/>
      <polygon points="108,48 124,22 140,48" fill="#FDECE9" stroke="#C94635" stroke-width="2"/>
      <text x="124" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#992A1E">Chambre magmatique → cheminée → cratère</text>
      <text x="250" y="46" font-size="13" font-weight="800" fill="#1E1B4B">2 grands types d’éruptions :</text>
      <text x="250" y="72" font-size="12" fill="#C94635">• Effusive : magma fluide, coulées de lave (basalte)</text>
      <text x="250" y="96" font-size="12" fill="#4C3DB5">• Explosive : magma visqueux, nuées ardentes, cendres</text>
      <text x="250" y="124" font-size="12" font-weight="700" fill="#57518F">Globe : Croûte (lithosphère) → Manteau → Noyau</text>
    </svg>`
  },
  thalesTriangle: {
    caption: 'Théorème de Thalès : si (MN) // (BC), alors AM / AB = AN / AC = MN / BC',
    svg: `<svg viewBox="0 0 640 160" role="img" aria-label="Configuration de Thalès">
      <rect x="10" y="10" width="620" height="140" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <polygon points="145,26 55,134 235,134" fill="#EDE9FE" stroke="#1E1B4B" stroke-width="2.5"/>
      <line x1="92" y1="88" x2="198" y2="88" stroke="#C94635" stroke-width="3"/>
      <text x="145" y="20" text-anchor="middle" font-size="12" font-weight="800" fill="#1E1B4B">A</text>
      <text x="44" y="138" font-size="12" font-weight="800" fill="#1E1B4B">B</text>
      <text x="242" y="138" font-size="12" font-weight="800" fill="#1E1B4B">C</text>
      <text x="78" y="90" font-size="12" font-weight="800" fill="#C94635">M</text>
      <text x="206" y="90" font-size="12" font-weight="800" fill="#C94635">N</text>
      <text x="290" y="54" font-size="13" font-weight="800" fill="#1E1B4B">Thalès : M ∈ (AB), N ∈ (AC) et (MN) // (BC)</text>
      <text x="290" y="84" font-size="14" font-weight="800" fill="#C94635">AM / AB = AN / AC = MN / BC</text>
      <text x="290" y="114" font-size="12" fill="#4C3DB5">Réciproque : égalité des rapports + même ordre → (MN) // (BC)</text>
    </svg>`
  },
  trigTriangle: {
    caption: 'Trigonométrie dans le triangle rectangle : cos, sin et tan d’un angle aigu',
    svg: `<svg viewBox="0 0 640 160" role="img" aria-label="Trigonométrie dans le triangle rectangle">
      <rect x="10" y="10" width="620" height="140" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <polygon points="56,34 56,132 232,132" fill="#FDECE9" stroke="#1E1B4B" stroke-width="2.5"/>
      <rect x="56" y="116" width="16" height="16" fill="none" stroke="#C94635" stroke-width="2"/>
      <text x="44" y="138" font-size="12" font-weight="800" fill="#1E1B4B">A</text>
      <text x="44" y="34" font-size="12" font-weight="800" fill="#1E1B4B">B</text>
      <text x="242" y="138" font-size="12" font-weight="800" fill="#1E1B4B">C</text>
      <text x="290" y="48" font-size="13" font-weight="800" fill="#1E1B4B">Pour l’angle aigu C :</text>
      <text x="290" y="74" font-size="12" font-weight="700" fill="#4C3DB5">• cos(C) = adjacent / hypoténuse = AC / BC</text>
      <text x="290" y="98" font-size="12" font-weight="700" fill="#C94635">• sin(C) = opposé / hypoténuse = AB / BC</text>
      <text x="290" y="122" font-size="12" font-weight="700" fill="#1E1B4B">• tan(C) = opposé / adjacent = AB / AC   |   cos² + sin² = 1</text>
    </svg>`
  },
  inscribedAngle: {
    caption: 'Angle inscrit AMB et angle au centre AOB interceptant le même arc AB : mes(AOB) = 2 × mes(AMB)',
    svg: `<svg viewBox="0 0 640 160" role="img" aria-label="Angle inscrit et angle au centre">
      <rect x="10" y="10" width="620" height="140" rx="12" fill="#FFFFFF" stroke="#D8D2EE" stroke-width="2"/>
      <circle cx="135" cy="80" r="56" fill="#EDE9FE" stroke="#1E1B4B" stroke-width="2.5"/>
      <circle cx="135" cy="80" r="3" fill="#1E1B4B"/>
      <line x1="135" y1="80" x2="90" y2="114" stroke="#C94635" stroke-width="2.5"/>
      <line x1="135" y1="80" x2="180" y2="114" stroke="#C94635" stroke-width="2.5"/>
      <line x1="135" y1="24" x2="90" y2="114" stroke="#4C3DB5" stroke-width="2"/>
      <line x1="135" y1="24" x2="180" y2="114" stroke="#4C3DB5" stroke-width="2"/>
      <text x="135" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#4C3DB5">M</text>
      <text x="144" y="82" font-size="11" font-weight="800" fill="#C94635">O</text>
      <text x="78" y="124" font-size="11" font-weight="800" fill="#1E1B4B">A</text>
      <text x="186" y="124" font-size="11" font-weight="800" fill="#1E1B4B">B</text>
      <text x="260" y="58" font-size="13" font-weight="800" fill="#1E1B4B">Même arc intercepté AB :</text>
      <text x="260" y="86" font-size="13" font-weight="800" fill="#C94635">• Angle au centre AOB = 2 × angle inscrit AMB</text>
      <text x="260" y="114" font-size="12" fill="#4C3DB5">• Deux angles inscrits interceptant le même arc sont égaux</text>
    </svg>`
  }
};

export function renderDiagram(diagramKey) {
  const item = DIAGRAMS[diagramKey];
  if (!item) return '';
  return `
    <figure class="diagram-card">
      ${item.svg}
      <figcaption class="diagram-caption">${escapeHtml(item.caption)}</figcaption>
    </figure>
  `;
}
