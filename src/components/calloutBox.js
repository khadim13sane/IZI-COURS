import { escapeHtml } from '../utils/dom.js';
import { renderIcon } from './icons.js';

const CALLOUT_META = {
  definition: { label: 'Définition', iconKey: 'bookmark', className: 'callout-definition' },
  propriete: { label: 'Propriété', iconKey: 'math', className: 'callout-propriete' },
  methode: { label: 'Méthode', iconKey: 'compass', className: 'callout-methode' },
  exemple: { label: 'Exemple résolu', iconKey: 'lightbulb', className: 'callout-exemple' },
  attention: { label: 'Attention', iconKey: 'alert', className: 'callout-attention' },
  retenir: { label: 'À retenir', iconKey: 'star', className: 'callout-retenir' }
};

export function renderCalloutBox({ type = 'definition', title, body }) {
  const meta = CALLOUT_META[type] || CALLOUT_META.definition;
  const heading = title || meta.label;
  const formattedBody = escapeHtml(body || '').replace(/\n/g, '<br>');

  return `
    <aside class="callout ${meta.className}" aria-label="${escapeHtml(heading)}">
      <div class="callout-header">
        ${renderIcon(meta.iconKey, { size: 18 })}
        <span>${escapeHtml(heading)}</span>
      </div>
      <div class="callout-body">${formattedBody}</div>
    </aside>
  `;
}
