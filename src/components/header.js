import { escapeHtml } from '../utils/dom.js';
import { renderIcon } from './icons.js';

export function renderHeader(store, currentRoute, isOnline) {
  const { profile } = store.getState();
  const activeClassHref = `#/classe/${encodeURIComponent(profile.classId || '3eme')}`;

  return `
    <div class="demo-banner" role="note">
      <strong>Plateforme de démonstration Daraji</strong> — Les cours, sujets et référentiels présentés sont des exemples fictifs illustratifs, distincts des documents officiels.
      <span class="badge ${isOnline ? 'badge-violet' : 'badge-coral'}" style="margin-left:0.5rem;">
        ${isOnline ? 'En ligne · Cache prêt' : 'Mode hors connexion actif'}
      </span>
    </div>
    <header class="site-header">
      <div class="container header-inner">
        <a href="#/" class="brand-link" aria-label="Accueil Daraji">
          <img src="./assets/logo-daraji.svg" alt="Daraji — Collège et Lycée Sénégal" class="brand-logo" width="164" height="39" />
        </a>

        <nav class="header-nav-links" aria-label="Navigation principale">
          <a href="${activeClassHref}" class="header-nav-link ${currentRoute.startsWith('/classe') ? 'is-active' : ''}">Ma classe</a>
          <a href="#/recherche" class="header-nav-link ${currentRoute.startsWith('/recherche') ? 'is-active' : ''}">Ressources</a>
          <a href="#/?ancre=bloc-tarifs" class="header-nav-link ${currentRoute.includes('bloc-tarifs') ? 'is-active' : ''}">Tarifs</a>
          <a href="#/?ancre=bloc-faq" class="header-nav-link ${currentRoute.includes('bloc-faq') ? 'is-active' : ''}">FAQ</a>
          <a href="#/suivi" class="header-nav-link ${currentRoute.startsWith('/suivi') ? 'is-active' : ''}">Suivi &amp; Sources</a>
        </nav>

        <form class="header-search" id="global-search-form" role="search" aria-label="Rechercher sur Daraji">
          <span class="header-search-icon" aria-hidden="true">
            ${renderIcon('search', { size: 18 })}
          </span>
          <label for="global-search-input" class="sr-only">Rechercher un cours, un quiz, une vidéo…</label>
          <input
            id="global-search-input"
            type="search"
            class="header-search-input"
            placeholder="Rechercher un cours, un quiz, une vidéo…"
            autocomplete="off"
          />
          <button type="submit" class="header-search-submit" aria-label="Lancer la recherche">OK</button>
          <div id="header-search-dropdown" class="search-dropdown" hidden></div>
        </form>

        <div class="header-actions">
          <a href="#/compte" class="btn btn-outline btn-sm" aria-label="Accéder au compte élève de ${escapeHtml(profile.firstName)}">
            ${renderIcon('user', { size: 17 })}
            <span>${escapeHtml(profile.firstName)} · ${escapeHtml(store.getClassById(profile.classId)?.name || '3ème')}</span>
          </a>
        </div>
      </div>
    </header>
  `;
}

export function bindHeaderEvents(root, store, navigate) {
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
