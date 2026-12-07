import { ANNALES_PAPERS } from '../data/annales.js';
import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon } from '../components/icons.js';
import { escapeHtml } from '../utils/dom.js';
import { formatExerciseContent } from '../utils/mathFormat.js';

let examFilter = '';
let subjectFilter = '';
let yearFilter = '';
let activeTimerId = null;

function clearExamTimer() {
  if (activeTimerId) {
    window.clearInterval(activeTimerId);
    activeTimerId = null;
  }
}

function formatChrono(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

export function renderAnnalesListView() {
  clearExamTimer();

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
          title: 'Daraji — Annales BFEM & Baccalauréat',
          text: 'Sujets types complets (2020–2025) et corrigés détaillés sur Daraji'
        }
      )}

      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div>
            <div class="cluster" style="margin-bottom:0.4rem;">
              <span class="badge badge-violet">Sessions 2020 à 2025</span>
              <span class="badge badge-coral">Sujet complet + correction en bas</span>
            </div>
            <h1>Annales BFEM &amp; Baccalauréat</h1>
            <p class="muted">
              Chaque fiche présente d’abord l’épreuve complète (tous les exercices et le barème sur 20 points), puis la correction détaillée regroupée en bas de page.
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
                <span class="badge badge-indigo">Nouveau</span>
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
                  <article class="card card-interactive">
                    <div class="cluster" style="justify-content:space-between;">
                      <div class="cluster">
                        <span class="badge ${paper.exam === 'BFEM' ? 'badge-violet' : 'badge-coral'}">${escapeHtml(paper.exam)} · ${paper.year}</span>
                        <span class="badge badge-indigo">${escapeHtml(paper.series)}</span>
                      </div>
                      <span class="badge badge-success">${escapeHtml(paper.statusLabel)}</span>
                    </div>
                    <h2 style="font-size:1.2rem;">${escapeHtml(paper.title)}</h2>
                    <p class="muted" style="font-size:0.93rem;flex:1;">${escapeHtml(paper.description)}</p>
                    <div class="cluster" style="justify-content:space-between;font-size:0.85rem;color:var(--indigo-500);">
                      <span>Durée : <strong>${escapeHtml(paper.durationLabel)}</strong></span>
                      <span>Barème : <strong>${paper.totalPoints} pts</strong></span>
                      <span>${paper.exercises.length} exercice${paper.exercises.length > 1 ? 's' : ''}</span>
                    </div>
                    <div class="cluster">
                      <a href="#/annales/${encodeURIComponent(paper.id)}" class="btn btn-primary" style="flex:1;">
                        Ouvrir le sujet complet
                      </a>
                      <a href="#/examen-blanc?paper=${encodeURIComponent(paper.id)}" class="btn btn-outline btn-sm">
                        Examen blanc
                      </a>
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
  clearExamTimer();
  const paper = ANNALES_PAPERS.find((p) => p.id === paperId);

  if (!paper) {
    return `
      <div class="container section">
        <div class="card">
          <h1>Sujet introuvable</h1>
          <p class="muted">Ce sujet d’annale n’existe pas ou a été déplacé.</p>
          <a href="#/annales" class="btn btn-primary" style="align-self:flex-start;">Retour aux annales</a>
        </div>
      </div>
    `;
  }

  return `
    <div class="container">
      ${renderBreadcrumb(
        [
          { label: 'Accueil', href: '#/' },
          { label: 'Annales BFEM & Bac', href: '#/annales' },
          { label: paper.title }
        ],
        {
          title: `Daraji — ${paper.title}`,
          text: `${paper.title} (${paper.durationLabel} · ${paper.totalPoints} pts)`
        }
      )}

      <article class="lesson-paper" style="margin-top:0.5rem;">
        <header class="stack-sm">
          <div class="cluster">
            <span class="badge ${paper.exam === 'BFEM' ? 'badge-violet' : 'badge-coral'}">${escapeHtml(paper.exam)} · ${paper.year}</span>
            <span class="badge badge-indigo">${escapeHtml(paper.series)}</span>
            <span class="badge badge-success">${escapeHtml(paper.statusLabel)}</span>
          </div>
          <h1>${escapeHtml(paper.title)}</h1>
          <p style="font-size:1.02rem;color:var(--indigo-700);">${escapeHtml(paper.description)}</p>

          <div class="exercise-pagination" style="margin-top:0.75rem;">
            <div class="cluster">
              <span class="badge badge-indigo">Durée conseillée : ${escapeHtml(paper.durationLabel)}</span>
              <span class="badge badge-violet">Total : ${paper.totalPoints} points</span>
            </div>
            <div class="cluster" id="exam-chrono-controls">
              <span id="exam-chrono-display" class="badge badge-coral" aria-live="off">${formatChrono(paper.durationMinutes * 60)}</span>
              <button type="button" id="exam-chrono-toggle" class="btn btn-outline btn-sm">Démarrer le chrono</button>
              <button type="button" id="exam-chrono-reset" class="btn btn-outline btn-sm">Réinitialiser</button>
            </div>
          </div>

          <div class="cluster">
            <a href="#bloc-correction-annale" id="annale-jump-solution" class="btn btn-soft btn-sm">Aller à la correction en bas</a>
            <a href="#/annales" class="btn btn-outline btn-sm">Tous les sujets (2020–2025)</a>
          </div>
        </header>

        <section class="lesson-section" id="annale-sujet-complet">
          <h2 class="cluster" style="gap:0.5rem;">${renderIcon('exercises', { size: 22 })} <span>Sujet complet</span></h2>
          <p class="muted" style="margin-top:0.35rem;">Traite l’ensemble des exercices ci-dessous au brouillon avant de consulter la correction en bas de page.</p>
          <div style="margin-top:0.9rem;">
            ${paper.exercises
              .map(
                (ex) => `
              <article class="exercise-card">
                <div class="cluster" style="justify-content:space-between;">
                  <h3>${escapeHtml(ex.title)}</h3>
                  <span class="badge badge-indigo">${ex.points} pt${ex.points > 1 ? 's' : ''}</span>
                </div>
                <div class="exercise-statement" style="margin-top:0.55rem;">${formatExerciseContent(ex.statement)}</div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="lesson-section" id="bloc-correction-annale">
          <div class="cluster" style="justify-content:space-between;">
            <h2 class="cluster" style="gap:0.5rem;">${renderIcon('check', { size: 22 })} <span>Correction complète du sujet</span></h2>
            <button
              type="button"
              id="annale-toggle-correction"
              class="btn btn-primary btn-sm"
              aria-expanded="false"
            >
              Afficher la correction complète
            </button>
          </div>

          <div id="annale-correction-body" hidden style="margin-top:1rem;">
            ${paper.exercises
              .map(
                (ex) => `
              <article class="solution-box" style="margin-bottom:1rem;">
                <div class="cluster" style="justify-content:space-between;">
                  <strong>Correction — ${escapeHtml(ex.title)}</strong>
                  <span class="badge badge-violet">${ex.points} pt${ex.points > 1 ? 's' : ''}</span>
                </div>
                <div class="exercise-solution" style="margin-top:0.5rem;">${formatExerciseContent(ex.solution)}</div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>
      </article>
    </div>
  `;
}

export function bindAnnalesView(container, rerender, paperId = null) {
  bindBreadcrumbShare(container, {
    title: 'Daraji — Annales BFEM & Bac',
    text: 'Sujets complets (2020–2025) et corrigés sur Daraji'
  });

  const examSel = container.querySelector('#annale-exam-filter');
  const subjSel = container.querySelector('#annale-subject-filter');
  const yearSel = container.querySelector('#annale-year-filter');
  const resetBtn = container.querySelector('#annale-reset-filters');

  examSel?.addEventListener('change', (e) => {
    examFilter = e.target.value;
    rerender();
  });
  subjSel?.addEventListener('change', (e) => {
    subjectFilter = e.target.value;
    rerender();
  });
  yearSel?.addEventListener('change', (e) => {
    yearFilter = e.target.value;
    rerender();
  });
  resetBtn?.addEventListener('click', () => {
    examFilter = '';
    subjectFilter = '';
    yearFilter = '';
    rerender();
  });

  const paper = paperId ? ANNALES_PAPERS.find((p) => p.id === paperId) : null;
  if (paper) {
    let remaining = paper.durationMinutes * 60;
    let running = false;
    const displayEl = container.querySelector('#exam-chrono-display');
    const toggleBtn = container.querySelector('#exam-chrono-toggle');
    const resetChronoBtn = container.querySelector('#exam-chrono-reset');

    toggleBtn?.addEventListener('click', () => {
      if (running) {
        clearExamTimer();
        running = false;
        toggleBtn.textContent = 'Reprendre le chrono';
      } else {
        running = true;
        toggleBtn.textContent = 'Pause';
        activeTimerId = window.setInterval(() => {
          if (remaining > 0) remaining -= 1;
          if (displayEl) displayEl.textContent = formatChrono(remaining);
          if (remaining === 0) {
            clearExamTimer();
            running = false;
            if (toggleBtn) toggleBtn.textContent = 'Temps écoulé';
          }
        }, 1000);
      }
    });

    resetChronoBtn?.addEventListener('click', () => {
      clearExamTimer();
      running = false;
      remaining = paper.durationMinutes * 60;
      if (displayEl) displayEl.textContent = formatChrono(remaining);
      if (toggleBtn) toggleBtn.textContent = 'Démarrer le chrono';
    });
  }

  const toggleCorrectionBtn = container.querySelector('#annale-toggle-correction');
  const correctionBody = container.querySelector('#annale-correction-body');
  const jumpBtn = container.querySelector('#annale-jump-solution');

  toggleCorrectionBtn?.addEventListener('click', () => {
    if (!correctionBody) return;
    const hidden = correctionBody.hidden;
    correctionBody.hidden = !hidden;
    toggleCorrectionBtn.setAttribute('aria-expanded', hidden ? 'true' : 'false');
    toggleCorrectionBtn.textContent = hidden ? 'Masquer la correction' : 'Afficher la correction complète';
  });

  jumpBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    if (correctionBody && correctionBody.hidden) {
      correctionBody.hidden = false;
      if (toggleCorrectionBtn) {
        toggleCorrectionBtn.setAttribute('aria-expanded', 'true');
        toggleCorrectionBtn.textContent = 'Masquer la correction';
      }
    }
    container.querySelector('#bloc-correction-annale')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
