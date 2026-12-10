/**
 * Composant réutilisable BrandLogo — Logo officiel DaradjiSN
 * Variantes :
 *  - 'horizontal' : 7 barres corail -> doré + DaradjiSN (+ sous-titre masquable via compact)
 *  - 'icon'       : carré arrondi bleu nuit (#14173A) + 7 barres + SN doré en bas à droite
 */
import { escapeHtml } from '../utils/dom.js';

let logoGradientSeq = 0;

export function renderBrandLogo({
  variant = 'horizontal',
  compact = false,
  inverse = false,
  height = 38,
  size = 40,
  className = ''
} = {}) {
  logoGradientSeq += 1;
  const uid = `drj${logoGradientSeq}`;
  const coralId = `${uid}-coral`;
  const orangeId = `${uid}-orange`;
  const goldId = `${uid}-gold`;

  const defs = `
    <defs>
      <linearGradient id="${coralId}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#E85D44" />
        <stop offset="100%" stop-color="#F2725C" />
      </linearGradient>
      <linearGradient id="${orangeId}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#E98A24" />
        <stop offset="100%" stop-color="#F39C12" />
      </linearGradient>
      <linearGradient id="${goldId}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#EAA835" />
        <stop offset="100%" stop-color="#F5B942" />
      </linearGradient>
    </defs>
  `;

  if (variant === 'icon') {
    const px = Number(size) || 40;
    const cls = ['brand-logo-icon', className].filter(Boolean).join(' ');
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="${px}" height="${px}" class="${escapeHtml(cls)}" aria-hidden="true">
        ${defs}
        <rect x="4" y="4" width="212" height="212" rx="48" fill="#14173A" stroke="#EAA835" stroke-width="5" />
        <g transform="translate(26, 36) scale(0.86)">
          <rect x="0" y="0" width="135" height="15.5" rx="7.75" fill="url(#${coralId})" />
          <rect x="18" y="21.5" width="144" height="15.5" rx="7.75" fill="url(#${orangeId})" />
          <rect x="36" y="43" width="140" height="15.5" rx="7.75" fill="url(#${goldId})" />
          <rect x="52" y="64.5" width="130" height="15.5" rx="7.75" fill="url(#${goldId})" />
          <rect x="36" y="86" width="140" height="15.5" rx="7.75" fill="url(#${goldId})" />
          <rect x="18" y="107.5" width="144" height="15.5" rx="7.75" fill="url(#${orangeId})" />
          <rect x="0" y="129" width="135" height="15.5" rx="7.75" fill="url(#${coralId})" />
        </g>
        <text x="196" y="196" text-anchor="end" font-family="Sora, Plus Jakarta Sans, sans-serif" font-weight="800" font-size="38" letter-spacing="-1" fill="#EAA835">SN</text>
      </svg>
    `;
  }

  const h = Number(height) || 38;
  const viewBox = compact ? '0 0 560 156' : '0 0 640 180';
  const aspect = compact ? 560 / 156 : 640 / 180;
  const w = Math.round(h * aspect);
  const cls = [
    'brand-logo-svg',
    inverse ? 'brand-logo-svg--inverse' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${w}" height="${h}" class="${escapeHtml(cls)}" aria-hidden="true">
      ${defs}
      <g transform="translate(12, ${compact ? '6' : '15'})">
        <g transform="translate(8, 5)">
          <rect x="0" y="0" width="135" height="15.5" rx="7.75" fill="url(#${coralId})" />
          <rect x="18" y="21.5" width="144" height="15.5" rx="7.75" fill="url(#${orangeId})" />
          <rect x="36" y="43" width="140" height="15.5" rx="7.75" fill="url(#${goldId})" />
          <rect x="52" y="64.5" width="130" height="15.5" rx="7.75" fill="url(#${goldId})" />
          <rect x="36" y="86" width="140" height="15.5" rx="7.75" fill="url(#${goldId})" />
          <rect x="18" y="107.5" width="144" height="15.5" rx="7.75" fill="url(#${orangeId})" />
          <rect x="0" y="129" width="135" height="15.5" rx="7.75" fill="url(#${coralId})" />
        </g>
        <g transform="translate(210, ${compact ? '98' : '88'})">
          <text x="0" y="0" font-family="Sora, Plus Jakarta Sans, sans-serif" font-weight="800" font-size="56" letter-spacing="-1.5">
            <tspan fill="currentColor">Daradji</tspan><tspan fill="#EAA835">SN</tspan>
          </text>
          ${
            compact
              ? ''
              : `<text x="2" y="28" font-family="Sora, Plus Jakarta Sans, sans-serif" font-weight="600" font-size="14" letter-spacing="3.5" fill="currentColor" opacity="0.72">6e À LA TERMINALE · COLLÈGE &amp; LYCÉE</text>`
          }
        </g>
      </g>
    </svg>
  `;
}
