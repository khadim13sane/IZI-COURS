import { getTdDocument } from '../data/tdData.js';
import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { escapeHtml, shareCurrentPage } from '../utils/dom.js';
import { formatExerciseContent, formatMathInline } from '../utils/mathFormat.js';

function renderStarsHtml(level) {
  const count = Math.min(3, Math.max(1, Number(level) || 1));
  return '&#9733;'.repeat(count);
}

function renderPartHeader(letter, subjectLabel, classLabel, title, anchorId) {
  return `
    <header class="td-part-header" id="${escapeHtml(anchorId)}">
      <div class="td-part-letter" aria-hidden="true">${escapeHtml(letter)}</div>
      <div class="td-part-meta">
        <div class="td-part-overline">TD · ${escapeHtml(subjectLabel)} · ${escapeHtml(classLabel)}</div>
        <h2 class="td-part-title">${escapeHtml(title)}</h2>
      </div>
    </header>
  `;
}

function renderExerciseCard(ex) {
  return `
    <article class="td-exercise-card" id="td-ex-${ex.num}">
      <div class="td-exercise-head">
        <span class="td-exercise-badge">
          EXERCICE ${ex.num} · ${escapeHtml(ex.theme)} · <span aria-label="Niveau ${ex.difficulty} sur 3">${renderStarsHtml(ex.difficulty)}</span>${ex.bareme ? ` · ${escapeHtml(ex.bareme)}` : ''}
        </span>
        <a href="#td-sol-${ex.num}" class="btn btn-outline btn-sm td-jump-btn" data-td-jump="td-sol-${ex.num}">
          Voir le corrigé
        </a>
      </div>
      ${ex.context ? `<p class="td-exercise-context">${formatMathInline(ex.context)}</p>` : ''}
      <div class="td-exercise-questions">
        ${(ex.questions || [])
          .map((q) => `<div class="td-question-line">${formatMathInline(q)}</div>`)
          .join('')}
      </div>
    </article>
  `;
}

function renderSolutionCard(ex) {
  return `
    <article class="td-solution-card" id="td-sol-${ex.num}">
      <div class="td-exercise-head">
        <span class="td-solution-badge">CORRIGÉ EXERCICE ${ex.num} · ${escapeHtml(ex.theme)}</span>
        <a href="#td-ex-${ex.num}" class="btn btn-outline btn-sm td-jump-btn" data-td-jump="td-ex-${ex.num}">
          Revenir à l’énoncé
        </a>
      </div>
      <div class="td-solution-body">
        ${formatExerciseContent(ex.solution)}
      </div>
    </article>
  `;
}

export function renderTdView(store, tdId) {
  const td = getTdDocument(store, tdId);
  if (!td) {
    return `
      <div class="container section">
        <div class="card">
          <h1>Travaux Dirigés introuvables</h1>
          <a href="#/" class="btn btn-primary" style="align-self:flex-start;">Retour à l’accueil</a>
        </div>
      </div>
    `;
  }

  const state = store.getState();
  const isOffline = state.offlineIds.includes(td.id);

  return `
    <div class="container" id="td-reader-root">
      ${renderBreadcrumb(
        [
          { label: 'Accueil', href: '#/' },
          { label: td.classLabel, href: `#/classe/${encodeURIComponent(td.classId)}` },
          { label: td.subjectLabel, href: `#/classe/${encodeURIComponent(td.classId)}/${encodeURIComponent(td.subjectId)}` },
          { label: 'Travaux Dirigés' }
        ],
        {
          title: `Daraji — ${td.title}`,
          text: `${td.title} (${td.classLabel})`
        }
      )}

      <div class="td-reader-shell" id="td-reader-shell">
        <div class="td-toolbar no-print" id="td-toolbar" role="region" aria-label="Outils du lecteur TD">
          <div class="cluster">
            <button type="button" class="btn ${isOffline ? 'btn-soft' : 'btn-outline'} btn-sm" id="td-offline-btn" aria-pressed="${isOffline}">
              ${renderIcon(isOffline ? 'check' : 'download', { size: 15 })}
              <span>${isOffline ? 'Disponible hors ligne' : 'Hors ligne'}</span>
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="td-share-btn">
              ${renderIcon('share', { size: 15 })}
              <span>Partager</span>
            </button>
          </div>

          <div class="cluster">
            <button type="button" class="btn btn-outline btn-sm" id="td-zoom-out" aria-label="Réduire le zoom">−</button>
            <span class="badge badge-indigo" id="td-zoom-label" aria-live="polite">100 %</span>
            <button type="button" class="btn btn-outline btn-sm" id="td-zoom-in" aria-label="Agrandir le zoom">+</button>
            <button type="button" class="btn btn-soft btn-sm" id="td-paper-toggle" aria-pressed="true">
              Mode Papier
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="td-fullscreen-btn" aria-pressed="false">
              ${renderIcon('maximize', { size: 15 })}
              <span>Plein écran</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm" id="td-print-btn">
              ${renderIcon('printer', { size: 15 })}
              <span>Imprimer / PDF</span>
            </button>
          </div>
        </div>

        <div class="td-workbook-stage is-paper-mode" id="td-workbook-stage">
          <article class="td-paper" id="td-paper">
            <header class="td-doc-header">
              <div class="td-doc-overline">DARAJI · CAHIER DE TRAVAUX DIRIGÉS · ${escapeHtml(td.subjectLabel)} · ${escapeHtml(td.classLabel)}</div>
              <h1 class="td-doc-title">${escapeHtml(td.title)}</h1>
              <div class="td-doc-meta">
                <span>Durée conseillée : <strong>${escapeHtml(td.duration)}</strong></span>
                <span>·</span>
                <a href="#/lecon/${encodeURIComponent(td.lessonId)}" class="no-print">Voir le cours associé</a>
              </div>
            </header>

            <section class="td-intro-block">
              <h2 class="td-section-heading">Comment utiliser ce TD</h2>
              <p class="td-serif-body">${escapeHtml(td.howToUse)}</p>
              <div class="table-wrap">
                <table class="td-summary-table">
                  <thead>
                    <tr>
                      <th scope="col">Partie A : Exercices guidés</th>
                      <th scope="col">Partie B : Problèmes de synthèse</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>${escapeHtml(td.summaryTable.partA)}</td>
                      <td>${escapeHtml(td.summaryTable.partB)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section class="td-box td-box-rappels">
              <span class="td-box-tag td-tag-navy">RAPPELS DE LA LEÇON</span>
              <ul class="td-serif-list">
                ${(td.rappels || []).map((r) => `<li>${formatMathInline(r)}</li>`).join('')}
              </ul>
            </section>

            <section class="td-box td-box-methode">
              <span class="td-box-tag td-tag-indigo">MÉTHODE</span>
              <ol class="td-serif-list">
                ${(td.methode || []).slice(0, 4).map((m) => `<li>${formatMathInline(m)}</li>`).join('')}
              </ol>
            </section>

            <section class="td-legend-block">
              <h3 class="td-legend-title">Légende des niveaux de difficulté</h3>
              <table class="td-legend-table">
                <tbody>
                  <tr>
                    <td class="td-stars-cell">&#9733;</td>
                    <td><strong>Application directe</strong> — Mobilisation immédiate d’une définition ou d’une formule.</td>
                  </tr>
                  <tr>
                    <td class="td-stars-cell">&#9733;&#9733;</td>
                    <td><strong>Plusieurs étapes</strong> — Choix de la méthode et enchaînement de calculs.</td>
                  </tr>
                  <tr>
                    <td class="td-stars-cell">&#9733;&#9733;&#9733;</td>
                    <td><strong>Synthèse</strong> — Raisonnement long et mise en équation en contexte réel.</td>
                  </tr>
                </tbody>
              </table>
            </section>

            <nav class="td-toc-inline no-print" aria-label="Sommaire du TD">
              <strong>Sommaire rapide :</strong>
              <a href="#td-partie-a" data-td-jump="td-partie-a">Partie A</a>
              <a href="#td-partie-b" data-td-jump="td-partie-b">Partie B</a>
              <a href="#td-corriges-a" data-td-jump="td-corriges-a">Corrigés Série A</a>
              <a href="#td-corriges-b" data-td-jump="td-corriges-b">Corrigés Série B</a>
            </nav>

            <section class="td-section-wrap">
              ${renderPartHeader('A', td.subjectLabel, td.classLabel, td.partATitle, 'td-partie-a')}
              <div class="stack-md">
                ${(td.partAExercises || []).map(renderExerciseCard).join('')}
              </div>
            </section>

            <section class="td-section-wrap">
              ${renderPartHeader('B', td.subjectLabel, td.classLabel, td.partBTitle, 'td-partie-b')}
              <div class="stack-md">
                ${(td.partBExercises || []).length
                  ? td.partBExercises.map(renderExerciseCard).join('')
                  : '<p class="td-serif-body muted">Aucun problème de synthèse supplémentaire pour ce chapitre.</p>'}
              </div>
            </section>

            <hr class="td-divider" />

            <section class="td-section-wrap td-solutions-half">
              ${renderPartHeader('A', td.subjectLabel, td.classLabel, 'Corrigés détaillés — Série A', 'td-corriges-a')}
              <div class="stack-md">
                ${(td.partAExercises || []).map(renderSolutionCard).join('')}
              </div>
            </section>

            <section class="td-section-wrap">
              ${renderPartHeader('B', td.subjectLabel, td.classLabel, 'Corrigés détaillés — Série B', 'td-corriges-b')}
              <div class="stack-md">
                ${(td.partBExercises || []).length
                  ? td.partBExercises.map(renderSolutionCard).join('')
                  : '<p class="td-serif-body muted">Aucun corrigé Série B pour ce chapitre.</p>'}
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  `;
}

export function bindTdView(container, store, tdId) {
  const td = getTdDocument(store, tdId);
  if (!td) return;

  bindBreadcrumbShare(container, {
    title: `Daraji — ${td.title}`,
    text: `${td.title} (${td.classLabel})`
  });

  let scale = 1;
  const paper = container.querySelector('#td-paper');
  const zoomLabel = container.querySelector('#td-zoom-label');
  const applyZoom = () => {
    if (paper) paper.style.setProperty('--td-scale', String(scale));
    if (zoomLabel) zoomLabel.textContent = `${Math.round(scale * 100)} %`;
  };

  container.querySelector('#td-zoom-in')?.addEventListener('click', () => {
    scale = Math.min(1.3, +(scale + 0.1).toFixed(1));
    applyZoom();
  });

  container.querySelector('#td-zoom-out')?.addEventListener('click', () => {
    scale = Math.max(0.8, +(scale - 0.1).toFixed(1));
    applyZoom();
  });

  const stage = container.querySelector('#td-workbook-stage');
  const paperToggleBtn = container.querySelector('#td-paper-toggle');
  paperToggleBtn?.addEventListener('click', () => {
    const active = stage?.classList.toggle('is-paper-mode');
    paperToggleBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    paperToggleBtn.className = `btn ${active ? 'btn-soft' : 'btn-outline'} btn-sm`;
    paperToggleBtn.textContent = active ? 'Mode Papier' : 'Mode Adaptatif';
  });

  const shell = container.querySelector('#td-reader-shell');
  const fsBtn = container.querySelector('#td-fullscreen-btn');
  fsBtn?.addEventListener('click', () => {
    const active = shell?.classList.toggle('is-fullscreen');
    fsBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    fsBtn.innerHTML = active
      ? `${renderIcon('minimize', { size: 15 })} <span>Quitter plein écran</span>`
      : `${renderIcon('maximize', { size: 15 })} <span>Plein écran</span>`;
  });

  container.querySelector('#td-print-btn')?.addEventListener('click', () => {
    window.print();
  });

  const offlineBtn = container.querySelector('#td-offline-btn');
  offlineBtn?.addEventListener('click', () => {
    const active = store.toggleOffline(td.id);
    offlineBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    offlineBtn.className = `btn ${active ? 'btn-soft' : 'btn-outline'} btn-sm`;
    offlineBtn.innerHTML = active
      ? `${renderIcon('check', { size: 15 })} <span>Disponible hors ligne</span>`
      : `${renderIcon('download', { size: 15 })} <span>Hors ligne</span>`;
    showToast(active ? 'TD enregistré hors ligne.' : 'TD retiré du cache hors ligne.');
  });

  container.querySelector('#td-share-btn')?.addEventListener('click', async () => {
    const result = await shareCurrentPage({
      title: `Daraji — ${td.title}`,
      text: `${td.title} (${td.classLabel}) sur Daraji`
    });
    if (result.ok) {
      showToast(result.mode === 'clipboard' ? 'Lien du TD copié !' : 'TD partagé !');
    } else {
      const msg = `${td.title} (${td.classLabel}) sur Daraji : ${window.location.href}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    }
  });

  container.querySelectorAll('[data-td-jump]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.dataset.tdJump;
      const target = targetId ? document.getElementById(targetId) : null;
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}
