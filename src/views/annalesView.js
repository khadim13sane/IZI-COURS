import { ANNALES_PAPERS } from '../data/annales.js';
import { normalizeSubjectKey } from '../data/annales/index.js';
import {
  renderAnnalesReader,
  bindAnnalesReader,
  clearAnnaleExamTimer
} from '../components/annalesReader.js';
import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon } from '../components/icons.js';
import { escapeHtml } from '../utils/dom.js';

let examFilter = '';
let subjectFilter = '';
let yearFilter = '';

function syncFiltersFromHash() {
  if (typeof window === 'undefined') return;
  const raw = window.location.hash || '';
  const qIdx = raw.indexOf('?');
  if (qIdx === -1) return;
  const sp = new URLSearchParams(raw.slice(qIdx + 1));
  if (sp.has('exam')) examFilter = sp.get('exam') || '';
  if (sp.has('matiere')) {
    const m = normalizeSubjectKey(sp.get('matiere'));
    const match = ANNALES_PAPERS.find((p) => normalizeSubjectKey(p.subjectSlug || p.subjectId) === m);
    if (match) subjectFilter = match.subjectId;
  }
  if (sp.has('annee')) yearFilter = sp.get('annee') || '';
}

export function renderAnnalesListView() {
  clearAnnaleExamTimer();
  syncFiltersFromHash();

  const filtered = ANNALES_PAPERS.filter((paper) => {
    if (examFilter && paper.exam !== examFilter) return false;
    if (subjectFilter && paper.subjectId !== subjectFilter) return false;
    if (yearFilter && String(paper.year) !== String(yearFilter)) return false;
    return true;
  }).sort((a, b) => b.year - a.year || a.exam.localeCompare(b.exam));

  const subjects = [...new Map(ANNALES_PAPERS.map((p) => [p.subjectId, p.subjectLabel])).entries()];
  const years = [...new Set(ANNALES_PAPERS.map((p) => p.year))].sort((a, b) => b - a);

  return `
    <div class="container">
      ${renderBreadcrumb(
        [{ label: 'Accueil', href: '#/' }, { label: 'Annales BFEM & Bac' }],
        {
          title: 'DaradjiSN — Annales officielles BFEM & Baccalauréat',
          text: 'Sujets officiels (2020–2025) et corrigés détaillés sur DaradjiSN'
        }
      )}

      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div>
            <div class="cluster" style="margin-bottom:0.4rem;">
              <span class="badge badge-violet">Sessions 2020 à 2025</span>
              <span class="badge badge-coral">Mode Examen + Corrigé détaillé</span>
            </div>
            <h1>Annales BFEM &amp; Baccalauréat</h1>
            <p class="muted">
              Entraîne-toi sur les sujets complets notés sur 20 points en Mode Papier avec chronomètre, puis débloque le corrigé détaillé étape par étape.
            </p>
          </div>
          <a href="#/classe/3eme" class="btn btn-outline btn-sm">Cours de 3ème</a>
        </div>

        <div class="card" id="annales-mock-exam-banner" style="margin-bottom:1.25rem;border:1.5px solid rgba(109, 40, 217, 0.25);">
          <div class="cluster" style="justify-content:space-between;align-items:center;">
            <div class="stack-sm" style="gap:0.35rem;">
              <div class="cluster">
                <span class="badge badge-violet">BFEM · 3ème</span>
                <span class="badge badge-coral">BAC · Terminale</span>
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

        <div class="card card-lavender" style="margin-bottom:1.5rem;">
          <div class="grid grid-3">
            <div class="form-field">
              <label for="annale-exam-filter">Examen</label>
              <select id="annale-exam-filter" class="select">
                <option value="">Tous les examens (${ANNALES_PAPERS.length})</option>
                <option value="BFEM" ${examFilter === 'BFEM' ? 'selected' : ''}>BFEM (3ème)</option>
                <option value="Baccalauréat" ${examFilter === 'Baccalauréat' ? 'selected' : ''}>Baccalauréat (Terminale)</option>
              </select>
            </div>
            <div class="form-field">
              <label for="annale-subject-filter">Matière</label>
              <select id="annale-subject-filter" class="select">
                <option value="">Toutes les matières</option>
                ${subjects
                  .map(
                    ([id, label]) =>
                      `<option value="${escapeHtml(id)}" ${subjectFilter === id ? 'selected' : ''}>${escapeHtml(label)}</option>`
                  )
                  .join('')}
              </select>
            </div>
            <div class="form-field">
              <label for="annale-year-filter">Année</label>
              <select id="annale-year-filter" class="select">
                <option value="">Toutes les années (2020–2025)</option>
                ${years
                  .map(
                    (y) =>
                      `<option value="${y}" ${String(yearFilter) === String(y) ? 'selected' : ''}>Session ${y}</option>`
                  )
                  .join('')}
              </select>
            </div>
          </div>
        </div>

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
                        <span class="badge badge-indigo">${escapeHtml(paper.subjectLabel)}</span>
                      </div>
                      <span class="badge badge-success">${escapeHtml(paper.durationLabel)} · ${paper.totalPoints} pts</span>
                    </div>
                    <h2 style="font-size:1.12rem;margin:0;">${escapeHtml(paper.title)}</h2>
                    <p class="muted" style="font-size:0.9rem;margin:0;">${escapeHtml(paper.description)}</p>
                    <div class="cluster" style="justify-content:space-between;margin-top:auto;padding-top:0.5rem;">
                      <span class="muted" style="font-size:0.8rem;">${paper.exercises.length} parties · Sujet + Corrigé</span>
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
      title: 'DaradjiSN — Annales officielles BFEM & Baccalauréat',
      text: 'Sujets officiels 2020–2025 et corrigés détaillés sur DaradjiSN'
    });

    container.querySelector('#annale-exam-filter')?.addEventListener('change', (e) => {
      examFilter = e.target.value;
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
    container.querySelector('#annale-reset-filters')?.addEventListener('click', () => {
      examFilter = '';
      subjectFilter = '';
      yearFilter = '';
      renderApp();
    });
    return;
  }

  bindAnnalesReader(container, renderApp, paperId);
}
