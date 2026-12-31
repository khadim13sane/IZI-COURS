import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon, hasIcon } from '../components/icons.js';
import { escapeHtml } from '../utils/dom.js';
import { renderPassBannerSection } from '../components/landing/PassBannerSection.js';
import { isCloudPassActive } from '../lib/cloud.js';
import { isAdminMode } from './adminView.js';

const CLASS_HERO_CONFIG = {
  '6eme': {
    sticker: '6e',
    titleLight: 'Tout le programme pour bien démarrer ',
    titleBold: 'ta 6ème !',
    featuredTitle: 'RÉVISE TOUTE TA 6ÈME AVEC DARADJISN',
    featuredMeta: 'Cours, TD verrouillés & Quiz illimités',
    featuredHref: '#/tarifs'
  },
  '5eme': {
    sticker: '5e',
    titleLight: 'Tout le programme pour consolider ',
    titleBold: 'ta 5ème !',
    featuredTitle: 'RÉVISE TOUTE TA 5ÈME AVEC DARADJISN',
    featuredMeta: 'Cours, TD verrouillés & Quiz illimités',
    featuredHref: '#/tarifs'
  },
  '4eme': {
    sticker: '4e',
    titleLight: 'Tout le programme pour réussir ',
    titleBold: 'ta 4ème !',
    featuredTitle: 'RÉVISE TOUTE TA 4ÈME AVEC DARADJISN',
    featuredMeta: 'Cours, TD verrouillés & Quiz illimités',
    featuredHref: '#/tarifs'
  },
  '3eme': {
    sticker: '3e',
    titleLight: 'Tout le programme pour réussir ',
    titleBold: 'ta 3ème et ton BFEM !',
    featuredTitle: 'PRÉPARE TON BFEM AVEC DARADJISN',
    featuredMeta: 'Annales 2020–2025 · Examens blancs',
    featuredHref: '#/classe/3eme/annales'
  },
  seconde: {
    sticker: '2de',
    titleLight: 'Tout le programme pour réussir ',
    titleBold: 'ta Seconde !',
    featuredTitle: 'RÉVISE TOUTE TA SECONDE AVEC DARADJISN',
    featuredMeta: 'Cours Lycée, TD & Méthodo',
    featuredHref: '#/tarifs',
    series: [
      { id: 'all', label: 'Toutes séries', subjects: null },
      { id: 'S', label: 'Série S', subjects: ['mathematiques', 'physique-chimie', 'svt', 'francais', 'anglais', 'histoire', 'geographie'] },
      { id: 'L', label: 'Série L', subjects: ['francais', 'anglais', 'histoire', 'geographie', 'mathematiques', 'svt'] }
    ]
  },
  premiere: {
    sticker: '1re',
    titleLight: 'Tout le programme pour réussir ',
    titleBold: 'ta Première !',
    featuredTitle: 'RÉVISE TOUTE TA PREMIÈRE AVEC DARADJISN',
    featuredMeta: 'Cours, TD, Méthodo & Dissertations',
    featuredHref: '#/tarifs',
    series: [
      { id: 'all', label: 'Toutes séries', subjects: null },
      { id: 'S1', label: 'S1 / S2', subjects: ['mathematiques', 'physique-chimie', 'svt', 'francais', 'anglais', 'histoire', 'geographie'] },
      { id: 'L1', label: 'L1 / L2', subjects: ['francais', 'philosophie', 'histoire', 'geographie', 'anglais', 'mathematiques'] },
      { id: 'G', label: 'Série STEG', subjects: ['economie', 'mathematiques', 'francais', 'anglais', 'histoire', 'geographie'] }
    ]
  },
  terminale: {
    sticker: 'Tle',
    titleLight: 'Tout le programme pour réussir ',
    titleBold: 'ta Terminale et ton BAC !',
    featuredTitle: 'PRÉPARE TON BAC AVEC DARADJISN',
    featuredMeta: 'Annales du Bac · Examens blancs',
    featuredHref: '#/classe/terminale/annales',
    series: [
      { id: 'all', label: 'Toutes séries', subjects: null },
      { id: 'S1', label: 'S1', subjects: ['mathematiques', 'physique-chimie', 'svt', 'philosophie', 'francais', 'anglais', 'histoire', 'geographie'] },
      { id: 'S2', label: 'S2', subjects: ['svt', 'physique-chimie', 'mathematiques', 'philosophie', 'francais', 'anglais', 'histoire', 'geographie'] },
      { id: 'L1', label: 'L1 / L2', subjects: ['francais', 'philosophie', 'histoire', 'geographie', 'anglais', 'mathematiques'] },
      { id: 'G', label: 'Série STEG', subjects: ['economie', 'mathematiques', 'francais', 'philosophie', 'anglais', 'histoire', 'geographie'] }
    ]
  }
};

function renderGradCapIcon() {
  return `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`;
}

function renderStickerSvg(label) {
  return `
    <svg class="cp-sticker-svg" viewBox="0 0 220 130" aria-hidden="true">
      <text x="110" y="96" text-anchor="middle" class="cp-sticker-text">${escapeHtml(label)}</text>
    </svg>
  `;
}

export function renderClassView(store, classId) {
  const cls = store.getClassById(classId);
  if (!cls) {
    return `
      <div class="container section">
        <div class="card">
          <h1>Classe introuvable</h1>
          <p class="muted">La classe demandée n’existe pas dans le catalogue actuel.</p>
          <a href="#/" class="btn btn-primary">Retour à l’accueil</a>
        </div>
      </div>
    `;
  }

  const cfg = CLASS_HERO_CONFIG[cls.id] || {
    sticker: cls.name.slice(0, 3),
    titleLight: 'Tout le programme pour réussir ',
    titleBold: `ta ${cls.name} !`,
    featuredTitle: `RÉVISE TOUTE TA ${cls.name.toUpperCase()} AVEC DARADJISN`,
    featuredMeta: 'Cours, TD verrouillés & Quiz illimités',
    featuredHref: '#/tarifs'
  };

  const subjects = cls.subjects
    .map((sid) => store.getSubjectById(sid))
    .filter(Boolean);
  const stats = store.getProgressStats(cls.id);

  return `
    <div class="cp-page" id="class-page-${escapeHtml(cls.id)}">
      <section class="cp-hero">
        <div class="container">
          ${renderBreadcrumb(
            [{ label: 'Accueil', href: '#/' }, { label: cls.name }],
            { title: `DaradjiSN — Classe de ${cls.name}`, text: `Découvre les matières de ${cls.name} sur DaradjiSN.` }
          )}

          <div class="cp-hero-grid">
            <div class="cp-hero-copy">
              <h1 class="cp-hero-title">
                <span class="cp-hero-title-light">${escapeHtml(cfg.titleLight)}</span><span class="cp-hero-title-bold">${escapeHtml(cfg.titleBold)}</span>
              </h1>
              <p class="cp-hero-sub">
                Toutes les matières du programme officiel sénégalais. Cours clairs, TD à corrigés verrouillés, quiz interactifs, flashcards et annales avec corrigés. En route vers la Mention !
              </p>
              <div class="cp-progress-pill" aria-label="Progression dans la classe">
                <span class="cp-progress-text">
                  Progression : ${stats.completed} / ${stats.total} leçons · ${stats.percent} %
                </span>
                <div class="cp-progress-bar-wrap">
                  <div class="cp-progress-bar-fill" style="--cp-pct:${stats.percent}%;"></div>
                </div>
              </div>
            </div>

            <div class="cp-hero-sticker-wrap">
              ${renderStickerSvg(cfg.sticker)}
            </div>
          </div>
        </div>
      </section>

      <section class="cp-subjects-section">
        <div class="container">
          <div class="cp-subjects-head">
            <h2 class="cp-subjects-heading">
              <span aria-hidden="true">↓</span>
              <span>TOUTES LES MATIÈRES</span>
            </h2>

            <form class="cp-search-form" id="cp-class-search-form" role="search">
              <span class="cp-search-icon" aria-hidden="true">${renderIcon('search', { size: 15 })}</span>
              <input
                type="search"
                id="cp-class-search-input"
                class="cp-search-input"
                placeholder="Rechercher dans cette classe"
                aria-label="Rechercher dans cette classe"
                autocomplete="off"
              />
            </form>
          </div>

          ${
            cfg.series
              ? `<div class="cp-series-bar" role="group" aria-label="Filtrer par série">
                  <span class="cp-series-label">Série :</span>
                  ${cfg.series
                    .map(
                      (s, idx) => `
                    <button
                      type="button"
                      class="cp-series-pill ${idx === 0 ? 'is-active' : ''}"
                      data-cp-series="${escapeHtml(s.id)}"
                      aria-pressed="${idx === 0 ? 'true' : 'false'}"
                    >
                      ${escapeHtml(s.label)}
                    </button>
                  `
                    )
                    .join('')}
                </div>`
              : ''
          }

          <div class="cp-subjects-grid" id="cp-subjects-grid">
            <a href="${escapeHtml(cfg.featuredHref)}" class="cp-subject-pill-card cp-subject-pill-card--featured" data-cp-featured="1">
              <span class="cp-subject-icon cp-tone--featured" aria-hidden="true">
                ${renderGradCapIcon()}
              </span>
              <span class="cp-subject-info">
                <span class="cp-subject-name">${escapeHtml(cfg.featuredTitle)}</span>
                <span class="cp-subject-meta">${escapeHtml(cfg.featuredMeta)}</span>
              </span>
            </a>

            ${subjects
              .map((subj) => {
                const count = store.countChapters(cls.id, subj.id);
                const iconKey = hasIcon(subj.iconKey) ? subj.iconKey : 'book';
                const toneKey = [
                  'mathematiques',
                  'francais',
                  'physique-chimie',
                  'svt',
                  'histoire',
                  'geographie',
                  'anglais',
                  'philosophie',
                  'economie'
                ].includes(subj.id)
                  ? subj.id
                  : 'default';

                return `
                  <a
                    href="#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}"
                    class="cp-subject-pill-card subj-ac--${toneKey}"
                    data-cp-subject-id="${escapeHtml(subj.id)}"
                    data-cp-subject-name="${escapeHtml(subj.name.toLowerCase())}"
                  >
                    <span class="cp-subject-icon cp-tone--${escapeHtml(toneKey)}" aria-hidden="true">
                      ${renderIcon(iconKey, { size: 40 })}
                    </span>
                    <span class="cp-subject-info">
                      <span class="cp-subject-name">${escapeHtml(subj.name)}</span>
                      <span class="cp-subject-meta">${count} leçon${count > 1 ? 's' : ''}</span>
                    </span>
                  </a>
                `;
              })
              .join('')}
          </div>

          <div id="cp-empty-search" class="cp-empty-search" hidden>
            Aucune matière ne correspond à ta recherche. Appuie sur Entrée pour chercher dans toutes les leçons de ${escapeHtml(cls.name)}.
          </div>
        </div>
      </section>

      <div class="cp-pass-banner-wrap">
        ${
          isCloudPassActive() && !isAdminMode()
            ? `<div class="container">
                <div class="cp-active-pass-pill" id="cp-active-pass-badge">
                  ${renderIcon('check', { size: 15 })}
                  <span>Pass Daradji actif — Accès illimité à tous tes cours, TD et Assistant IA</span>
                </div>
              </div>`
            : renderPassBannerSection({ ctaHref: '#/tarifs', scrollTarget: '' })
        }
      </div>
    </div>
  `;
}

export function bindClassView(container, store, classId) {
  const cls = store.getClassById(classId);
  if (!cls) return;

  bindBreadcrumbShare(container, {
    title: `DaradjiSN — Classe de ${cls.name}`,
    text: `Matières et révisions de ${cls.name} sur DaradjiSN`
  });

  const cfg = CLASS_HERO_CONFIG[cls.id] || {};
  const searchForm = container.querySelector('#cp-class-search-form');
  const searchInput = container.querySelector('#cp-class-search-input');
  const emptyEl = container.querySelector('#cp-empty-search');
  const cards = [...container.querySelectorAll('[data-cp-subject-id]')];
  const seriesBtns = [...container.querySelectorAll('[data-cp-series]')];

  let activeSeriesId = 'all';

  const applyFilters = () => {
    const q = (searchInput?.value || '').trim().toLowerCase();
    const activeSeries = cfg.series?.find((s) => s.id === activeSeriesId);
    const allowedSubjects = activeSeries?.subjects || null;
    let visibleCount = 0;

    cards.forEach((card) => {
      const sid = card.dataset.cpSubjectId || '';
      const sname = card.dataset.cpSubjectName || '';
      const matchesSeries = !allowedSubjects || allowedSubjects.includes(sid);
      const matchesQuery = !q || sname.includes(q) || sid.includes(q);
      const show = matchesSeries && matchesQuery;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    if (emptyEl) {
      emptyEl.hidden = visibleCount > 0;
    }
  };

  searchInput?.addEventListener('input', applyFilters);

  searchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = (searchInput?.value || '').trim();
    if (q) {
      window.location.hash = `#/recherche?class=${encodeURIComponent(cls.id)}&q=${encodeURIComponent(q)}`;
    }
  });

  seriesBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSeriesId = btn.dataset.cpSeries || 'all';
      seriesBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      applyFilters();
    });
  });
}
