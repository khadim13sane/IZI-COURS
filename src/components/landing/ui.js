import { escapeHtml } from '../../utils/dom.js';
import { renderBrandLogo } from '../brandLogo.js';

const LANDING_ICONS = {
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h8"/><path d="M8 11h5"/>',
  bookOpen: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  bookX: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="m9 9.5 6 5"/><path d="m15 9.5-6 5"/>',
  phoneOff: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/><path d="m9 9 6 6"/><path d="m15 9-6 6"/>',
  helpCircle: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  shieldCheck: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  unlock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  wifiOff: '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  arrowUpRight: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
  calculator: '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="8" x2="8.01" y1="12" y2="12"/><line x1="12" x2="12.01" y1="12" y2="12"/><line x1="16" x2="16.01" y1="12" y2="12"/><line x1="8" x2="8.01" y1="16" y2="16"/><line x1="12" x2="12.01" y1="16" y2="16"/><line x1="16" x2="16.01" y1="16" y2="16"/>',
  feather: '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" x2="2" y1="8" y2="22"/><line x1="17.5" x2="9" y1="15" y2="15"/>',
  flask: '<path d="M10 2v7.31"/><path d="M14 9.3V2"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  landmark: '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  languages: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
  brain: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>',
  trendingUp: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  clipboardList: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
};

/**
 * Logo officiel DaradjiSN (délègue au composant central BrandLogo)
 */
export function renderDarajiLogoSvg(size = 40) {
  return renderBrandLogo({ variant: 'icon', size });
}

/**
 * Badges logos SVG officiels Wave (#1DC4FF) et Orange Money (#FF6600)
 */
export function renderWaveBadgeSvg() {
  return `
    <span class="ld-pay-badge ld-pay-badge--wave" aria-label="Paiement par Wave">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#FFFFFF" fill-opacity="0.22"/>
        <path d="M5.5 13.2c1.4-2.8 2.8-2.8 4.2 0s2.8 2.8 4.2 0 2.8-2.8 4.6 0" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span>Wave</span>
    </span>
  `;
}

export function renderOrangeMoneyBadgeSvg() {
  return `
    <span class="ld-pay-badge ld-pay-badge--om" aria-label="Paiement par Orange Money">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#111111" fill-opacity="0.22"/>
        <path d="M7 9h9m0 0-2.5-2.5M16 9l-2.5 2.5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M17 15H8m0 0 2.5-2.5M8 15l2.5 2.5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span>Orange Money</span>
    </span>
  `;
}

// Teinte duotone (même principe que icons.js), calée sur les formes Lucide de cette bibliothèque.
const LANDING_TINT = {
  book: '<path d="M6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  bookOpen: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  phoneOff: '<rect width="14" height="20" x="5" y="2" rx="2"/>',
  helpCircle: '<circle cx="12" cy="12" r="10"/>',
  globe: '<circle cx="12" cy="12" r="10"/>',
  bot: '<rect width="16" height="12" x="4" y="8" rx="2"/>',
  shieldCheck: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/>',
  unlock: '<rect width="18" height="11" x="3" y="11" rx="2"/>',
  award: '<circle cx="12" cy="8" r="6"/>',
  calculator: '<rect width="16" height="20" x="4" y="2" rx="2"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>',
  feather: '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/>'
};
function landingTint(name) {
  return LANDING_TINT[name] ? `<g fill="currentColor" fill-opacity="0.2" stroke="none">${LANDING_TINT[name]}</g>` : '';
}

export function renderLandingIcon(name, size = 20, className = '') {
  const paths = LANDING_ICONS[name] || LANDING_ICONS.book;
  const cls = className ? ` class="${escapeHtml(className)}"` : '';
  return `<svg${cls} aria-hidden="true" width="${Number(size)}" height="${Number(size)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${landingTint(name)}${paths}</svg>`;
}

/**
 * Composant réutilisable Button (variantes : primary, secondary, cta-hero, ghost)
 */
export function renderLandingButton({
  label,
  href = '',
  variant = 'primary',
  iconLeft = '',
  iconRight = '',
  fullWidth = false,
  className = '',
  attrs = ''
}) {
  const classes = [
    'ld-btn',
    `ld-btn--${variant}`,
    fullWidth ? 'ld-btn--full' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  const leftSvg = iconLeft ? renderLandingIcon(iconLeft, 18) : '';
  const rightSvg = iconRight
    ? renderLandingIcon(iconRight, 18, iconRight === 'arrowRight' ? 'ld-btn-arrow' : '')
    : '';

  const inner = `${leftSvg}<span>${escapeHtml(label)}</span>${rightSvg}`;

  if (href) {
    return `<a href="${escapeHtml(href)}" class="${escapeHtml(classes)}" ${attrs}>${inner}</a>`;
  }
  return `<button type="button" class="${escapeHtml(classes)}" ${attrs}>${inner}</button>`;
}

/**
 * Composant réutilisable Badge
 */
export function renderLandingBadge({ text, variant = 'neutral', dot = false, className = '' }) {
  const cls = ['ld-badge', `ld-badge--${variant}`, className].filter(Boolean).join(' ');
  return `<span class="${escapeHtml(cls)}">${dot ? '<span class="ld-badge--dot" aria-hidden="true"></span>' : ''}<span>${escapeHtml(text)}</span></span>`;
}

/**
 * Composant réutilisable SectionHeader
 */
export function renderSectionHeader({
  title,
  subtitle = '',
  align = 'left',
  inverse = false,
  actionHtml = ''
}) {
  const titleCls = `ld-section-title${inverse ? ' ld-section-title--inverse' : ''}`;
  const subCls = `ld-section-subtitle${inverse ? ' ld-section-subtitle--inverse' : ''}`;

  if (actionHtml) {
    return `
      <div class="ld-section-header-row ld-reveal">
        <div class="ld-section-header">
          <h2 class="${titleCls}">${escapeHtml(title)}</h2>
          ${subtitle ? `<p class="${subCls}">${escapeHtml(subtitle)}</p>` : ''}
        </div>
        ${actionHtml}
      </div>
    `;
  }

  const wrapCls = `ld-section-header${align === 'center' ? ' ld-section-header--center' : ''} ld-reveal`;
  return `
    <div class="${wrapCls}">
      <h2 class="${titleCls}">${escapeHtml(title)}</h2>
      ${subtitle ? `<p class="${subCls}">${subtitle}</p>` : ''}
    </div>
  `;
}
