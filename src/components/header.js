import { displayFirstName } from '../utils/profileName.js';
import { escapeHtml } from '../utils/dom.js';
import { renderIcon } from './icons.js';
import { getCurrentUser, signOutCloud } from '../lib/cloud.js';
import { openAuthModal } from './authModal.js';
import { renderBrandLogo } from './brandLogo.js';
import { hasActivePass } from '../lib/passAccess.js';
import { isAssistantBlocked } from '../lib/examFocusLock.js';

const THEME_STORAGE_KEY = 'daraji:theme:v2';

export function getActiveTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export function applyTheme(theme, { persist = true } = {}) {
  const next = theme === 'dark' ? 'dark' : 'light';
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = next;
  }
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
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
  // Connecté : prénom du compte (ou début de l'email) ; invité : prénom du profil local.
  const cloudUser = getCurrentUser();
  const displayName = displayFirstName(cloudUser, profile);
  const activeClassHref = `#/classe/${encodeURIComponent(profile.classId || '3eme')}`;
  const isDark = getActiveTheme() === 'dark';
  const bannerHidden = isDemoBannerDismissed();
  const assistantOpen = typeof window !== 'undefined' && Boolean(window.__darajiAssistantOpen);
  const assistantBlocked = isAssistantBlocked();
  const animateLogo = typeof window !== 'undefined' && !window.__darajiLogoAnimated;

  return `
    ${
      bannerHidden
        ? ''
        : `<div class="demo-banner" id="demo-banner" role="note">
            <span class="demo-banner-text">
              <strong>DaradjiSN</strong> · Programme officiel Sénégal ·
              <span class="badge ${isOnline ? 'badge-violet' : 'badge-coral'}">
                ${isOnline ? 'En ligne' : 'Hors connexion'}
              </span>
            </span>
            <button type="button" id="dismiss-demo-banner" class="demo-banner-close" aria-label="Fermer le bandeau d’information" title="Fermer">×</button>
          </div>`
    }
    <header class="site-header">
      <div class="container header-inner">
        <a href="#/" class="brand-link" id="brand-logo-link" aria-label="Accueil DaradjiSN">
          ${renderBrandLogo({ variant: 'horizontal', compact: true, height: 34 })}
        </a>

        <nav class="header-nav-links" aria-label="Navigation principale">
          <a href="${activeClassHref}" class="header-nav-link ${currentRoute.startsWith('/classe') ? 'is-active' : ''}">Ma classe</a>
          <a href="#/annales" class="header-nav-link ${currentRoute.startsWith('/annales') ? 'is-active' : ''}">Annales</a>
          <a href="#/recherche" class="header-nav-link ${currentRoute.startsWith('/recherche') ? 'is-active' : ''}">Ressources</a>
          ${hasActivePass() ? '' : `<a href="#/tarifs" class="header-nav-link ${currentRoute.startsWith('/tarifs') || currentRoute.includes('bloc-tarifs') ? 'is-active' : ''}">Tarifs</a>`}
        </nav>

        <form class="header-search" id="global-search-form" role="search" aria-label="Rechercher sur DaradjiSN">
          <span class="header-search-icon" aria-hidden="true">
            ${renderIcon('search', { size: 18 })}
          </span>
          <label for="global-search-input" class="sr-only">Rechercher...</label>
          <input
            id="global-search-input"
            type="search"
            class="header-search-input"
            placeholder="Rechercher..."
            autocomplete="off"
          />
          <button type="submit" class="header-search-submit" aria-label="Lancer la recherche">OK</button>
          <div id="header-search-dropdown" class="search-dropdown" hidden></div>
        </form>

        <div class="header-actions">
          <button
            type="button"
            id="header-assistant-btn"
            class="btn btn-soft btn-sm${assistantBlocked ? ' is-exam-locked' : ''}"
            style="white-space:nowrap;"
            aria-label="${assistantBlocked ? 'Assistant Daradji indisponible pendant l’épreuve' : 'Ouvrir l’Assistant Daradji'}"
            title="${assistantBlocked ? 'Indisponible pendant l’épreuve' : 'Assistant Daradji — Ton tuteur d’étude IA'}"
            ${assistantBlocked ? 'aria-disabled="true"' : ''}
          >
            ${renderIcon(assistantBlocked ? 'lock' : 'sparkles', { size: 16 })}
            <span class="assistant-btn-label">Assistant Daradji</span>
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
          <a href="#/compte" class="btn btn-outline btn-sm header-profile-btn" aria-label="${displayName ? `Accéder au compte élève de ${escapeHtml(displayName)}` : 'Accéder à mon compte élève'}">
            ${renderIcon('user', { size: 17 })}
            <span>${displayName ? `${escapeHtml(displayName)} · ` : ''}${escapeHtml(profile.seriesLabel || store.getClassById(profile.classId)?.name || '3ème')}</span>
          </a>
          ${
            getCurrentUser()
              ? `<button
                  type="button"
                  id="header-signout-btn"
                  class="btn btn-outline btn-sm header-signout-btn"
                  aria-label="Se déconnecter de DaradjiSN"
                  title="Se déconnecter"
                >
                  ${renderIcon('log-out', { size: 16 })}
                  <span class="header-signout-label">Déconnexion</span>
                </button>`
              : ''
          }
          ${
            !getCurrentUser()
              ? `<button
                  type="button"
                  id="header-auth-btn"
                  class="btn btn-primary btn-sm"
                  style="white-space:nowrap;"
                  aria-label="Se connecter à DaradjiSN"
                >
                  Se connecter
                </button>`
              : ''
          }
        </div>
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

  root.querySelector('#header-signout-btn')?.addEventListener('click', async (event) => {
    const btn = event.currentTarget;
    btn.disabled = true;
    try {
      await signOutCloud();
    } catch {
      // hors connexion : on recharge quand même, la session locale sera relue
    }
    window.location.hash = '#/';
    window.location.reload();
  });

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


/** Met à jour le bouton de l'assistant sans recharger la page (changement du verrou d'épreuve). */
export function syncAssistantButton(root = document) {
  const btn = root.querySelector('#header-assistant-btn');
  if (!btn) return;
  const blocked = isAssistantBlocked();
  btn.classList.toggle('is-exam-locked', blocked);
  btn.setAttribute('aria-label', blocked ? 'Assistant Daradji indisponible pendant l’épreuve' : 'Ouvrir l’Assistant Daradji');
  btn.setAttribute('title', blocked ? 'Indisponible pendant l’épreuve' : 'Assistant Daradji — Ton tuteur d’étude IA');
  if (blocked) btn.setAttribute('aria-disabled', 'true');
  else btn.removeAttribute('aria-disabled');
  const svg = btn.querySelector('svg');
  if (svg) {
    const tmp = document.createElement('span');
    tmp.innerHTML = renderIcon(blocked ? 'lock' : 'sparkles', { size: 16 });
    const next = tmp.firstElementChild;
    if (next) svg.replaceWith(next);
  }
}
