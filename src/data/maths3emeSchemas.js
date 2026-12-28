/**
 * Schémas vectoriels SVG DaradjiSN pour les 4 chapitres de Mathématiques 3ème
 * définis dans `lessons-3eme-maths-part1.js` (ch. 01, 03, 04, 06).
 */

export const MATHS_3EME_PART1_SCHEMAS = {
  '3eme-maths-01-racine-carree': {
    id: '3e-maths-01-racine-carree-droite',
    titre: 'Construction géométrique de √2 et placement sur la droite graduée',
    type: 'svg',
    svgCode: `<svg viewBox="0 0 720 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Construction géométrique de racine de 2 sur la droite graduée">
  <defs>
    <marker id="m01Dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#0F172A"/></marker>
  </defs>
  <rect width="720" height="290" fill="#FFFFFF"/>
  <text x="360" y="24" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" fill="#0F172A">Sens géométrique de √a : diagonale d’un carré de côté 1 et report au compas</text>

  <!-- Droite graduée en y=210, unité = 140px : O en x=140, 1 en x=280, sqrt(2) en x=338, 2 en x=420, 3 en x=560 -->
  <line x1="70" y1="210" x2="650" y2="210" stroke="#0F172A" stroke-width="2.2" marker-end="url(#m01Dark)"/>

  <!-- Carré de côté 1 (x=140..280, y=70..210) -->
  <rect x="140" y="70" width="140" height="140" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
  <rect x="268" y="198" width="12" height="12" fill="none" stroke="#3B82F6" stroke-width="1.5"/>
  <text x="128" y="144" text-anchor="end" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#3B82F6">1</text>
  <text x="210" y="228" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#3B82F6">1</text>

  <!-- Diagonale sqrt(2) -->
  <line x1="140" y1="210" x2="280" y2="70" stroke="#E85D3F" stroke-width="2.8"/>
  <text x="196" y="128" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#E85D3F" transform="rotate(-45 196 128)">d = √(1² + 1²) = √2</text>

  <!-- Arc de compas de rayon 198px centré en (140, 210) de (280, 70) à (338, 210) -->
  <path d="M280 70 A198 198 0 0 1 338 210" fill="none" stroke="#E85D3F" stroke-width="2" stroke-dasharray="5 4"/>

  <!-- Graduations -->
  <line x1="140" y1="203" x2="140" y2="217" stroke="#0F172A" stroke-width="2"/>
  <text x="140" y="234" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">0</text>
  <line x1="280" y1="203" x2="280" y2="217" stroke="#0F172A" stroke-width="2"/>
  <text x="280" y="234" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">1</text>
  <line x1="420" y1="203" x2="420" y2="217" stroke="#0F172A" stroke-width="2"/>
  <text x="420" y="234" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">2</text>
  <line x1="560" y1="203" x2="560" y2="217" stroke="#0F172A" stroke-width="2"/>
  <text x="560" y="234" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">3</text>

  <!-- Point sqrt(2) -->
  <circle cx="338" cy="210" r="5" fill="#E85D3F"/>
  <text x="338" y="250" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#E85D3F">√2 ≈ 1,414</text>

  <!-- Encadré propriétés -->
  <rect x="446" y="64" width="242" height="114" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="567" y="88" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">Rappels essentiels (a ≥ 0)</text>
  <text x="462" y="110" font-family="system-ui,sans-serif" font-size="10.5" fill="#0F172A">• (√a)² = a  et  √(x²) = |x|</text>
  <text x="462" y="130" font-family="system-ui,sans-serif" font-size="10.5" fill="#0F766E">• √(a × b) = √a × √b</text>
  <text x="462" y="150" font-family="system-ui,sans-serif" font-size="10.5" fill="#3B82F6">• √(a / b) = √a / √b  (b &gt; 0)</text>
  <text x="462" y="168" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#E85D3F">Attention : √(a + b) ≠ √a + √b</text>
</svg>`,
    legende: [
      { num: 1, label: 'La diagonale d’un carré de côté 1 mesure exactement √2 (nombre irrationnel compris entre 1 et 2).' },
      { num: 2, label: 'Pour tout réel x, √(x²) = |x| : si x < 0, √(x²) = −x (toujours positif).' }
    ]
  },
  '3eme-maths-03-equations-inequations': {
    id: '3e-maths-03-tableau-signes',
    titre: 'Tableau de signes d’un produit (x + 1)(x − 2) et représentation sur la droite graduée',
    type: 'svg',
    svgCode: `<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tableau de signes d'une inéquation-produit et représentation sur droite graduée">
  <defs>
    <marker id="m03Dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#0F172A"/></marker>
  </defs>
  <rect width="720" height="300" fill="#FFFFFF"/>
  <text x="360" y="24" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" fill="#0F172A">Résolution de l’inéquation-produit (x + 1)(x − 2) ≤ 0</text>

  <!-- Tableau de signes -->
  <rect x="44" y="42" width="632" height="148" rx="8" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.8"/>
  <!-- En-tête x -->
  <rect x="44" y="42" width="632" height="34" rx="6" fill="#F1F5F9"/>
  <line x1="44" y1="76" x2="676" y2="76" stroke="#0F172A" stroke-width="1.5"/>
  <line x1="44" y1="114" x2="676" y2="114" stroke="#CBD5E1" stroke-width="1.3"/>
  <line x1="44" y1="152" x2="676" y2="152" stroke="#0F172A" stroke-width="1.5"/>
  <!-- Colonnes -->
  <line x1="210" y1="42" x2="210" y2="190" stroke="#0F172A" stroke-width="1.6"/>
  <line x1="365" y1="76" x2="365" y2="190" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="520" y1="76" x2="520" y2="190" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4 3"/>

  <!-- Labels colonne gauche -->
  <text x="127" y="64" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#0F172A">x</text>
  <text x="127" y="100" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">x + 1</text>
  <text x="127" y="138" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">x − 2</text>
  <text x="127" y="176" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F766E">(x + 1)(x − 2)</text>

  <!-- Valeurs x -->
  <text x="234" y="64" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#475569">−∞</text>
  <text x="365" y="64" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#3B82F6">−1</text>
  <text x="520" y="64" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#3B82F6">2</text>
  <text x="652" y="64" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#475569">+∞</text>

  <!-- Ligne x + 1 -->
  <text x="288" y="101" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#E85D3F">−</text>
  <circle cx="365" cy="95" r="9" fill="#FFFFFF" stroke="#0F172A"/><text x="365" y="99" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F172A">0</text>
  <text x="442" y="101" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#0F766E">+</text>
  <text x="598" y="101" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#0F766E">+</text>

  <!-- Ligne x - 2 -->
  <text x="288" y="139" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#E85D3F">−</text>
  <text x="442" y="139" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#E85D3F">−</text>
  <circle cx="520" cy="133" r="9" fill="#FFFFFF" stroke="#0F172A"/><text x="520" y="137" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F172A">0</text>
  <text x="598" y="139" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#0F766E">+</text>

  <!-- Ligne produit (zone solution surlignée) -->
  <rect x="366" y="153" width="153" height="36" fill="#ECFDF5"/>
  <text x="288" y="177" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#0F172A">+</text>
  <circle cx="365" cy="171" r="9" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.6"/><text x="365" y="175" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">0</text>
  <text x="442" y="177" text-anchor="middle" font-family="system-ui,sans-serif" font-size="15" font-weight="700" fill="#0F766E">−</text>
  <circle cx="520" cy="171" r="9" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.6"/><text x="520" y="175" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">0</text>
  <text x="598" y="177" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#0F172A">+</text>

  <!-- Droite graduée des solutions -->
  <line x1="90" y1="240" x2="630" y2="240" stroke="#94A3B8" stroke-width="2.2" marker-end="url(#m03Dark)"/>
  <line x1="290" y1="240" x2="450" y2="240" stroke="#0F766E" stroke-width="6"/>
  <!-- Crochets fermés -->
  <path d="M298 228 L290 228 L290 252 L298 252" fill="none" stroke="#0F766E" stroke-width="2.6"/>
  <path d="M442 228 L450 228 L450 252 L442 252" fill="none" stroke="#0F766E" stroke-width="2.6"/>
  <text x="290" y="270" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F766E">−1</text>
  <text x="450" y="270" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F766E">2</text>
  <text x="370" y="226" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F766E">S = [ −1 ; 2 ]</text>
</svg>`,
    legende: [
      { num: 1, label: 'On cherche d’abord les racines de chaque facteur (x = −1 et x = 2), puis on applique la règle des signes par colonne.' },
      { num: 2, label: 'Comme l’inégalité est large (≤ 0), les bornes −1 et 2 sont incluses (crochets tournés vers la zone solution).' }
    ]
  },
  '3eme-maths-04-systemes-equations': {
    id: '3e-maths-04-systeme-intersection',
    titre: 'Interprétation graphique d’un système de deux équations à deux inconnues',
    type: 'svg',
    svgCode: `<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Résolution graphique d'un système de deux équations par intersection de deux droites">
  <defs>
    <marker id="m04Dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#0F172A"/></marker>
  </defs>
  <rect width="720" height="300" fill="#FFFFFF"/>
  <text x="360" y="24" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" fill="#0F172A">Résolution graphique : le couple solution est le point d’intersection des deux droites</text>

  <!-- Repère (O en x=140, y=240 ; 1 unité = 42px) -->
  <!-- Grille légère -->
  <g stroke="#E2E8F0" stroke-width="1">
    <line x1="182" y1="54" x2="182" y2="240"/><line x1="224" y1="54" x2="224" y2="240"/>
    <line x1="266" y1="54" x2="266" y2="240"/><line x1="308" y1="54" x2="308" y2="240"/>
    <line x1="350" y1="54" x2="350" y2="240"/><line x1="392" y1="54" x2="392" y2="240"/>
    <line x1="140" y1="198" x2="414" y2="198"/><line x1="140" y1="156" x2="414" y2="156"/>
    <line x1="140" y1="114" x2="414" y2="114"/><line x1="140" y1="72" x2="414" y2="72"/>
  </g>
  <!-- Axes -->
  <line x1="110" y1="240" x2="424" y2="240" stroke="#0F172A" stroke-width="2" marker-end="url(#m04Dark)"/>
  <line x1="140" y1="266" x2="140" y2="48" stroke="#0F172A" stroke-width="2" marker-end="url(#m04Dark)"/>
  <text x="428" y="244" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F172A">x</text>
  <text x="132" y="48" text-anchor="end" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F172A">y</text>
  <text x="130" y="255" text-anchor="end" font-family="system-ui,sans-serif" font-size="10" fill="#475569">0</text>
  <text x="182" y="255" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#475569">1</text>
  <text x="224" y="255" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#E85D3F">2</text>
  <text x="266" y="255" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#475569">3</text>
  <text x="350" y="255" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#475569">5</text>
  <text x="130" y="202" text-anchor="end" font-family="system-ui,sans-serif" font-size="10" fill="#475569">1</text>
  <text x="130" y="118" text-anchor="end" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#E85D3F">3</text>

  <!-- Droite (D1) : y = x + 1 -> (-0.5, 0.5) = (119, 219) à (3.5, 4.5) = (287, 51) -->
  <line x1="119" y1="219" x2="287" y2="51" stroke="#3B82F6" stroke-width="2.6"/>
  <text x="294" y="64" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#3B82F6">(D₁) : y = x + 1</text>

  <!-- Droite (D2) : y = -x + 5 -> (0.5, 4.5) = (161, 51) à (5.5, -0.5) = (371, 261) -->
  <line x1="161" y1="51" x2="371" y2="261" stroke="#0F766E" stroke-width="2.6"/>
  <text x="356" y="220" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">(D₂) : y = −x + 5</text>

  <!-- Point d'intersection S(2 ; 3) = (224, 114) -->
  <line x1="224" y1="114" x2="224" y2="240" stroke="#E85D3F" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="140" y1="114" x2="224" y2="114" stroke="#E85D3F" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="224" cy="114" r="6" fill="#E85D3F" stroke="#FFFFFF" stroke-width="2"/>
  <text x="236" y="110" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#E85D3F">S(2 ; 3)</text>

  <!-- Encadré synthèse -->
  <rect x="454" y="66" width="236" height="168" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="572" y="92" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">Système résolu</text>
  <text x="572" y="116" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#3B82F6">(D₁) : −x + y = 1</text>
  <text x="572" y="136" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F766E">(D₂) :  x + y = 5</text>
  <line x1="478" y1="152" x2="666" y2="152" stroke="#CBD5E1" stroke-width="1.2"/>
  <text x="572" y="174" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#E85D3F">2y = 6  ⇒  y = 3 et x = 2</text>
  <text x="572" y="198" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">Solution : S = { (2 ; 3) }</text>
  <text x="572" y="220" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">Droites sécantes = solution unique</text>
</svg>`,
    legende: [
      { num: 1, label: 'Chaque équation du 1er degré à 2 inconnues représente une droite dans le plan muni d’un repère.' },
      { num: 2, label: 'Lorsque les deux droites sont sécantes, les coordonnées de leur point d’intersection forment l’unique couple solution.' }
    ]
  },
  '3eme-maths-06-statistiques': {
    id: '3e-maths-06-histogramme-ecc',
    titre: 'Histogramme des effectifs et polygone des effectifs cumulés croissants (lecture de la médiane)',
    type: 'svg',
    svgCode: `<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Histogramme et polygone des effectifs cumulés croissants avec lecture de la médiane">
  <defs>
    <marker id="m06Dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#0F172A"/></marker>
  </defs>
  <rect width="720" height="300" fill="#FFFFFF"/>
  <text x="360" y="24" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" fill="#0F172A">Histogramme des effectifs et polygone des ECC (lecture graphique de la médiane Me)</text>

  <!-- Panneau gauche : Histogramme (N = 40 élèves) -->
  <rect x="22" y="42" width="324" height="238" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>
  <text x="184" y="64" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">1. Histogramme (effectifs par classe)</text>

  <line x1="64" y1="234" x2="324" y2="234" stroke="#0F172A" stroke-width="1.8" marker-end="url(#m06Dark)"/>
  <line x1="64" y1="234" x2="64" y2="82" stroke="#0F172A" stroke-width="1.8" marker-end="url(#m06Dark)"/>
  <text x="56" y="88" text-anchor="end" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">Eff.</text>

  <!-- Barres : [0;5[=6 (42px), [5;10[=12 (84px), [10;15[=16 (112px), [15;20]=6 (42px) -->
  <rect x="74" y="192" width="56" height="42" fill="#93C5FD" stroke="#3B82F6" stroke-width="1.6"/>
  <text x="102" y="186" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#1D4ED8">6</text>

  <rect x="130" y="150" width="56" height="84" fill="#60A5FA" stroke="#3B82F6" stroke-width="1.6"/>
  <text x="158" y="144" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#1D4ED8">12</text>

  <rect x="186" y="122" width="56" height="112" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.6"/>
  <text x="214" y="116" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#1D4ED8">16 (mode)</text>

  <rect x="242" y="192" width="56" height="42" fill="#93C5FD" stroke="#3B82F6" stroke-width="1.6"/>
  <text x="270" y="186" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#1D4ED8">6</text>

  <text x="74" y="250" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">0</text>
  <text x="130" y="250" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">5</text>
  <text x="186" y="250" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">10</text>
  <text x="242" y="250" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">15</text>
  <text x="298" y="250" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">20</text>
  <text x="184" y="268" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F172A">Notes sur 20 (N = 40 élèves)</text>

  <!-- Panneau droit : Polygone des ECC et médiane -->
  <rect x="372" y="42" width="326" height="238" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>
  <text x="535" y="64" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">2. Polygone des ECC &amp; Médiane Me</text>

  <line x1="418" y1="234" x2="674" y2="234" stroke="#0F172A" stroke-width="1.8" marker-end="url(#m06Dark)"/>
  <line x1="418" y1="234" x2="418" y2="82" stroke="#0F172A" stroke-width="1.8" marker-end="url(#m06Dark)"/>
  <text x="410" y="88" text-anchor="end" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">ECC</text>

  <!-- Points ECC (N=40 -> 140px => 3.5px par élève) : (0,0)=(418,234), (5,6)=(474,213), (10,18)=(530,171), (15,34)=(586,115), (20,40)=(642,94) -->
  <polyline points="418,234 474,213 530,171 586,115 642,94" fill="none" stroke="#0F766E" stroke-width="2.8"/>
  <circle cx="474" cy="213" r="3.5" fill="#0F766E"/>
  <circle cx="530" cy="171" r="3.5" fill="#0F766E"/>
  <circle cx="586" cy="115" r="3.5" fill="#0F766E"/>
  <circle cx="642" cy="94" r="3.5" fill="#0F766E"/>

  <!-- Lecture médiane : N/2 = 20 -> y = 234 - 70 = 164 ; x = 530 + (2/16)*56 = 537 -->
  <line x1="418" y1="164" x2="537" y2="164" stroke="#E85D3F" stroke-width="1.8" stroke-dasharray="4 3"/>
  <line x1="537" y1="164" x2="537" y2="234" stroke="#E85D3F" stroke-width="1.8" stroke-dasharray="4 3"/>
  <circle cx="537" cy="164" r="5" fill="#E85D3F"/>
  <text x="412" y="168" text-anchor="end" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#E85D3F">N/2=20</text>
  <text x="412" y="98" text-anchor="end" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">40</text>
  <text x="537" y="250" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#E85D3F">Me ≈ 10,6</text>
  <text x="535" y="268" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#0F766E">50 % des élèves ont une note ≤ Me</text>
</svg>`,
    legende: [
      { num: 1, label: 'La classe modale est la classe d’effectif maximal (ici [10 ; 15[ avec 16 élèves).' },
      { num: 2, label: 'La médiane Me se lit graphiquement sur le polygone des ECC à l’ordonnée N/2 (ou 50 % en FCC).' }
    ]
  }
};
