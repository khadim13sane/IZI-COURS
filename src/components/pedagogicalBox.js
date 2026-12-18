/**
 * Composant réutilisable <PedagogicalBox> — Encadrés pédagogiques à 4 codes couleurs
 * façon manuel scolaire (compatible Mode Clair/Papier et Mode Sombre).
 *
 * Variantes :
 *  - 'regle'     : RÈGLE / DÉFINITION / PROPRIÉTÉ / DÉMONSTRATION (turquoise #0F766E)
 *  - 'methode'   : MÉTHODE (violet #6D4CC2)
 *  - 'exemple'   : EXEMPLE RÉSOLU (ambre/ocre #C27803)
 *  - 'attention' : ATTENTION / PIÈGE (rouge brique #B91C1C)
 */
import { escapeHtml } from '../utils/dom.js';
import { formatMathInline } from '../utils/mathFormat.js';

const DEFAULT_LABELS = {
  regle: 'RÈGLE',
  definition: 'DÉFINITION',
  propriete: 'PROPRIÉTÉ',
  demonstration: 'DÉMONSTRATION',
  methode: 'MÉTHODE',
  exemple: 'EXEMPLE RÉSOLU',
  attention: 'ATTENTION',
  chronologie: 'REPÈRES CHRONOLOGIQUES',
  notion: 'NOTIONS CLÉS',
  comprendre: 'À BIEN COMPRENDRE',
  problematique: 'PROBLÉMATIQUE',
  equations: 'ÉQUATIONS'
};

function resolveVariant(type) {
  const key = String(type || 'regle').toLowerCase();
  if (key === 'methode') return 'methode';
  if (key === 'exemple') return 'exemple';
  if (key === 'attention' || key === 'piege') return 'attention';
  if (key === 'chronologie') return 'chronologie';
  if (key === 'notion') return 'notion';
  if (key === 'comprendre') return 'comprendre';
  if (key === 'problematique') return 'problematique';
  if (key === 'equations') return 'equations';
  return 'regle';
}

export function renderPedagogicalBox({ type = 'regle', label = '', title = '', bodyHtml = '' } = {}) {
  if (!bodyHtml) return '';
  const variant = resolveVariant(type);
  const tagText = label || DEFAULT_LABELS[String(type || 'regle').toLowerCase()] || DEFAULT_LABELS[variant];

  return `
    <div class="ped-box ped-box--${variant}" role="region" aria-label="${escapeHtml(title || tagText)}">
      <div class="ped-box-header">
        <span class="ped-box-tag">${escapeHtml(tagText)}</span>
        ${title ? `<strong class="ped-box-title">${formatMathInline(title)}</strong>` : ''}
      </div>
      <div class="ped-box-body">
        ${bodyHtml}
      </div>
    </div>
  `;
}
