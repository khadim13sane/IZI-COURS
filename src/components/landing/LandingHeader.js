import { renderLandingButton, renderLandingIcon } from './ui.js';
import { getCurrentUser } from '../../lib/supabase.js';
import { openAuthModal } from '../authModal.js';

const NAV_LINKS = [
  { href: '#probleme', label: 'Pourquoi Daraji' },
  { href: '#fonctionnalites', label: 'Fonctionnalités' },
  { href: '#methode', label: 'Comment ça marche' },
  { href: '#tarifs', label: 'Tarifs FCFA' },
  { href: '#temoignages', label: 'Témoignages' }
];

export function renderLandingHeader(store) {
  const activeClassId = store.getState().profile?.classId || '3eme';
  const isLoggedIn = Boolean(getCurrentUser());

  return `
    <header class="ld-header" id="ld-header">
      <div class="ld-container ld-header-inner">
        <a href="#/" class="ld-brand" aria-label="Accueil Daraji">
          <span class="ld-brand-mark" aria-hidden="true">
            ${renderLandingIcon('book', 22)}
          </span>
          <span class="ld-brand-copy">
            <span class="ld-brand-name">Daraji</span>
            <span class="ld-brand-sub">6ème → Terminale</span>
          </span>
        </a>

        <nav class="ld-pill-nav" aria-label="Navigation principale">
          ${NAV_LINKS.map(
            (l) => `<a href="${l.href}" class="ld-pill-link" data-ld-scroll="${l.href.slice(1)}">${l.label}</a>`
          ).join('')}
        </nav>

        <div class="ld-header-actions">
          ${renderLandingButton({
            label: 'Aperçu de cours',
            variant: 'ghost',
            className: 'ld-desktop-only-btn',
            attrs: 'data-open-preview'
          })}
          ${
            !isLoggedIn
              ? renderLandingButton({
                  label: 'Se connecter',
                  variant: 'ghost',
                  className: 'ld-desktop-only-btn',
                  attrs: 'id="ld-header-auth-btn"'
                })
              : ''
          }
          ${renderLandingButton({
            label: isLoggedIn ? 'Mon espace' : 'Commencer',
            href: `#/classe/${activeClassId}`,
            variant: 'primary'
          })}

          <button
            type="button"
            id="ld-burger-btn"
            class="ld-burger-btn"
            aria-expanded="false"
            aria-controls="ld-mobile-drawer"
            aria-label="Ouvrir le menu"
          >
            <span class="ld-burger-line"></span>
            <span class="ld-burger-line"></span>
          </button>
        </div>
      </div>

      <div class="ld-mobile-drawer" id="ld-mobile-drawer">
        <div class="ld-mobile-drawer-inner">
          <nav class="ld-mobile-nav" aria-label="Navigation mobile">
            ${NAV_LINKS.map(
              (l) => `<a href="${l.href}" class="ld-mobile-link" data-ld-scroll="${l.href.slice(1)}">${l.label}</a>`
            ).join('')}
            <div class="ld-mobile-actions">
              ${renderLandingButton({
                label: 'Voir un aperçu de cours',
                variant: 'secondary',
                fullWidth: true,
                attrs: 'data-open-preview'
              })}
              ${
                !isLoggedIn
                  ? renderLandingButton({
                      label: 'Se connecter',
                      variant: 'ghost',
                      fullWidth: true,
                      attrs: 'id="ld-mobile-auth-btn"'
                    })
                  : ''
              }
            </div>
          </nav>
        </div>
      </div>
    </header>
  `;
}

export function bindLandingHeader(container) {
  const header = container.querySelector('#ld-header');
  const burgerBtn = container.querySelector('#ld-burger-btn');
  const drawer = container.querySelector('#ld-mobile-drawer');

  const closeDrawer = () => {
    drawer?.classList.remove('is-open');
    burgerBtn?.classList.remove('is-open');
    burgerBtn?.setAttribute('aria-expanded', 'false');
  };

  burgerBtn?.addEventListener('click', () => {
    const willOpen = !drawer?.classList.contains('is-open');
    drawer?.classList.toggle('is-open', willOpen);
    burgerBtn.classList.toggle('is-open', willOpen);
    burgerBtn.setAttribute('aria-expanded', String(willOpen));
  });

  // Scroll fluide sur ancres internes sans casser le routeur hash (#/)
  container.querySelectorAll('[data-ld-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.dataset.ldScroll;
      const target = targetId ? container.querySelector(`#${targetId}`) : null;
      if (target) {
        e.preventDefault();
        closeDrawer();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  container.querySelector('#ld-header-auth-btn')?.addEventListener('click', () => {
    openAuthModal();
  });

  container.querySelector('#ld-mobile-auth-btn')?.addEventListener('click', () => {
    closeDrawer();
    openAuthModal();
  });

  // Flou + ombre au scroll (nettoyé proprement si on change de vue)
  if (typeof window !== 'undefined' && header) {
    if (window.__ldScrollHandler) {
      window.removeEventListener('scroll', window.__ldScrollHandler);
    }
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.__ldScrollHandler = onScroll;
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
}
