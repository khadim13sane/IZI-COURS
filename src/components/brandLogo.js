/**
 * Composant réutilisable BrandLogo — Logo officiel DaradjiSN (« Les paliers »)
 * Quatre barres alignées à gauche dessinant un D net (corail -> or).
 * Variantes :
 *  - 'horizontal' : SVG pur des 4 barres (viewBox="20 16 66 68") + texte HTML/CSS net
 *  - 'icon'       : carré arrondi bleu nuit (#15173A) + 4 barres (viewBox="0 0 100 100")
 */
import { escapeHtml } from '../utils/dom.js';

const PALIERS_PATHS = `
  <path fill="#EA5F43" d="M23 19H60a7 7 0 0 1 0 14H23Z" />
  <path fill="#F39C12" d="M23 35H74a7 7 0 0 1 0 14H23Z" />
  <path fill="#F2AE35" d="M23 51H74a7 7 0 0 1 0 14H23Z" />
  <path fill="#F7BC45" d="M23 67H60a7 7 0 0 1 0 14H23Z" />
`;

export function renderBrandLogo({
  variant = 'horizontal',
  compact = false,
  inverse = false,
  sizeVariant = 'header',
  height = 36,
  size = 40,
  className = ''
} = {}) {
  if (variant === 'icon') {
    const px = Number(size) || 40;
    const cls = ['brand-logo-icon', className].filter(Boolean).join(' ');
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${px}" height="${px}" class="${escapeHtml(cls)}" aria-hidden="true">
        <rect width="100" height="100" rx="22" fill="#15173A" />
        ${PALIERS_PATHS}
      </svg>
    `;
  }

  const h = Number(height) || 36;
  const w = Math.round(h * (66 / 68));
  const lockupCls = [
    'brand-logo-lockup',
    inverse ? 'brand-logo-lockup--inverse' : '',
    sizeVariant === 'lg' ? 'brand-logo-lockup--lg' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return `
    <span class="${escapeHtml(lockupCls)}">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="20 16 66 68" width="${w}" height="${h}" class="brand-logo-bars" aria-hidden="true">
        ${PALIERS_PATHS}
      </svg>
      <span class="brand-logo-text">
        <span class="brand-logo-wordmark">
          <span class="brand-logo-name">Daradji</span><span class="brand-logo-sn">SN</span>
        </span>
        ${compact ? '' : '<span class="brand-logo-subtitle">COLLÈGE &amp; LYCÉE</span>'}
      </span>
    </span>
  `;
}
