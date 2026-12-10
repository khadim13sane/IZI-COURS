import { escapeHtml } from '../../utils/dom.js';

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
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
};

/**
 * Vrai Logo officiel Daraji (carré arrondi bleu nuit bordé doré + 3 barres + point)
 */
export function renderDarajiLogoSvg(size = 38) {
  const s = Number(size) || 38;
  return `
    <svg class="brand-emblem" width="${s}" height="${s}" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="39" height="39" rx="11" fill="#1E1B4B" stroke="#E5B85B" stroke-width="1.5"/>
      <rect x="8.5" y="27" width="12" height="4.8" rx="2.4" fill="#F7F5FC"/>
      <rect x="12.5" y="19.5" width="15" height="4.8" rx="2.4" fill="#E5B85B"/>
      <rect x="16.5" y="12" width="16" height="4.8" rx="2.4" fill="#EE6F5D"/>
      <circle cx="29.5" cy="26.5" r="2.8" fill="#E5B85B"/>
    </svg>
  `;
}

export function renderLandingIcon(name, size = 20, className = '') {
  const paths = LANDING_ICONS[name] || LANDING_ICONS.book;
  const cls = className ? ` class="${escapeHtml(className)}"` : '';
  return `<svg${cls} aria-hidden="true" width="${Number(size)}" height="${Number(size)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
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
