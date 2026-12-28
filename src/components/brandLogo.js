/**
 * Composant réutilisable BrandLogo — Logo officiel DaradjiSN (« B2 · D en paliers »)
 * Lettre D géométrique découpée en 4 paliers (corail -> or).
 * Variantes :
 *  - 'horizontal' : SVG pur du D en 4 paliers (viewBox="20 16 66 68") + texte HTML/CSS net
 *  - 'icon'       : carré arrondi bleu nuit (#15173A) + D en 4 paliers (viewBox="0 0 100 100")
 */
import { escapeHtml } from '../utils/dom.js';

let logoClipSeq = 0;

function renderDEnPaliersBars(clipId) {
  return `
    <clipPath id="${clipId}"><path d="M23 19H48C68 19 82 32 82 50S68 81 48 81H23Z" /></clipPath>
    <rect x="23" y="19" width="59" height="12.875" clip-path="url(#${clipId})" fill="#EA5F43" />
    <rect x="23" y="35.375" width="59" height="12.875" clip-path="url(#${clipId})" fill="#F39C12" />
    <rect x="23" y="51.75" width="59" height="12.875" clip-path="url(#${clipId})" fill="#F2AE35" />
    <rect x="23" y="68.125" width="59" height="12.875" clip-path="url(#${clipId})" fill="#F7BC45" />
  `;
}

export function renderBrandLogo({
  variant = 'horizontal',
  compact = false,
  inverse = false,
  sizeVariant = 'header',
  height = 36,
  size = 40,
  className = ''
} = {}) {
  logoClipSeq += 1;
  const clipId = `drj-d-${logoClipSeq}`;

  if (variant === 'icon') {
    const px = Number(size) || 40;
    const cls = ['brand-logo-icon', className].filter(Boolean).join(' ');
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${px}" height="${px}" class="${escapeHtml(cls)}" aria-hidden="true">
        <rect width="100" height="100" rx="22" fill="#15173A" />
        ${renderDEnPaliersBars(clipId)}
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
        ${renderDEnPaliersBars(clipId)}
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
