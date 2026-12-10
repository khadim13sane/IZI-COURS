import { renderIcon } from '../icons.js';
import { escapeHtml } from '../../utils/dom.js';

/**
 * Composant réutilisable LandingButton
 * Variantes : 'primary' | 'secondary' | 'outline' | 'hero-cta'
 * Inclut la micro-animation hover + click sur le CTA principal (hero-cta).
 */
export function renderLandingButton({
  label,
  href = '',
  variant = 'primary',
  iconLeft = '',
  iconRight = '',
  id = '',
  dataAttrs = {},
  fullWidth = false,
  type = 'button'
}) {
  const classes = [
    'landing-btn',
    `landing-btn--${variant}`,
    fullWidth ? 'landing-btn--full' : ''
  ]
    .filter(Boolean)
    .join(' ');

  const idAttr = id ? ` id="${escapeHtml(id)}"` : '';
  const dataStr = Object.entries(dataAttrs)
    .map(([k, v]) => ` data-${escapeHtml(k)}="${escapeHtml(String(v))}"`)
    .join('');

  const leftSvg = iconLeft ? `<span class="landing-btn__icon landing-btn__icon--left" aria-hidden="true">${renderIcon(iconLeft, { size: 18 })}</span>` : '';
  const rightSvg = iconRight ? `<span class="landing-btn__icon landing-btn__icon--right" aria-hidden="true">${renderIcon(iconRight, { size: 18 })}</span>` : '';
  const inner = `${leftSvg}<span class="landing-btn__label">${escapeHtml(label)}</span>${rightSvg}`;

  if (href) {
    return `<a href="${escapeHtml(href)}" class="${classes}"${idAttr}${dataStr}>${inner}</a>`;
  }
  return `<button type="${escapeHtml(type)}" class="${classes}"${idAttr}${dataStr}>${inner}</button>`;
}

/**
 * Effet magnétique léger au survol desktop + impulsion tactile au clic (respecte prefers-reduced-motion).
 */
export function bindLandingButtons(container) {
  if (typeof window === 'undefined') return;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

  container.querySelectorAll('.landing-btn--hero-cta, .landing-btn--primary').forEach((btn) => {
    btn.addEventListener('pointerdown', () => {
      if (reducedMotion) return;
      btn.classList.remove('is-pressed');
      void btn.offsetWidth;
      btn.classList.add('is-pressed');
    });
    btn.addEventListener('animationend', () => {
      btn.classList.remove('is-pressed');
    });

    if (!reducedMotion && window.matchMedia?.('(pointer: fine)')?.matches && btn.classList.contains('landing-btn--hero-cta')) {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.1;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.1;
        btn.style.setProperty('--btn-tx', `${dx.toFixed(1)}px`);
        btn.style.setProperty('--btn-ty', `${dy.toFixed(1)}px`);
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.setProperty('--btn-tx', '0px');
        btn.style.setProperty('--btn-ty', '0px');
      });
    }
  });
}
