import { renderLandingButton } from './ui.js';
import { renderBrandLogo } from '../brandLogo.js';
import { getCurrentUser } from '../../lib/supabase.js';
import { openAuthModal } from '../authModal.js';

const NAV_LINKS = [
  { href: '#probleme', label: 'Pourquoi DaradjiSN' },
  { href: '#fonctionnalites', label: 'Fonctionnalités' },
  { href: '#methode', label: 'Méthode' },
  { href: '#tarifs', label: 'Tarifs FCFA' }
];

export function renderLandingHeader(store) {
  const activeClassId = store.getState().profile?.classId || '3eme';
  const isLoggedIn = Boolean(getCurrentUser());

  return `
    <header class="ld-header is-over-hero" id="ld-header">
      <div class="ld-container ld-header-inner">
        <a href="#/" class="ld-brand" aria-label="Accueil DaradjiSN">
          <span class="ld-brand-logo ld-brand-logo--default">${renderBrandLogo({ variant: 'horizontal', compact: false, height: 40 })}</span>
          <span class="ld-brand-logo ld-brand-logo--inverse">${renderBrandLogo({ variant: 'horizontal', compact: false, inverse: true, height: 40 })}</span>
        </a>

        <nav class="ld-pill-nav" aria-label="Navigation principale">
          ${NAV_LINKS.map(
            (l) => `<a href="${l.href}" class="ld-pill-link" data-ld-scroll="${l.href.slice(1)}">${l.label}</a>`
          ).join('')}
        </nav>

        <div class="ld-header-actions">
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
            variant: 'primary',
            className: 'ld-header-start'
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
    const hero = container.querySelector('#ld-hero');
    const onScroll = () => {
      // 1) tout en haut : transparent ; 2) défilement sur le hero : sombre opaque ;
      // 3) hero dépassé : clair opaque (aucun chevauchement texte / menu)
      const y = window.scrollY;
      const heroEnd = hero ? hero.offsetHeight - header.offsetHeight : 0;
      const pastHero = y >= heroEnd;
      header.classList.toggle('is-over-hero', !pastHero);
      header.classList.toggle('is-scrolled-dark', !pastHero && y > 24);
      header.classList.toggle('is-scrolled-light', pastHero);
    };
    window.__ldScrollHandler = onScroll;
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
}
