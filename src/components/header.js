import { escapeHtml } from '../utils/dom.js';
import { renderIcon } from './icons.js';
import { getCurrentUser } from '../lib/supabase.js';
import { openAuthModal } from './authModal.js';

export function getActiveTheme() {
  try {
    const saved = localStorage.getItem('daraji:theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function applyTheme(theme) {
  const next = theme === 'dark' ? 'dark' : 'light';
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = next;
  }
  try {
    localStorage.setItem('daraji:theme', next);
  } catch {
    // ignore storage errors
  }
  return next;
}

function isDemoBannerDismissed() {
  try {
    return localStorage.getItem('daraji:demoBannerDismissed') === '1';
  } catch {
    return false;
  }
}

export function renderHeader(store, currentRoute, isOnline) {
  const { profile } = store.getState();
  const activeClassHref = `#/classe/${encodeURIComponent(profile.classId || '3eme')}`;
  const isDark = getActiveTheme() === 'dark';
  const bannerHidden = isDemoBannerDismissed();
  const assistantOpen = typeof window !== 'undefined' && Boolean(window.__darajiAssistantOpen);
  const animateLogo = typeof window !== 'undefined' && !window.__darajiLogoAnimated;

  return `
    ${
      bannerHidden
        ? ''
        : `<div class="demo-banner" id="demo-banner" role="note">
            <span class="demo-banner-text">
              <strong>Daraji</strong> · Prototype éducatif ·
              <span class="badge ${isOnline ? 'badge-violet' : 'badge-coral'}">
                ${isOnline ? 'En ligne' : 'Hors connexion'}
              </span>
            </span>
            <button type="button" id="dismiss-demo-banner" class="demo-banner-close" aria-label="Fermer le bandeau d’information" title="Fermer">×</button>
          </div>`
    }
    <header class="site-header">
      <div class="container header-inner">
        <a href="#/" class="brand-link" id="brand-logo-link" aria-label="Accueil Daraji">
          <svg class="brand-emblem ${animateLogo ? 'is-animating' : ''}" width="38" height="38" viewBox="0 0 42 42" fill="none" aria-hidden="true">
            <defs>
              <clipPath id="brand-emblem-clip">
                <rect x="1.5" y="1.5" width="39" height="39" rx="11"/>
              </clipPath>
            </defs>
            <rect class="brand-frame" x="1.5" y="1.5" width="39" height="39" rx="11" fill="#1E1B4B" stroke="var(--gold-500)" stroke-width="1.4"/>
            <g clip-path="url(#brand-emblem-clip)">
              <rect class="brand-bar brand-bar-1" x="8.5" y="27" width="12" height="4.8" rx="2.4" fill="#F7F5FC"/>
              <rect class="brand-bar brand-bar-2" x="12.5" y="19.5" width="15" height="4.8" rx="2.4" fill="#E5B85B"/>
              <rect class="brand-bar brand-bar-3" x="16.5" y="12" width="16" height="4.8" rx="2.4" fill="#EE6F5D"/>
              <circle class="brand-dot" cx="29.5" cy="26.5" r="2.8" fill="#E5B85B"/>
              <rect class="brand-shimmer" x="-20" y="0" width="14" height="46" fill="rgba(229, 184, 91, 0.24)" transform="skewX(-22)"/>
            </g>
          </svg>
          <span class="brand-text">
            <span class="brand-name">Daraji</span>
            <span class="brand-sub">COLLÈGE &amp; LYCÉE · SN</span>
          </span>
        </a>

        <nav class="header-nav-links" aria-label="Navigation principale">
          <a href="${activeClassHref}" class="header-nav-link ${currentRoute.startsWith('/classe') ? 'is-active' : ''}">Ma classe</a>
          <a href="#/annales" class="header-nav-link ${currentRoute.startsWith('/annales') ? 'is-active' : ''}">Annales</a>
          <a href="#/recherche" class="header-nav-link ${currentRoute.startsWith('/recherche') ? 'is-active' : ''}">Ressources</a>
          <a href="#/?ancre=bloc-tarifs" class="header-nav-link ${currentRoute.includes('bloc-tarifs') ? 'is-active' : ''}">Tarifs</a>
          <a href="#/?ancre=bloc-faq" class="header-nav-link ${currentRoute.includes('bloc-faq') ? 'is-active' : ''}">FAQ</a>
          <a href="#/suivi" class="header-nav-link ${currentRoute.startsWith('/suivi') ? 'is-active' : ''}">Suivi</a>
        </nav>

        <form class="header-search" id="global-search-form" role="search" aria-label="Rechercher sur Daraji">
          <span class="header-search-icon" aria-hidden="true">
            ${renderIcon('search', { size: 18 })}
          </span>
          <label for="global-search-input" class="sr-only">Rechercher un cours, un quiz...</label>
          <input
            id="global-search-input"
            type="search"
            class="header-search-input"
            placeholder="Rechercher un cours, un quiz..."
            autocomplete="off"
          />
          <button type="submit" class="header-search-submit" aria-label="Lancer la recherche">OK</button>
          <div id="header-search-dropdown" class="search-dropdown" hidden></div>
        </form>

        <div class="header-actions">
          <button
            type="button"
            id="header-assistant-btn"
            class="btn btn-soft btn-sm"
            style="white-space:nowrap;"
            aria-label="Ouvrir l’Assistant Daraji"
            title="Assistant Daraji — Ton tuteur d’étude IA"
          >
            ${renderIcon('sparkles', { size: 16 })}
            <span class="assistant-btn-label">Assistant Daraji</span>
          </button>
          <button
            type="button"
            id="theme-toggle-btn"
            class="btn btn-outline btn-sm"
            aria-label="${isDark ? 'Passer au thème clair' : 'Passer au thème sombre'}"
            aria-pressed="${isDark ? 'true' : 'false'}"
            title="Changer de thème (Clair / Sombre)"
          >
            ${renderIcon(isDark ? 'sun' : 'moon', { size: 16 })}
            <span class="theme-toggle-label">${isDark ? 'Clair' : 'Sombre'}</span>
          </button>
          <a href="#/compte" class="btn btn-outline btn-sm header-profile-btn" aria-label="Accéder au compte élève de ${escapeHtml(profile.firstName)}">
            ${renderIcon('user', { size: 17 })}
            <span>${escapeHtml(profile.firstName)} · ${escapeHtml(profile.seriesLabel || store.getClassById(profile.classId)?.name || '3ème')}</span>
          </a>
          ${
            !getCurrentUser()
              ? `<button
                  type="button"
                  id="header-auth-btn"
                  class="btn btn-primary btn-sm header-auth-btn"
                  aria-label="Se connecter à Daraji"
                >
                  Se connecter
                </button>`
              : ''
          }
          <button
            type="button"
            id="header-mobile-menu-btn"
            class="btn btn-outline btn-sm header-mobile-menu-btn"
            aria-expanded="false"
            aria-controls="header-mobile-drawer"
            aria-label="Ouvrir le menu de navigation"
          >
            ${renderIcon('menu', { size: 18 })}
          </button>
        </div>
      </div>

      <div id="header-mobile-drawer" class="header-mobile-drawer" hidden>
        <nav class="container header-mobile-nav" aria-label="Navigation mobile">
          <a href="${activeClassHref}" class="header-mobile-link ${currentRoute.startsWith('/classe') ? 'is-active' : ''}">Ma classe</a>
          <a href="#/annales" class="header-mobile-link ${currentRoute.startsWith('/annales') ? 'is-active' : ''}">Annales</a>
          <a href="#/recherche" class="header-mobile-link ${currentRoute.startsWith('/recherche') ? 'is-active' : ''}">Ressources</a>
          <a href="#/?ancre=bloc-tarifs" class="header-mobile-link ${currentRoute.includes('bloc-tarifs') ? 'is-active' : ''}">Tarifs</a>
          <a href="#/?ancre=bloc-faq" class="header-mobile-link ${currentRoute.includes('bloc-faq') ? 'is-active' : ''}">FAQ</a>
          <a href="#/suivi" class="header-mobile-link ${currentRoute.startsWith('/suivi') ? 'is-active' : ''}">Suivi</a>
          ${
            !getCurrentUser()
              ? `<button type="button" id="header-mobile-auth-btn" class="btn btn-primary btn-sm header-mobile-auth-btn">Se connecter / Créer un compte</button>`
              : ''
          }
        </nav>
      </div>
    </header>
  `;
}

export function bindHeaderEvents(root, store, navigate) {
  if (typeof window !== 'undefined') {
    window.__darajiLogoAnimated = true;
  }

  const brandLink = root.querySelector('#brand-logo-link');
  brandLink?.addEventListener('click', () => {
    brandLink.classList.remove('is-tapped');
    void brandLink.offsetWidth;
    brandLink.classList.add('is-tapped');
  });

  const dismissBtn = root.querySelector('#dismiss-demo-banner');
  dismissBtn?.addEventListener('click', () => {
    try {
      localStorage.setItem('daraji:demoBannerDismissed', '1');
    } catch {
      // ignore storage errors
    }
    root.querySelector('#demo-banner')?.remove();
  });

  root.querySelector('#header-auth-btn')?.addEventListener('click', () => {
    openAuthModal();
  });

  const mobileMenuBtn = root.querySelector('#header-mobile-menu-btn');
  const mobileDrawer = root.querySelector('#header-mobile-drawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const nextOpen = mobileDrawer.hidden;
      mobileDrawer.hidden = !nextOpen;
      mobileMenuBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      mobileMenuBtn.innerHTML = renderIcon(nextOpen ? 'close' : 'menu', { size: 18 });
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.innerHTML = renderIcon('menu', { size: 18 });
      });
    });
    mobileDrawer.querySelector('#header-mobile-auth-btn')?.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileMenuBtn.innerHTML = renderIcon('menu', { size: 18 });
      openAuthModal();
    });
  }

  const themeBtn = root.querySelector('#theme-toggle-btn');
  themeBtn?.addEventListener('click', () => {
    const next = applyTheme(getActiveTheme() === 'dark' ? 'light' : 'dark');
    const isDark = next === 'dark';
    themeBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    themeBtn.setAttribute('aria-label', isDark ? 'Passer au thème clair' : 'Passer au thème sombre');
    themeBtn.innerHTML = `${renderIcon(isDark ? 'sun' : 'moon', { size: 16 })}<span class="theme-toggle-label">${isDark ? 'Clair' : 'Sombre'}</span>`;
  });

  const form = root.querySelector('#global-search-form');
  const input = root.querySelector('#global-search-input');
  const dropdown = root.querySelector('#header-search-dropdown');

  if (!form || !input || !dropdown) return;

  const renderSuggestions = (query) => {
    const q = query.trim();
    if (q.length < 2) {
      dropdown.hidden = true;
      dropdown.innerHTML = '';
      return;
    }

    const matches = store.getLessonsByFilter({ query: q }).slice(0, 6);
    if (!matches.length) {
      dropdown.innerHTML = `<div class="muted" style="padding:0.65rem 0.8rem;font-size:0.9rem;">Aucun résultat immédiat pour « ${escapeHtml(q)} ». Appuie sur Entrée pour rechercher.</div>`;
      dropdown.hidden = false;
      return;
    }

    dropdown.innerHTML = matches
      .map((item) => {
        const cls = store.getClassById(item.classId)?.name || '';
        const subj = store.getSubjectById(item.subjectId)?.name || '';
        const cat = store.getCategoryById(item.categoryId)?.name || '';
        return `
          <button type="button" class="search-dropdown-item" data-lesson-id="${escapeHtml(item.id)}">
            <span>
              <strong style="display:block;color:var(--indigo-900);">${escapeHtml(item.title)}</strong>
              <span class="muted" style="font-size:0.82rem;">${escapeHtml(cls)} · ${escapeHtml(subj)} · ${escapeHtml(cat)}</span>
            </span>
            <span class="badge badge-violet">Ouvrir</span>
          </button>
        `;
      })
      .join('');
    dropdown.hidden = false;
  };

  input.addEventListener('input', (e) => renderSuggestions(e.target.value));

  dropdown.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lesson-id]');
    if (!btn) return;
    dropdown.hidden = true;
    navigate(`#/lecon/${encodeURIComponent(btn.dataset.lessonId)}`);
  });

  document.addEventListener('click', (e) => {
    if (!form.contains(e.target)) {
      dropdown.hidden = true;
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    dropdown.hidden = true;
    const q = input.value.trim();
    navigate(q ? `#/recherche?q=${encodeURIComponent(q)}` : '#/recherche');
  });
}
