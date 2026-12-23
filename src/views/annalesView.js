import { ANNALES_PAPERS } from '../data/annales.js';
import { BAC_SERIES_LIST, normalizeSubjectKey } from '../data/annales/index.js';
import {
  renderAnnalesReader,
  bindAnnalesReader,
  clearAnnaleExamTimer
} from '../components/annalesReader.js';
import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon } from '../components/icons.js';
import { escapeHtml } from '../utils/dom.js';

let lockedExam = '';
let examFilter = '';
let seriesFilter = '';
let subjectFilter = '';
let yearFilter = '';
let lastSyncedKey = null;

function normalizeExamParam(value) {
  const v = String(value || '').trim().toLowerCase();
  if (!v) return '';
  if (v === 'bfem' || v === '3eme' || v === '3ème') return 'BFEM';
  if (v === 'bac' || v === 'baccalauréat' || v === 'baccalaureat' || v === 'terminale' || v === 'tle') {
    return 'Baccalauréat';
  }
  return '';
}

function syncFiltersFromHash(options = {}) {
  const raw = typeof window !== 'undefined' ? window.location.hash || '' : '';
  const lockedClassId = options.lockedClassId || '';
  const syncKey = `${raw}::${lockedClassId}`;

  // Les paramètres d'URL ne s'appliquent qu'à l'arrivée sur une nouvelle route :
  // ils ne doivent pas écraser les clics manuels sur les filtres dans la même vue.
  if (syncKey === lastSyncedKey) return;
  lastSyncedKey = syncKey;

  // Toujours réinitialiser les filtres à chaque changement de route / point d'entrée
  // afin qu'un ancien contexte (ex. 3ème) ne reste jamais collé sur l'onglet global Annales.
  lockedExam = '';
  examFilter = '';
  seriesFilter = '';
  subjectFilter = '';
  yearFilter = '';

  const qIdx = raw.indexOf('?');
  const sp = qIdx !== -1 ? new URLSearchParams(raw.slice(qIdx + 1)) : new URLSearchParams();

  // 1. Détection du verrouillage contextuel (route classe ou paramètres ?exam= / ?classe=)
  const fromLockedClass = normalizeExamParam(lockedClassId);
  const fromClassParam = normalizeExamParam(sp.get('classe'));
  const fromExamParam = normalizeExamParam(sp.get('exam'));
  const contextExam = fromLockedClass || fromClassParam || fromExamParam;

  if (contextExam) {
    lockedExam = contextExam;
    examFilter = contextExam;
  }

  // 2. Paramètres secondaires (série, matière, session)
  if (sp.has('serie') && examFilter !== 'BFEM') {
    seriesFilter = sp.get('serie') || '';
  }
  if (sp.has('matiere')) {
    const m = normalizeSubjectKey(sp.get('matiere'));
    const scope = lockedExam ? ANNALES_PAPERS.filter((p) => p.exam === lockedExam) : ANNALES_PAPERS;
    const match = scope.find((p) => normalizeSubjectKey(p.subjectSlug || p.subjectId) === m);
    if (match) subjectFilter = normalizeSubjectKey(match.subjectSlug || match.subjectId);
  }
  // « annee » (historique) ou « session » (ex. #/annales?session=2026)
  if (sp.has('annee')) yearFilter = sp.get('annee') || '';
  else if (sp.has('session')) yearFilter = sp.get('session') || '';
}

export function renderAnnalesListView(options = {}) {
  clearAnnaleExamTimer();
  syncFiltersFromHash(options);

  const activeExam = lockedExam || examFilter;
  const scopedPapers = lockedExam ? ANNALES_PAPERS.filter((p) => p.exam === lockedExam) : ANNALES_PAPERS;
  const isBfemContext = lockedExam === 'BFEM';
  const isBacContext = lockedExam === 'Baccalauréat';

  const filtered = scopedPapers
    .filter((paper) => {
      if (activeExam && paper.exam !== activeExam) return false;
      if (seriesFilter) {
        if (paper.exam !== 'Baccalauréat') return false;
        const codes = paper.seriesCodes || [];
        if (!codes.includes(seriesFilter)) return false;
      }
      if (subjectFilter && normalizeSubjectKey(paper.subjectSlug || paper.subjectId) !== subjectFilter) {
        return false;
      }
      if (yearFilter && String(paper.year) !== String(yearFilter)) return false;
      return true;
    })
    .sort((a, b) => b.year - a.year || a.exam.localeCompare(b.exam) || a.subjectLabel.localeCompare(b.subjectLabel));

  // Matières et sessions strictement calculées dans le périmètre affiché
  const subjectPool = activeExam ? scopedPapers.filter((p) => p.exam === activeExam) : scopedPapers;
  const subjectMap = new Map();
  subjectPool.forEach((p) => {
    const key = normalizeSubjectKey(p.subjectSlug || p.subjectId);
    if (!subjectMap.has(key)) subjectMap.set(key, p.subjectLabel);
  });
  const subjects = [...subjectMap.entries()].sort((a, b) => a[1].localeCompare(b[1]));

  const years = [
    ...new Set(
      subjectPool
        .map((p) => Number(p.year))
        .filter(Number.isFinite)
    )
  ].sort((a, b) => b - a);

  const rangeLabel = years.length ? `${years[years.length - 1]}–${years[0]}` : '2020–2026';
  const scopeRangeLabel = (() => {
    const all = scopedPapers.map((p) => Number(p.year)).filter(Number.isFinite);
    return all.length ? `${Math.min(...all)}–${Math.max(...all)}` : '2020–2026';
  })();

  const totalBfem = ANNALES_PAPERS.filter((p) => p.exam === 'BFEM').length;
  const totalBac = ANNALES_PAPERS.filter((p) => p.exam === 'Baccalauréat').length;

  const pageTitle = isBfemContext
    ? 'Annales BFEM (3ème)'
    : isBacContext
    ? 'Annales du Baccalauréat (Terminale)'
    : 'Annales BFEM & Baccalauréat';

  const pageDescription = isBfemContext
    ? `Entraîne-toi sur les ${scopedPapers.length} sujets du BFEM (3ème · sessions ${scopeRangeLabel}), notés sur 20 points avec chronomètre et corrigés détaillés étape par étape.`
    : isBacContext
    ? `Entraîne-toi sur les ${scopedPapers.length} annales du Baccalauréat (Terminale · sessions ${scopeRangeLabel}), notées sur 20 points avec sujets officiels Office du Bac et corrigés détaillés.`
    : `Entraîne-toi sur les ${ANNALES_PAPERS.length} annales du BAC et sujets du BFEM (${scopeRangeLabel}), notés sur 20 points avec chronomètre calibré sur la durée réelle de l’épreuve, puis débloque le corrigé détaillé.`;

  const breadcrumbItems = isBfemContext
    ? [
        { label: 'Accueil', href: '#/' },
        { label: '3ème', href: '#/classe/3eme' },
        { label: 'Annales BFEM' }
      ]
    : isBacContext
    ? [
        { label: 'Accueil', href: '#/' },
        { label: 'Terminale', href: '#/classe/terminale' },
        { label: 'Annales BAC' }
      ]
    : [{ label: 'Accueil', href: '#/' }, { label: 'Annales BFEM & Bac' }];

  const showBacSeriesFilter = !isBfemContext && activeExam !== 'BFEM';

  return `
    <div class="container">
      ${renderBreadcrumb(breadcrumbItems, {
        title: `DaradjiSN — ${pageTitle}`,
        text: `${pageTitle} (${scopeRangeLabel}) avec corrigés détaillés sur DaradjiSN`
      })}

      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div>
            <div class="cluster" style="margin-bottom:0.4rem;">
              <span class="badge badge-violet">Sessions ${scopeRangeLabel.replace('–', ' à ')}</span>
              ${
                isBfemContext
                  ? `<span class="badge badge-indigo">BFEM · 3ème · ${scopedPapers.length} sujets</span>`
                  : isBacContext
                  ? `<span class="badge badge-coral">BAC · Terminale · ${scopedPapers.length} sujets</span>`
                  : `<span class="badge badge-coral">BFEM (${totalBfem}) &amp; BAC (${totalBac}) · ${ANNALES_PAPERS.length} sujets</span>`
              }
            </div>
            <h1>${escapeHtml(pageTitle)}</h1>
            <p class="muted">${escapeHtml(pageDescription)}</p>
          </div>
          <div class="cluster">
            ${
              isBfemContext
                ? `<a href="#/classe/3eme" class="btn btn-outline btn-sm">Cours 3ème</a>
                   <a href="#/annales" class="btn btn-outline btn-sm">Toutes les annales</a>`
                : isBacContext
                ? `<a href="#/classe/terminale" class="btn btn-outline btn-sm">Cours Terminale</a>
                   <a href="#/annales" class="btn btn-outline btn-sm">Toutes les annales</a>`
                : `<a href="#/classe/3eme" class="btn btn-outline btn-sm">Cours 3ème</a>
                   <a href="#/classe/terminale" class="btn btn-outline btn-sm">Cours Terminale</a>`
            }
          </div>
        </div>

        <div class="card" id="annales-mock-exam-banner" style="margin-bottom:1.25rem;border:1.5px solid rgba(109, 40, 217, 0.25);">
          <div class="cluster" style="justify-content:space-between;align-items:center;">
            <div class="stack-sm" style="gap:0.35rem;">
              <div class="cluster">
                ${isBfemContext ? '<span class="badge badge-violet">BFEM · 3ème</span>' : ''}
                ${isBacContext ? '<span class="badge badge-coral">BAC · Terminale</span>' : ''}
                ${
                  !lockedExam
                    ? '<span class="badge badge-violet">BFEM · 3ème</span><span class="badge badge-coral">BAC · Terminale</span>'
                    : ''
                }
              </div>
              <h2 style="font-size:1.2rem;margin:0;">Mode Examen Blanc Chronométré</h2>
              <p class="muted" style="font-size:0.9rem;margin:0;">
                Choisis une matière, un format (20 min Express ou Conditions réelles), rédige ou photographie ton brouillon sans voir la correction, puis obtiens ta note sur 20 façon correcteur officiel.
              </p>
            </div>
            <a href="#/examen-blanc" class="btn btn-primary" id="annales-launch-mock-exam">
              ${renderIcon('play', { size: 17 })}
              <span>Lancer un Examen Blanc</span>
            </a>
          </div>
        </div>

        <div class="card card-lavender stack-md" style="margin-bottom:1.5rem;">
          <div class="grid ${lockedExam ? 'grid-2' : 'grid-3'}">
            ${
              !lockedExam
                ? `<div class="form-field">
                    <label for="annale-exam-filter">Examen</label>
                    <select id="annale-exam-filter" class="select">
                      <option value="">Tous les examens (${ANNALES_PAPERS.length})</option>
                      <option value="BFEM" ${examFilter === 'BFEM' ? 'selected' : ''}>BFEM (3ème · ${totalBfem})</option>
                      <option value="Baccalauréat" ${examFilter === 'Baccalauréat' ? 'selected' : ''}>Baccalauréat (Terminale · ${totalBac})</option>
                    </select>
                  </div>`
                : ''
            }
            <div class="form-field">
              <label for="annale-subject-filter">Matière</label>
              <select id="annale-subject-filter" class="select">
                <option value="">Toutes les matières (${subjects.length})</option>
                ${subjects
                  .map(
                    ([id, label]) =>
                      `<option value="${escapeHtml(id)}" ${subjectFilter === id ? 'selected' : ''}>${escapeHtml(label)}</option>`
                  )
                  .join('')}
              </select>
            </div>
            <div class="form-field">
              <label for="annale-year-filter">Session</label>
              <select id="annale-year-filter" class="select">
                <option value="">Toutes les sessions (${rangeLabel})</option>
                ${years
                  .map(
                    (y) =>
                      `<option value="${y}" ${String(yearFilter) === String(y) ? 'selected' : ''}>Session ${y}</option>`
                  )
                  .join('')}
              </select>
            </div>
          </div>

          <div class="ar-filter-row">
            <span class="ar-filter-label">Session :</span>
            <div class="ar-filter-pills" role="group" aria-label="Filtrer par session">
              <button type="button" class="ar-filter-pill ${!yearFilter ? 'is-active' : ''}" data-annale-year="">Toutes (${scopedPapers.length})</button>
              ${years
                .map(
                  (y) =>
                    `<button type="button" class="ar-filter-pill ${String(yearFilter) === String(y) ? 'is-active' : ''}" data-annale-year="${y}">${y}</button>`
                )
                .join('')}
            </div>
          </div>

          ${
            showBacSeriesFilter
              ? `<div class="ar-filter-row">
                  <span class="ar-filter-label">Série BAC :</span>
                  <div class="ar-filter-pills" role="group" aria-label="Filtrer par série du Baccalauréat">
                    <button type="button" class="ar-filter-pill ${!seriesFilter ? 'is-active' : ''}" data-annale-series="">Toutes séries</button>
                    ${BAC_SERIES_LIST.map(
                      (s) =>
                        `<button type="button" class="ar-filter-pill ${seriesFilter === s ? 'is-active' : ''}" data-annale-series="${s}">Série ${s}</button>`
                    ).join('')}
                  </div>
                </div>`
              : ''
          }
        </div>

        <p class="muted" style="font-size:0.88rem;margin:0 0 0.85rem;">
          <strong>${filtered.length}</strong> sujet${filtered.length > 1 ? 's' : ''} affiché${filtered.length > 1 ? 's' : ''} sur ${scopedPapers.length}
        </p>

        ${
          filtered.length
            ? `<div class="grid grid-2">
                ${filtered
                  .map(
                    (paper) => `
                  <article class="card card-interactive stack-sm">
                    <div class="cluster" style="justify-content:space-between;">
                      <div class="cluster">
                        <span class="badge ${paper.exam === 'BFEM' ? 'badge-violet' : 'badge-coral'}">${escapeHtml(paper.exam)} · ${paper.year}</span>
                        ${paper.series ? `<span class="badge badge-indigo">${escapeHtml(paper.series)}</span>` : ''}
                        <span class="badge badge-indigo">${escapeHtml(paper.subjectLabel)}</span>
                      </div>
                    </div>
                    <h2 style="font-size:1.12rem;margin:0;">${escapeHtml(paper.title)}</h2>
                    <p class="muted" style="font-size:0.9rem;margin:0;">${escapeHtml(paper.description)}</p>
                    <div class="cluster" style="gap:0.4rem;">
                      <span class="badge badge-success">${escapeHtml(paper.durationLabel || 'Épreuve 1er groupe')}${paper.coefficient ? ` · Coeff ${paper.coefficient}` : ''}</span>
                      <span class="badge badge-violet">${
                        paper.format === 'official-pdf'
                          ? paper.correctionPdfUrl
                            ? 'PDF officiel · Sujet + Corrigé'
                            : 'PDF officiel · Sujet'
                          : 'Sujet + Corrigé détaillé'
                      }</span>
                    </div>
                    <div class="cluster" style="justify-content:space-between;margin-top:auto;padding-top:0.5rem;">
                      <span class="muted" style="font-size:0.8rem;">${
                        paper.format === 'official-pdf'
                          ? escapeHtml(paper.sourceLabel || 'Office du Bac (UCAD)')
                          : `${(paper.exercises || []).length} partie${(paper.exercises || []).length > 1 ? 's' : ''} · /${paper.totalPoints || 20} pts`
                      }</span>
                      <a href="#/annales/${encodeURIComponent(paper.id)}" class="btn btn-primary btn-sm">Ouvrir le sujet</a>
                    </div>
                  </article>
                `
                  )
                  .join('')}
              </div>`
            : `<div class="card">
                <p class="muted">Aucun sujet ne correspond à ces filtres pour le moment.</p>
                <button type="button" id="annale-reset-filters" class="btn btn-outline btn-sm" style="align-self:flex-start;">Réinitialiser les filtres</button>
              </div>`
        }
      </section>
    </div>
  `;
}

export function renderAnnaleDetailView(paperId) {
  return renderAnnalesReader(paperId);
}

export function bindAnnalesView(container, renderApp, paperId = null) {
  if (!paperId) {
    bindBreadcrumbShare(container, {
      title: 'DaradjiSN — Annales BAC officielles & sujets d’entraînement BFEM',
      text: 'Annales BAC et sujets d’entraînement BFEM 2020–2026 avec corrigés détaillés sur DaradjiSN'
    });

    container.querySelector('#annale-exam-filter')?.addEventListener('change', (e) => {
      if (lockedExam) return;
      examFilter = e.target.value;
      if (examFilter === 'BFEM') seriesFilter = '';
      if (
        yearFilter &&
        !ANNALES_PAPERS.some((p) => (!examFilter || p.exam === examFilter) && String(p.year) === String(yearFilter))
      ) {
        yearFilter = '';
      }
      if (
        subjectFilter &&
        !ANNALES_PAPERS.some(
          (p) =>
            (!examFilter || p.exam === examFilter) &&
            normalizeSubjectKey(p.subjectSlug || p.subjectId) === subjectFilter
        )
      ) {
        subjectFilter = '';
      }
      renderApp();
    });
    container.querySelector('#annale-subject-filter')?.addEventListener('change', (e) => {
      subjectFilter = e.target.value;
      renderApp();
    });
    container.querySelector('#annale-year-filter')?.addEventListener('change', (e) => {
      yearFilter = e.target.value;
      renderApp();
    });
    container.querySelectorAll('[data-annale-year]').forEach((btn) => {
      btn.addEventListener('click', () => {
        yearFilter = btn.dataset.annaleYear || '';
        renderApp();
      });
    });
    container.querySelectorAll('[data-annale-series]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (lockedExam === 'BFEM') return;
        seriesFilter = btn.dataset.annaleSeries || '';
        if (seriesFilter && !lockedExam) examFilter = 'Baccalauréat';
        renderApp();
      });
    });
    container.querySelector('#annale-reset-filters')?.addEventListener('click', () => {
      examFilter = lockedExam || '';
      seriesFilter = '';
      subjectFilter = '';
      yearFilter = '';
      renderApp();
    });
    return;
  }

  bindAnnalesReader(container, renderApp, paperId);
}
