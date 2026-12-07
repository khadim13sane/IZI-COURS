import { ANNALES_PAPERS } from '../data/annales.js';
import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon } from '../components/icons.js';
import { escapeHtml } from '../utils/dom.js';
import { formatExerciseContent } from '../utils/mathFormat.js';

let examFilter = '';
let subjectFilter = '';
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
    return true;
  });

  const subjects = [...new Map(ANNALES_PAPERS.map((p) => [p.subjectId, p.subjectLabel])).entries()];

  return `
    <div class="container">
      ${renderBreadcrumb(
        [{ label: 'Accueil', href: '#/' }, { label: 'Annales BFEM & Bac' }],
        {
          title: 'Daraji — Annales BFEM & Baccalauréat',
          text: 'Sujets types complets et corrigés détaillés sur Daraji'
        }
      )}

      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div>
            <div class="cluster" style="margin-bottom:0.4rem;">
              <span class="badge badge-violet">Sujets types d’entraînement</span>
              <span class="badge badge-coral">Barème sur 20 points</span>
            </div>
            <h1>Annales BFEM &amp; Baccalauréat</h1>
            <p class="muted">
              Entraîne-toi sur des épreuves complètes datées avec fractions empilées, radicaux lisibles, chronomètre et corrigés détaillés étape par étape.
            </p>
          </div>
          <a href="#/classe/3eme" class="btn btn-outline btn-sm">Cours de 3ème</a>
        </div>

        <div class="card card-lavender" style="margin-bottom:1.5rem;">
          <div class="grid grid-2">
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
                    <h2 style="font-size:1.22rem;">${escapeHtml(paper.title)}</h2>
                    <p class="muted" style="font-size:0.93rem;flex:1;">${escapeHtml(paper.description)}</p>
                    <div class="cluster" style="justify-content:space-between;font-size:0.85rem;color:var(--indigo-500);">
                      <span>Durée : <strong>${escapeHtml(paper.durationLabel)}</strong></span>
                      <span>Barème : <strong>${paper.totalPoints} pts</strong></span>
                      <span>${paper.exercises.length} exercice${paper.exercises.length > 1 ? 's' : ''}</span>
                    </div>
                    <a href="#/annales/${encodeURIComponent(paper.id)}" class="btn btn-primary">
                      Ouvrir le sujet et le corrigé
                    </a>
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
            <button type="button" id="annale-toggle-all" class="btn btn-soft btn-sm" aria-pressed="false">
              Tout afficher les corrigés
            </button>
            <a href="#/annales" class="btn btn-outline btn-sm">Autres sujets</a>
          </div>
        </header>

        <section class="lesson-section" id="annale-exercises-list">
          <h2 class="cluster" style="gap:0.5rem;">${renderIcon('exercises', { size: 22 })} <span>Épreuve &amp; Corrigés détaillés</span></h2>
          <div style="margin-top:0.9rem;">
            ${paper.exercises
              .map(
                (ex, idx) => `
              <article class="exercise-card">
                <div class="cluster" style="justify-content:space-between;">
                  <h3>${escapeHtml(ex.title)}</h3>
                  <span class="badge badge-indigo">${ex.points} pt${ex.points > 1 ? 's' : ''}</span>
                </div>
                <div class="exercise-statement" style="margin-top:0.55rem;">${formatExerciseContent(ex.statement)}</div>
                <button
                  type="button"
                  class="btn btn-outline btn-sm annale-toggle-sol"
                  data-target="annale-sol-${idx}"
                  aria-expanded="false"
                  style="margin-top:0.8rem;"
                >
                  Afficher le corrigé détaillé
                </button>
                <div id="annale-sol-${idx}" class="solution-box" hidden>
                  <strong>Corrigé détaillé :</strong>
                  <div class="exercise-solution" style="margin-top:0.4rem;">${formatExerciseContent(ex.solution)}</div>
                </div>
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
    text: 'Sujets types datés et corrigés sur Daraji'
  });

  const examSel = container.querySelector('#annale-exam-filter');
  const subjSel = container.querySelector('#annale-subject-filter');
  const resetBtn = container.querySelector('#annale-reset-filters');

  examSel?.addEventListener('change', (e) => {
    examFilter = e.target.value;
    rerender();
  });
  subjSel?.addEventListener('change', (e) => {
    subjectFilter = e.target.value;
    rerender();
  });
  resetBtn?.addEventListener('click', () => {
    examFilter = '';
    subjectFilter = '';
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

  const solBtns = container.querySelectorAll('.annale-toggle-sol');
  solBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const box = container.querySelector(`#${btn.dataset.target}`);
      if (!box) return;
      const hidden = box.hidden;
      box.hidden = !hidden;
      btn.setAttribute('aria-expanded', hidden ? 'true' : 'false');
      btn.textContent = hidden ? 'Masquer le corrigé' : 'Afficher le corrigé détaillé';
    });
  });

  const toggleAllBtn = container.querySelector('#annale-toggle-all');
  toggleAllBtn?.addEventListener('click', () => {
    const showAll = toggleAllBtn.getAttribute('aria-pressed') !== 'true';
    toggleAllBtn.setAttribute('aria-pressed', showAll ? 'true' : 'false');
    toggleAllBtn.textContent = showAll ? 'Tout masquer les corrigés' : 'Tout afficher les corrigés';
    solBtns.forEach((btn) => {
      const box = container.querySelector(`#${btn.dataset.target}`);
      if (!box) return;
      box.hidden = !showAll;
      btn.setAttribute('aria-expanded', showAll ? 'true' : 'false');
      btn.textContent = showAll ? 'Masquer le corrigé' : 'Afficher le corrigé détaillé';
    });
  });
}
