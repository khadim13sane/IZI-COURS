import { getTdDocument } from '../data/tdData.js';
import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { escapeHtml, shareCurrentPage, validateImageFile } from '../utils/dom.js';
import { formatExerciseContent, formatMathInline } from '../utils/mathFormat.js';
import { isAdminBypassActive } from './adminView.js';
import { getCurrentUser, scheduleCloudSync } from '../lib/cloud.js';
import { hasActivePass } from '../lib/passAccess.js';
import { openPassPaywallModal } from '../components/passPaywallModal.js';
import { openAuthModal } from '../components/authModal.js';
import { getCachedTdSolutions, loadTdCorrections } from '../lib/corriges.js';

const TD_PROGRESS_STORAGE_KEY = 'daraji_td_progress_v1';
const memoryTdProgress = new Map();

export function loadTdProgress(tdKey) {
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(TD_PROGRESS_STORAGE_KEY);
      if (raw) {
        const all = JSON.parse(raw);
        if (all && all[tdKey]) {
          return {
            completed: Array.isArray(all[tdKey].completed) ? all[tdKey].completed : [],
            drafts: all[tdKey].drafts && typeof all[tdKey].drafts === 'object' ? all[tdKey].drafts : {}
          };
        }
      }
    }
  } catch {
    // ignore storage errors
  }
  return memoryTdProgress.get(tdKey) || { completed: [], drafts: {} };
}

export function saveTdProgress(tdKey, data) {
  const clean = {
    completed: [...new Set((data.completed || []).map(Number))],
    drafts: data.drafts || {}
  };
  memoryTdProgress.set(tdKey, clean);
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(TD_PROGRESS_STORAGE_KEY);
      const all = raw ? JSON.parse(raw) : {};
      all[tdKey] = clean;
      localStorage.setItem(TD_PROGRESS_STORAGE_KEY, JSON.stringify(all));
    }
  } catch {
    // ignore storage errors
  }
  return clean;
}

export function resetTdProgress(tdKey) {
  const empty = { completed: [], drafts: {} };
  memoryTdProgress.set(tdKey, empty);
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(TD_PROGRESS_STORAGE_KEY);
      const all = raw ? JSON.parse(raw) : {};
      delete all[tdKey];
      localStorage.setItem(TD_PROGRESS_STORAGE_KEY, JSON.stringify(all));
    }
  } catch {
    // ignore storage errors
  }
  return empty;
}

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

function cleanExerciseTheme(ex) {
  const raw = String(ex.theme || '').trim();
  const stripped = raw.replace(/^Exercice\s*\d+\s*[:·\-–—]\s*/i, '').trim();
  return stripped || raw;
}

const SOLUTION_MISSING_TEXT = 'Corrigé non disponible pour cet exercice.';

/**
 * Corrigé d'un exercice. Les vrais corrigés ne sont pas dans les données de l'app : ils viennent
 * du serveur (Pass vérifié côté izikit) et sont chargés après la validation de l'exercice.
 * Tant qu'ils ne sont pas là, un emplacement « Chargement… » est rendu (rempli par bindTdView).
 */
function renderSolutionBody(ex, solutions) {
  if (typeof ex.solution === 'string') return formatExerciseContent(ex.solution);
  if (!solutions) {
    return '<div class="td-sol-pending muted" data-td-sol-pending role="status" aria-live="polite">Chargement du corrigé…</div>';
  }
  return formatExerciseContent(solutions[ex.key] || SOLUTION_MISSING_TEXT);
}

function renderExerciseCard(ex, progress, solutions) {
  const adminBypass = isAdminBypassActive();
  const isDone = progress.completed.includes(Number(ex.num)) || adminBypass;
  const draft = progress.drafts?.[ex.num] || { text: '', onPaper: false, photoName: '' };
  const themeClean = cleanExerciseTheme(ex);

  return `
    <article class="td-exercise-card ${isDone ? 'is-completed' : ''}" id="td-ex-${ex.num}" data-td-ex="${ex.num}">
      <div class="td-exercise-head">
        <span class="td-exercise-badge">
          EXERCICE ${ex.num} · ${formatMathInline(themeClean)} · <span aria-label="Niveau ${ex.difficulty} sur 3">${renderStarsHtml(ex.difficulty)}</span>${ex.bareme ? ` · ${escapeHtml(ex.bareme)}` : ''}
        </span>
        <div class="cluster no-print">
          ${
            progress.completed.includes(Number(ex.num))
              ? `<span class="badge badge-success">${renderIcon('check', { size: 13 })} Traité</span>`
              : adminBypass
                ? `<span class="badge badge-violet">${renderIcon('shield', { size: 12 })} Mode Admin</span>`
                : ''
          }
        </div>
      </div>

      ${ex.context ? `<p class="td-exercise-context">${formatMathInline(ex.context)}</p>` : ''}
      <div class="td-exercise-questions">
        ${(ex.questions || [])
          .map((q) => `<div class="td-question-line">${formatExerciseContent(q)}</div>`)
          .join('')}
      </div>

      <div class="td-exercise-footer no-print">
        ${
          isDone
            ? `<div class="cluster" style="justify-content:space-between;">
                <div class="cluster">
                  <button
                    type="button"
                    class="btn btn-primary btn-sm"
                    data-td-inline-sol-toggle="${ex.num}"
                    aria-expanded="false"
                  >
                    Voir le corrigé détaillé
                  </button>
                  <a href="#td-sol-${ex.num}" class="btn btn-outline btn-sm td-jump-btn" data-td-jump="td-sol-${ex.num}">
                    Aller au corrigé en bas
                  </a>
                </div>
                ${
                  draft.text || draft.onPaper
                    ? `<span class="muted" style="font-size:0.8rem;">${draft.onPaper ? 'Brouillon papier validé' : 'Démarche enregistrée'}</span>`
                    : ''
                }
              </div>
              <div class="td-inline-solution" id="td-inline-sol-${ex.num}" hidden>
                <strong>Corrigé détaillé — Exercice ${ex.num} :</strong>
                <div class="td-solution-body" style="margin-top:0.35rem;">
                  ${renderSolutionBody(ex, solutions)}
                </div>
              </div>`
            : `<div class="cluster">
                <button
                  type="button"
                  class="btn btn-primary btn-sm"
                  data-td-finish-toggle="${ex.num}"
                  aria-expanded="false"
                >
                  ${renderIcon('check', { size: 14 })}
                  <span>J’ai terminé cet exercice</span>
                </button>
              </div>
              <div class="td-effort-panel" id="td-effort-panel-${ex.num}" hidden>
                <div class="stack-sm">
                  <label for="td-effort-text-${ex.num}" style="font-size:0.86rem;font-weight:700;">
                    Confirme ton travail pour débloquer le corrigé :
                  </label>
                  <textarea
                    id="td-effort-text-${ex.num}"
                    class="input"
                    rows="2"
                    data-td-effort-text="${ex.num}"
                    maxlength="4000"
                    placeholder="Note ton résultat ou ta méthode avant de voir le corrigé..."
                  >${escapeHtml(draft.text || '')}</textarea>
                  <div class="cluster" style="justify-content:space-between;flex-wrap:wrap;">
                    <label class="cluster" style="font-size:0.85rem;cursor:pointer;">
                      <input
                        type="checkbox"
                        data-td-effort-paper="${ex.num}"
                        ${draft.onPaper ? 'checked' : ''}
                      />
                      <span>J’ai rédigé mon brouillon sur papier</span>
                    </label>
                    <label class="btn btn-outline btn-sm" style="cursor:pointer;">
                      ${renderIcon('camera', { size: 14 })}
                      <span>Photo brouillon</span>
                      <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        data-td-effort-photo="${ex.num}"
                        hidden
                      />
                    </label>
                  </div>
                  <div class="cluster">
                    <button
                      type="button"
                      class="btn btn-primary btn-sm"
                      data-td-validate="${ex.num}"
                    >
                      ${renderIcon('unlock', { size: 14 })}
                      <span>Valider et débloquer le corrigé (+5 XP)</span>
                    </button>
                  </div>
                </div>
              </div>`
        }
      </div>
    </article>
  `;
}

function renderSolutionCard(ex, progress, solutions) {
  const isUnlocked = progress.completed.includes(Number(ex.num)) || isAdminBypassActive();

  if (!isUnlocked) {
    return `
      <article class="td-solution-locked-card no-print" id="td-sol-${ex.num}" data-td-locked-sol="${ex.num}">
        <div class="td-exercise-head">
          <span class="td-solution-badge">
            ${renderIcon('lock', { size: 13 })}
            <span>CORRIGÉ EXERCICE ${ex.num} · VERROUILLÉ</span>
          </span>
          <a href="#td-ex-${ex.num}" class="btn btn-outline btn-sm td-jump-btn" data-td-jump="td-ex-${ex.num}">
            Aller à l’exercice ${ex.num}
          </a>
        </div>
        <div class="td-blur-placeholder" aria-hidden="true">
          Termine d’abord l’exercice ${ex.num} pour débloquer son corrigé détaillé et vérifier ta démarche étape par étape.
        </div>
        <p class="td-locked-caption">
          ${renderIcon('lock', { size: 15 })}
          <span>Termine d’abord l’exercice ${ex.num} pour débloquer son corrigé</span>
        </p>
      </article>
    `;
  }

  return `
    <article class="td-solution-card" id="td-sol-${ex.num}" data-td-unlocked-sol="${ex.num}">
      <div class="td-exercise-head">
        <span class="td-solution-badge">
          ${renderIcon('unlock', { size: 13 })}
          <span>CORRIGÉ EXERCICE ${ex.num} · ${formatMathInline(cleanExerciseTheme(ex))}</span>
        </span>
        <a href="#td-ex-${ex.num}" class="btn btn-outline btn-sm td-jump-btn no-print" data-td-jump="td-ex-${ex.num}">
          Revenir à l’énoncé
        </a>
      </div>
      <div class="td-solution-body">
        ${renderSolutionBody(ex, solutions)}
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
  const tdKey = td.tdId || td.id;
  const progress = loadTdProgress(tdKey);
  const solutions = getCachedTdSolutions(td.lessonId);
  const allExercises = [...(td.partAExercises || []), ...(td.partBExercises || [])];
  const totalCount = allExercises.length;
  const doneCount = allExercises.filter((ex) => progress.completed.includes(Number(ex.num))).length;
  const progressPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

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
          title: `DaradjiSN — ${td.title}`,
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

        <div class="card no-print" id="td-print-options-panel" hidden style="margin-bottom:1rem;border:1.5px solid var(--violet-600);">
          <div class="cluster" style="justify-content:space-between;">
            <strong>Options d’impression PDF :</strong>
            <button type="button" id="td-print-close" class="btn btn-outline btn-sm" aria-label="Fermer">×</button>
          </div>
          <div class="cluster" style="margin-top:0.5rem;">
            <button type="button" id="td-print-statements-only" class="btn btn-primary btn-sm">
              Énoncés seuls (pour travailler sur papier)
            </button>
            <button type="button" id="td-print-with-unlocked" class="btn btn-outline btn-sm">
              Énoncés + Corrigés déjà débloqués
            </button>
          </div>
        </div>

        <div class="td-workbook-stage is-paper-mode" id="td-workbook-stage">
          <article class="td-paper td-print-hide-solutions" id="td-paper">
            <div class="td-progress-banner no-print" id="td-progress-banner">
              <div class="cluster" style="justify-content:space-between;">
                <strong id="td-progress-text" style="font-size:0.9rem;">
                  Progression : ${doneCount} / ${totalCount} exercices traités · Corrigés débloqués : ${doneCount} / ${totalCount}
                </strong>
                <button type="button" id="td-reset-progress-btn" class="btn btn-outline btn-sm" style="font-size:0.78rem;">
                  Réinitialiser ce TD
                </button>
              </div>
              <div class="progress-track" style="margin-top:0.45rem;">
                <div class="progress-fill" id="td-progress-fill" style="width:${progressPct}%;"></div>
              </div>
            </div>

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
                ${(td.partAExercises || []).map((ex) => renderExerciseCard(ex, progress, solutions)).join('')}
              </div>
            </section>

            <section class="td-section-wrap">
              ${renderPartHeader('B', td.subjectLabel, td.classLabel, td.partBTitle, 'td-partie-b')}
              <div class="stack-md">
                ${(td.partBExercises || []).length
                  ? td.partBExercises.map((ex) => renderExerciseCard(ex, progress, solutions)).join('')
                  : '<p class="td-serif-body muted">Aucun problème de synthèse supplémentaire pour ce chapitre.</p>'}
              </div>
            </section>

            <hr class="td-divider" />

            <div id="td-solutions-section">
              <section class="td-section-wrap td-solutions-half">
                ${renderPartHeader('A', td.subjectLabel, td.classLabel, 'Corrigés détaillés — Série A', 'td-corriges-a')}
                <div class="stack-md">
                  ${(td.partAExercises || []).map((ex) => renderSolutionCard(ex, progress, solutions)).join('')}
                </div>
              </section>

              <section class="td-section-wrap">
                ${renderPartHeader('B', td.subjectLabel, td.classLabel, 'Corrigés détaillés — Série B', 'td-corriges-b')}
                <div class="stack-md">
                  ${(td.partBExercises || []).length
                    ? td.partBExercises.map((ex) => renderSolutionCard(ex, progress, solutions)).join('')
                    : '<p class="td-serif-body muted">Aucun corrigé Série B pour ce chapitre.</p>'}
                </div>
              </section>
            </div>
          </article>
        </div>
      </div>
    </div>
  `;
}

export function bindTdView(container, store, tdId, rerender = () => {}) {
  const td = getTdDocument(store, tdId);
  if (!td) return;

  const tdKey = td.tdId || td.id;

  // Corrigés servis par izikit (Pass vérifié côté serveur) : chargés dès qu'un exercice est débloqué.
  const pendingSolutions = [...container.querySelectorAll('[data-td-sol-pending]')];
  if (td.corrigesServeur && pendingSolutions.length) {
    const showAll = (html) => pendingSolutions.forEach((el) => (el.innerHTML = html));
    const showOutcome = (outcome) => {
      if (outcome === 'login') {
        showAll(
          '<p><strong>Connecte-toi pour voir le corrigé.</strong></p><button type="button" class="btn btn-primary btn-sm" data-td-sol-login>Se connecter</button>'
        );
        container.querySelectorAll('[data-td-sol-login]').forEach((b) => b.addEventListener('click', () => openAuthModal()));
      } else if (outcome === 'pass') {
        showAll(
          '<p><strong>Ce corrigé est réservé au Pass Daradji.</strong></p><button type="button" class="btn btn-primary btn-sm" data-td-sol-pass>Découvrir le Pass</button>'
        );
        container.querySelectorAll('[data-td-sol-pass]').forEach((b) =>
          b.addEventListener('click', () => openPassPaywallModal({ feature: 'les corrigés détaillés de tous les TD' }))
        );
      } else if (outcome === 'missing') {
        showAll('<p class="muted">Le corrigé de ce TD n’est pas disponible.</p>');
      } else {
        showAll(
          '<p class="muted">Impossible de charger le corrigé (connexion requise).</p><button type="button" class="btn btn-outline btn-sm" data-td-sol-retry>Réessayer</button>'
        );
        container.querySelectorAll('[data-td-sol-retry]').forEach((b) => b.addEventListener('click', runLoad));
      }
    };
    function runLoad() {
      // Invité ou compte sans Pass : inutile d'interroger le serveur (il refuserait de toute façon).
      if (!getCurrentUser()) return showOutcome('login');
      if (!hasActivePass()) return showOutcome('pass');
      showAll('Chargement du corrigé…');
      loadTdCorrections(td.lessonId).then((outcome) => {
        if (!pendingSolutions[0].isConnected) return;
        if (outcome === 'ok') rerender();
        else showOutcome(outcome);
      });
    }
    runLoad();
  }

  bindBreadcrumbShare(container, {
    title: `DaradjiSN — ${td.title}`,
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

  const shell = container.querySelector('#td-reader-shell');
  const fsBtn = container.querySelector('#td-fullscreen-btn');
  fsBtn?.addEventListener('click', () => {
    const active = shell?.classList.toggle('is-fullscreen');
    fsBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    fsBtn.innerHTML = active
      ? `${renderIcon('minimize', { size: 15 })} <span>Quitter plein écran</span>`
      : `${renderIcon('maximize', { size: 15 })} <span>Plein écran</span>`;
  });

  const printOptionsPanel = container.querySelector('#td-print-options-panel');
  container.querySelector('#td-print-btn')?.addEventListener('click', () => {
    if (printOptionsPanel) printOptionsPanel.hidden = !printOptionsPanel.hidden;
  });
  container.querySelector('#td-print-close')?.addEventListener('click', () => {
    if (printOptionsPanel) printOptionsPanel.hidden = true;
  });
  container.querySelector('#td-print-statements-only')?.addEventListener('click', () => {
    paper?.classList.add('td-print-hide-solutions');
    if (printOptionsPanel) printOptionsPanel.hidden = true;
    window.print();
  });
  container.querySelector('#td-print-with-unlocked')?.addEventListener('click', () => {
    paper?.classList.remove('td-print-hide-solutions');
    if (printOptionsPanel) printOptionsPanel.hidden = true;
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
      title: `DaradjiSN — ${td.title}`,
      text: `${td.title} (${td.classLabel}) sur DaradjiSN`
    });
    if (result.ok) {
      showToast(result.mode === 'clipboard' ? 'Lien du TD copié !' : 'TD partagé !');
    } else {
      const msg = `${td.title} (${td.classLabel}) sur DaradjiSN : ${window.location.href}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    }
  });

  container.querySelector('#td-reset-progress-btn')?.addEventListener('click', () => {
    resetTdProgress(tdKey);
    showToast('Progression du TD réinitialisée.');
    rerender();
  });

  // Ouvrir le volet d'effort sur un exercice
  container.querySelectorAll('[data-td-finish-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const num = btn.dataset.tdFinishToggle;
      const panel = container.querySelector(`#td-effort-panel-${num}`);
      if (!panel) return;
      const willOpen = panel.hidden;
      panel.hidden = !willOpen;
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  // Sauvegarder le brouillon texte au fil de la saisie
  container.querySelectorAll('[data-td-effort-text]').forEach((textarea) => {
    textarea.addEventListener('input', () => {
      const num = Number(textarea.dataset.tdEffortText);
      const prog = loadTdProgress(tdKey);
      prog.drafts[num] = { ...(prog.drafts[num] || {}), text: textarea.value };
      saveTdProgress(tdKey, prog);
    });
  });

  container.querySelectorAll('[data-td-effort-paper]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const num = Number(cb.dataset.tdEffortPaper);
      const prog = loadTdProgress(tdKey);
      prog.drafts[num] = { ...(prog.drafts[num] || {}), onPaper: Boolean(cb.checked) };
      saveTdProgress(tdKey, prog);
    });
  });

  container.querySelectorAll('[data-td-effort-photo]').forEach((input) => {
    input.addEventListener('change', () => {
      const file = input.files?.[0];
      if (!file) return;
      const check = validateImageFile(file);
      if (!check.ok) {
        input.value = '';
        showToast(check.error);
        return;
      }
      const num = Number(input.dataset.tdEffortPhoto);
      const prog = loadTdProgress(tdKey);
      prog.drafts[num] = { ...(prog.drafts[num] || {}), photoName: file.name, onPaper: true };
      saveTdProgress(tdKey, prog);
      showToast(`Brouillon photo « ${file.name} » joint.`);
    });
  });

  // Valider et débloquer le corrigé de cet exercice uniquement
  container.querySelectorAll('[data-td-validate]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!hasActivePass()) {
        openPassPaywallModal({ feature: 'les corrigés détaillés de tous les TD' });
        return;
      }
      const num = Number(btn.dataset.tdValidate);
      const textVal = (container.querySelector(`#td-effort-text-${num}`)?.value || '').trim();
      const paperChecked = Boolean(container.querySelector(`[data-td-effort-paper="${num}"]`)?.checked);
      const prog = loadTdProgress(tdKey);
      const hasPhoto = Boolean(prog.drafts?.[num]?.photoName);

      if (!textVal && !paperChecked && !hasPhoto) {
        showToast('Note ton résultat ou coche « J’ai rédigé mon brouillon sur papier ».');
        return;
      }

      const wasDone = prog.completed.includes(num);
      prog.drafts[num] = {
        ...(prog.drafts[num] || {}),
        text: textVal,
        onPaper: paperChecked || hasPhoto
      };
      if (!wasDone) {
        prog.completed.push(num);
        store.addXp(5);
      }
      saveTdProgress(tdKey, prog);
      scheduleCloudSync(store);
      showToast(`Exercice ${num} validé ! +5 XP · Corrigé débloqué.`);
      rerender();
    });
  });

  // Déplier le corrigé détaillé directement sous l'exercice validé
  container.querySelectorAll('[data-td-inline-sol-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const num = btn.dataset.tdInlineSolToggle;
      const box = container.querySelector(`#td-inline-sol-${num}`);
      if (!box) return;
      const willShow = box.hidden;
      box.hidden = !willShow;
      btn.setAttribute('aria-expanded', willShow ? 'true' : 'false');
      btn.textContent = willShow ? 'Masquer le corrigé détaillé' : 'Voir le corrigé détaillé';
    });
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
