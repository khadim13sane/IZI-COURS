import { renderIcon } from './icons.js';

let activeScrollHandler = null;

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
    activeScrollHandler = null;
  }

  const updateVisibility = () => {
    const visible = window.scrollY > 300;
    btn.classList.toggle('is-visible', visible);
    btn.setAttribute('aria-hidden', visible ? 'false' : 'true');
    btn.tabIndex = visible ? 0 : -1;
  };

  activeScrollHandler = updateVisibility;
  window.addEventListener('scroll', activeScrollHandler, { passive: true });
  updateVisibility();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
