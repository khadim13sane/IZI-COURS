import { renderIcon } from './icons.js';

let activeScrollHandler = null;

const SHOW_AFTER_PX = 400;
const MOVE_THRESHOLD_PX = 8;

/**
 * Le bouton n'apparaît que lorsqu'on remonte (intention de revenir en haut) et se cache
 * quand on descend : en lecture il ne recouvre ainsi jamais le texte.
 */
export function nextBackToTopVisibility({ visible, scrollTop, lastScrollTop }) {
  if (scrollTop <= SHOW_AFTER_PX) return false;
  const delta = scrollTop - lastScrollTop;
  if (delta < -MOVE_THRESHOLD_PX) return true;
  if (delta > MOVE_THRESHOLD_PX) return false;
  return visible;
}

export function renderBackToTop() {
  return `
    <button
      type="button"
      id="back-to-top-btn"
      class="back-to-top-btn"
      aria-label="Retour en haut"
      title="Retour en haut"
      aria-hidden="true"
      tabindex="-1"
    >
      ${renderIcon('arrowUp', { size: 20 })}
    </button>
  `;
}

export function bindBackToTop(root) {
  const btn = root.querySelector('#back-to-top-btn');
  if (!btn) return;

  if (activeScrollHandler) {
    window.removeEventListener('scroll', activeScrollHandler);
    document.removeEventListener('scroll', activeScrollHandler);
    activeScrollHandler = null;
  }

  let lastScrollTop = window.scrollY || document.documentElement.scrollTop || 0;
  const updateVisibility = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
    const visible = nextBackToTopVisibility({
      visible: btn.classList.contains('is-visible'),
      scrollTop,
      lastScrollTop,
    });
    if (Math.abs(scrollTop - lastScrollTop) > MOVE_THRESHOLD_PX || scrollTop <= SHOW_AFTER_PX) lastScrollTop = scrollTop;
    btn.classList.toggle('is-visible', visible);
    btn.setAttribute('aria-hidden', visible ? 'false' : 'true');
    btn.tabIndex = visible ? 0 : -1;
  };

  activeScrollHandler = updateVisibility;
  window.addEventListener('scroll', activeScrollHandler, { passive: true });
  document.addEventListener('scroll', activeScrollHandler, { passive: true });
  updateVisibility();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
