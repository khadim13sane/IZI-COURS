/**
 * Composant réutilisable AnnalesReader — Lecteur d’Annales officielles (BFEM 3ème & BAC Terminale)
 * - Zone A : Barre sticky (Fil d’Ariane, ← Session-1 / Session+1 →, Mode Papier par défaut, Chrono Mode Examen, Zoom, Plein écran, Hors ligne, Partager)
 * - Zone B : Page de garde officielle DaradjiSN (métadonnées, Mode d’emploi, mini-sommaire 2 ancres)
 * - Zone C : Partie 1 — Sujet officiel intégral (QCM, tableaux stats, figures SVG, KaTeX, barèmes, mention DEXCO/Office du Bac)
 * - Zone D : Partie 2 — Corrigé détaillé avec verrouillage anti-spoil + passAccess.js + Mode Admin 100 % déverrouillé
 */
import { ANNALES_PAPERS } from '../data/annales.js';
import { getAdjacentAnnales, normalizeSubjectKey } from '../data/annales/index.js';
import { renderBreadcrumb, bindBreadcrumbShare } from './breadcrumb.js';
import { renderIcon } from './icons.js';
import { showToast } from './toast.js';
import { hasActivePass, isAdminBypassActive } from '../lib/passAccess.js';
import { openPassPaywallModal } from './passPaywallModal.js';
import { escapeHtml } from '../utils/dom.js';
import { formatMathInline, formatExerciseContent } from '../utils/mathFormat.js';

let activeAnnaleTimerId = null;

export function clearAnnaleExamTimer() {
  if (activeAnnaleTimerId) {
    window.clearInterval(activeAnnaleTimerId);
    activeAnnaleTimerId = null;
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

function getPaperModePref() {
  try {
    const saved = localStorage.getItem('daraji:annalePaperMode');
    return saved === null ? true : saved === '1'; // Mode Papier activé par défaut
  } catch {
    return true;
  }
}

function setPaperModePref(active) {
  try {
    localStorage.setItem('daraji:annalePaperMode', active ? '1' : '0');
  } catch {
    // ignore storage errors
  }
}

function isAnnaleUnlocked(paperId) {
  try {
    return localStorage.getItem(`daraji:annaleUnlocked:${paperId}`) === '1';
  } catch {
    return false;
  }
}

function setAnnaleUnlocked(paperId) {
  try {
    localStorage.setItem(`daraji:annaleUnlocked:${paperId}`, '1');
  } catch {
    // ignore storage errors
  }
}

function isAnnaleOffline(paperId) {
  try {
    return localStorage.getItem(`daraji:annaleOffline:${paperId}`) === '1';
  } catch {
    return false;
  }
}

function toggleAnnaleOffline(paperId) {
  const next = !isAnnaleOffline(paperId);
  try {
    localStorage.setItem(`daraji:annaleOffline:${paperId}`, next ? '1' : '0');
  } catch {
    // ignore storage errors
  }
  return next;
}

function renderDataTableHtml(tbl) {
  if (!tbl || !Array.isArray(tbl.headers) || !Array.isArray(tbl.rows)) return '';
  return `
    <div class="ar-table-scroll">
      <table class="data-table ar-table">
        <thead>
          <tr>${tbl.headers.map((h) => `<th scope="col">${formatMathInline(h)}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${tbl.rows
            .map((row) => `<tr>${row.map((c) => `<td>${formatMathInline(c)}</td>`).join('')}</tr>`)
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderSubjectExerciseBlock(ex, idx) {
  return `
    <article class="ar-exercise-card" id="ar-exo-${idx + 1}">
      <div class="ar-exercise-head">
        <h3>${escapeHtml(ex.title)}</h3>
        <span class="ar-points-badge">${escapeHtml(String(ex.points || 0))} point${Number(ex.points) > 1 ? 's' : ''}</span>
      </div>

      ${ex.intro ? `<p class="ar-exercise-intro">${formatMathInline(ex.intro)}</p>` : ''}

      ${
        ex.figureSvg
          ? `<figure class="ar-figure">
              <div class="ar-figure-canvas">${ex.figureSvg}</div>
              ${ex.figureCaption ? `<figcaption class="ar-figure-caption">${formatMathInline(ex.figureCaption)}</figcaption>` : ''}
            </figure>`
          : ''
      }

      ${
        Array.isArray(ex.qcmTable) && ex.qcmTable.length
          ? `<div class="ar-table-scroll">
              <table class="data-table ar-qcm-table">
                <thead>
                  <tr>
                    <th scope="col" style="width:48px;">N°</th>
                    <th scope="col">Question</th>
                    <th scope="col">Réponse A</th>
                    <th scope="col">Réponse B</th>
                    <th scope="col">Réponse C</th>
                  </tr>
                </thead>
                <tbody>
                  ${ex.qcmTable
                    .map(
                      (row) => `
                    <tr>
                      <td><strong>${escapeHtml(row.num)}</strong></td>
                      <td>${formatMathInline(row.question)}</td>
                      <td>${formatMathInline(row.a)}</td>
                      <td>${formatMathInline(row.b)}</td>
                      <td>${formatMathInline(row.c)}</td>
                    </tr>
                  `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>`
          : ''
      }

      ${renderDataTableHtml(ex.dataTable)}

      ${
        Array.isArray(ex.questions) && ex.questions.length
          ? `<ol class="ar-question-list">
              ${ex.questions
                .map(
                  (q) => `
                <li class="ar-question-item">
                  <span class="ar-question-text">${formatMathInline(q.text || q)}</span>
                  ${q.bareme ? `<span class="ar-q-bareme">(${escapeHtml(q.bareme)})</span>` : ''}
                </li>
              `
                )
                .join('')}
            </ol>`
          : ''
      }

      ${ex.statement ? `<div class="ar-statement-body">${formatExerciseContent(ex.statement)}</div>` : ''}
    </article>
  `;
}

function renderCorrectionExerciseBlock(paper, ex, idx) {
  const assistantPrompt = encodeURIComponent(
    `Explique-moi étape par étape ${ex.title} du sujet ${paper.exam} ${paper.year} (${paper.subjectLabel}).`
  );
  const assistantHref = `#/assistant?classe=${encodeURIComponent(paper.classId || '3eme')}&matiere=${encodeURIComponent(normalizeSubjectKey(paper.subjectSlug || paper.subjectId))}&prompt=${assistantPrompt}`;

  return `
    <article class="ar-solution-card" id="ar-sol-${idx + 1}">
      <div class="ar-exercise-head">
        <h3>Corrigé — ${escapeHtml(ex.title)}</h3>
        <span class="ar-points-badge ar-points-badge--sol">${escapeHtml(String(ex.points || 0))} pts</span>
      </div>

      ${
        Array.isArray(ex.qcmCorrection) && ex.qcmCorrection.length
          ? `<div class="ar-table-scroll">
              <table class="data-table ar-qcm-sol-table">
                <thead>
                  <tr>
                    <th scope="col" style="width:48px;">N°</th>
                    <th scope="col" style="width:150px;">Réponse</th>
                    <th scope="col">Justification détaillée</th>
                  </tr>
                </thead>
                <tbody>
                  ${ex.qcmCorrection
                    .map(
                      (row) => `
                    <tr>
                      <td><strong>${escapeHtml(row.num)}</strong></td>
                      <td><strong>${formatMathInline(row.answer)}</strong></td>
                      <td>${formatMathInline(row.justification)}</td>
                    </tr>
                  `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>`
          : ''
      }

      ${renderDataTableHtml(ex.solutionTable)}

      ${
        Array.isArray(ex.solutionSteps) && ex.solutionSteps.length
          ? `<ol class="ar-solution-steps">
              ${ex.solutionSteps.map((st) => `<li>${formatMathInline(st)}</li>`).join('')}
            </ol>`
          : ''
      }

      ${ex.solution ? `<div class="ar-statement-body">${formatExerciseContent(ex.solution)}</div>` : ''}

      ${
        ex.finalResult
          ? `<div class="ar-final-result-box">
              <strong>Résultat final :</strong> ${formatMathInline(ex.finalResult)}
            </div>`
          : ''
      }

      <div class="ar-solution-footer">
        <a href="${assistantHref}" class="btn btn-outline btn-sm ar-ask-ai-btn" data-ar-ask-ai="1">
          ${renderIcon('sparkles', { size: 14 })}
          <span>Demander une explication à Assistant Daradji</span>
        </a>
      </div>
    </article>
  `;
}

export function renderAnnalesReader(paperId) {
  clearAnnaleExamTimer();
  const paper = ANNALES_PAPERS.find((p) => p.id === paperId);
  if (!paper) {
    return `
      <div class="container section">
        <div class="card">
          <h1>Annale introuvable</h1>
          <a href="#/annales" class="btn btn-primary" style="align-self:flex-start;">Retour au catalogue des annales</a>
        </div>
      </div>
    `;
  }

  const classId = paper.classId || (paper.exam === 'BFEM' ? '3eme' : 'terminale');
  const classLabel = classId === '3eme' ? '3ème' : 'Terminale';
  const subjectSlug = normalizeSubjectKey(paper.subjectSlug || paper.subjectId);
  const { prev, next } = getAdjacentAnnales(ANNALES_PAPERS, paper);
  const isPaperMode = getPaperModePref();
  const isOffline = isAnnaleOffline(paper.id);
  const adminBypass = isAdminBypassActive();
  const userHasPass = hasActivePass();
  const canUnlockFreely = adminBypass || Boolean(paper.isFree) || userHasPass;
  const showCorrection = adminBypass || (canUnlockFreely && isAnnaleUnlocked(paper.id));

  const sessionMeta = paper.sessionLabel || 'Session normale · 1er groupe';
  const coeffText = paper.coefficient ? `Coefficient ${paper.coefficient}` : paper.exam === 'BFEM' ? 'Coefficient 3' : 'Coefficient 5';
  const sourceText =
    paper.sourceNotice ||
    (paper.exam === 'BFEM'
      ? 'Sujet officiel — Direction des Examens et Concours (DEXCO / Sénégal)'
      : 'Sujet officiel — Office du Baccalauréat du Sénégal');
  const durationBtnLabel = formatChrono((paper.durationMinutes || 120) * 60).slice(0, 5).replace(':', 'h');

  return `
    <div class="ar-root" id="ar-root" data-paper-id="${escapeHtml(paper.id)}" data-duration-sec="${(paper.durationMinutes || 120) * 60}">
      <div class="container">
        ${renderBreadcrumb(
          [
            { label: 'Accueil', href: '#/' },
            { label: classLabel, href: `#/classe/${encodeURIComponent(classId)}` },
            { label: paper.subjectLabel, href: `#/classe/${encodeURIComponent(classId)}/${encodeURIComponent(subjectSlug)}` },
            { label: 'Annales', href: '#/annales' },
            { label: `${paper.exam} ${paper.year}` }
          ],
          {
            title: `DaradjiSN — ${paper.exam} ${paper.subjectLabel} ${paper.year}`,
            text: `Annales officielles ${paper.exam} ${paper.year} (${paper.subjectLabel}) sur DaradjiSN`
          }
        )}

        <!-- HUD flottant discret en haut à droite (chrono si Mode Examen actif + Quitter en Plein écran uniquement) -->
        <div class="ar-floating-hud" aria-label="Contrôles flottants discrets">
          <div class="ar-floating-chrono" id="ar-floating-chrono" hidden role="status" aria-live="off">
            <span class="ar-floating-chrono-icon">${renderIcon('clock', { size: 14 })}</span>
            <span class="ar-floating-chrono-time" id="ar-floating-chrono-time">${formatChrono((paper.durationMinutes || 120) * 60)}</span>
            <button type="button" class="ar-floating-chrono-btn" id="ar-floating-chrono-pause" aria-label="Mettre en pause ou reprendre le chrono">Pause</button>
          </div>
          <button type="button" class="ar-floating-fs-exit" id="ar-floating-fs-exit" aria-label="Quitter le mode plein écran">
            ${renderIcon('close', { size: 14 })}
            <span>Quitter</span>
          </button>
        </div>

        <!-- Zone A : Barre supérieure & outils de lecture (statique en haut du sujet) -->
        <div class="ar-sticky-bar" id="ar-sticky-bar">
          <div class="ar-session-nav">
            <a href="#/annales" class="btn btn-outline btn-sm">
              ${renderIcon('arrowLeft', { size: 14 })}
              <span>Retour au catalogue</span>
            </a>
            <div class="ar-session-arrows">
              ${
                prev
                  ? `<a href="#/annales/${encodeURIComponent(prev.id)}" class="btn btn-outline btn-sm">← ${escapeHtml(prev.exam)} ${prev.year}</a>`
                  : ''
              }
              ${
                next
                  ? `<a href="#/annales/${encodeURIComponent(next.id)}" class="btn btn-outline btn-sm">${escapeHtml(next.exam)} ${next.year} →</a>`
                  : ''
              }
            </div>
          </div>

          <div class="ar-toolbar" role="region" aria-label="Outils du lecteur d’annales">
            <button type="button" class="btn ${isPaperMode ? 'btn-soft' : 'btn-outline'} btn-sm" id="ar-paper-toggle" aria-pressed="${isPaperMode ? 'true' : 'false'}">
              ${renderIcon('book', { size: 14 })}
              <span>${isPaperMode ? 'Mode Papier' : 'Mode Sombre'}</span>
            </button>

            <div class="ar-chrono-group">
              <button type="button" class="btn btn-primary btn-sm" id="ar-chrono-toggle">
                ${renderIcon('clock', { size: 14 })}
                <span id="ar-chrono-label">Mode Examen (${durationBtnLabel})</span>
              </button>
              <button type="button" class="btn btn-outline btn-sm" id="ar-chrono-reset" hidden aria-label="Réinitialiser le chronomètre">Reset</button>
            </div>

            <div class="ar-zoom-group">
              <button type="button" class="btn btn-outline btn-sm" id="ar-zoom-out" aria-label="Réduire le texte">−</button>
              <span class="ar-zoom-val" id="ar-zoom-val">100 %</span>
              <button type="button" class="btn btn-outline btn-sm" id="ar-zoom-in" aria-label="Agrandir le texte">+</button>
            </div>

            <button type="button" class="btn btn-outline btn-sm" id="ar-fullscreen-btn" aria-pressed="false">
              ${renderIcon('maximize', { size: 14 })}
              <span>Plein écran</span>
            </button>

            <button type="button" class="btn ${isOffline ? 'btn-soft' : 'btn-outline'} btn-sm" id="ar-offline-btn" aria-pressed="${isOffline ? 'true' : 'false'}">
              ${renderIcon(isOffline ? 'check' : 'download', { size: 14 })}
              <span>${isOffline ? 'Hors ligne' : 'Hors ligne'}</span>
            </button>

            <button type="button" class="btn btn-whatsapp btn-sm" id="ar-share-wa-btn">
              ${renderIcon('share', { size: 14 })}
              <span>WhatsApp</span>
            </button>
          </div>
        </div>

        <!-- Feuille d'examen (Mode Papier par défaut) -->
        <article class="ar-sheet ${isPaperMode ? 'is-paper-mode' : ''}" id="ar-sheet">
          <!-- Zone B : Page de garde / En-tête officiel -->
          <header class="ar-cover">
            <p class="ar-overline">DaradjiSN · Annales officielles du Sénégal</p>
            <h1 class="ar-title">${escapeHtml(paper.title)}</h1>
            <div class="ar-meta-badges">
              <span class="ar-meta-pill ar-meta-pill--accent">${escapeHtml(sessionMeta)}</span>
              <span class="ar-meta-pill">Durée : ${escapeHtml(paper.durationLabel || '2 heures')}</span>
              <span class="ar-meta-pill">${escapeHtml(coeffText)}</span>
              <span class="ar-meta-pill">Noté sur ${paper.totalPoints || 20}</span>
              ${adminBypass ? '<span class="ar-meta-pill ar-meta-pill--admin">Mode Admin · Corrigé débloqué</span>' : ''}
            </div>

            <div class="ar-guide-box">
              <strong>Mode d’emploi · Avant de commencer</strong>
              <p>
                Installe-toi au calme avec une feuille de brouillon, active le chronomètre <em>Mode Examen</em> et traite l’ensemble du sujet dans les conditions réelles sans consulter le corrigé.
              </p>
            </div>

            <nav class="ar-mini-toc" aria-label="Accès rapide sujet et corrigé">
              <a href="#annale-sujet-complet" class="ar-mini-toc-link is-active" data-ar-scroll="annale-sujet-complet">1. Sujet complet</a>
              <a href="#annale-corrige-detaille" class="ar-mini-toc-link" data-ar-scroll="annale-corrige-detaille">2. Corrigé détaillé</a>
            </nav>
          </header>

          <!-- Zone C : Partie 1 — Sujet officiel intégral -->
          <section class="ar-section" id="annale-sujet-complet">
            <div class="ar-part-banner">
              <span class="ar-part-num">1</span>
              <div>
                <span class="ar-part-kicker">PARTIE 1 · ÉNONCÉ COMPLET</span>
                <h2>Sujet officiel — ${escapeHtml(paper.exam)} ${paper.year} (${escapeHtml(paper.subjectLabel)})</h2>
              </div>
            </div>

            <div class="ar-exercises-stack">
              ${(paper.exercises || []).map((ex, idx) => renderSubjectExerciseBlock(ex, idx)).join('')}
            </div>

            <p class="ar-source-notice">${escapeHtml(sourceText)}</p>
          </section>

          <hr class="ar-divider" />

          <!-- Zone D : Partie 2 — Corrigé détaillé (Verrouillage pédagogique + Pass Daraji) -->
          <section class="ar-section" id="annale-corrige-detaille">
            <div class="ar-part-banner ar-part-banner--solution">
              <span class="ar-part-num">2</span>
              <div>
                <span class="ar-part-kicker">PARTIE 2 · CORRECTION DÉTAILLÉE</span>
                <h2>Corrigé détaillé — ${escapeHtml(paper.exam)} ${paper.year}</h2>
              </div>
            </div>

            ${
              showCorrection
                ? `<div class="ar-solutions-stack">
                    ${(paper.exercises || []).map((ex, idx) => renderCorrectionExerciseBlock(paper, ex, idx)).join('')}
                  </div>`
                : `<div class="ar-locked-card" id="ar-locked-card">
                    <div class="ar-locked-blur" aria-hidden="true">
                      Exercice 1 : QCM corrigé point par point avec justifications complètes et propriétés utilisées.
                      Exercice 2 : Tableau statistique complété, calcul de la moyenne et interpolation linéaire de la médiane.
                      Problème : Démonstrations géométriques, volume du cône et du tronc de cône encadrés.
                    </div>
                    <div class="ar-locked-overlay">
                      <span class="ar-lock-icon" aria-hidden="true">${renderIcon('lock', { size: 22 })}</span>
                      <h3>Tu as fini ton brouillon ?</h3>
                      <p>
                        ${
                          canUnlockFreely
                            ? 'Valide ton essai sur papier pour révéler le corrigé détaillé complet de cette épreuve.'
                            : 'Les corrigés détaillés des Annales 2020–2025 sont inclus dans le Pass Daraji (dès 2 000 FCFA/mois via Wave ou Orange Money).'
                        }
                      </p>
                      <button
                        type="button"
                        class="btn btn-primary"
                        id="ar-unlock-btn"
                        data-can-unlock="${canUnlockFreely ? '1' : '0'}"
                      >
                        ${
                          canUnlockFreely
                            ? 'J’ai terminé mon brouillon — Débloquer le corrigé'
                            : 'Débloquer avec le Pass Daraji'
                        }
                      </button>
                    </div>
                  </div>`
            }
          </section>
        </article>
      </div>
    </div>
  `;
}

export function bindAnnalesReader(container, renderApp, paperId) {
  const root = container.querySelector('#ar-root');
  const sheet = container.querySelector('#ar-sheet');
  if (!root || !sheet) return;

  const paper = ANNALES_PAPERS.find((p) => p.id === paperId);
  if (paper) {
    bindBreadcrumbShare(container, {
      title: `DaradjiSN — ${paper.exam} ${paper.subjectLabel} ${paper.year}`,
      text: `Annales officielles ${paper.exam} ${paper.year} sur DaradjiSN`
    });
  }

  // Mini-sommaire scroll fluide
  root.querySelectorAll('[data-ar-scroll]').forEach((lnk) => {
    lnk.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(lnk.dataset.arScroll);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      root.querySelectorAll('[data-ar-scroll]').forEach((a) => a.classList.toggle('is-active', a === lnk));
    });
  });

  // Toggle Mode Papier / Mode Sombre
  const paperBtn = root.querySelector('#ar-paper-toggle');
  paperBtn?.addEventListener('click', () => {
    const active = sheet.classList.toggle('is-paper-mode');
    setPaperModePref(active);
    paperBtn.className = `btn ${active ? 'btn-soft' : 'btn-outline'} btn-sm`;
    paperBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    const span = paperBtn.querySelector('span');
    if (span) span.textContent = active ? 'Mode Papier' : 'Mode Sombre';
  });

  // Zoom (- / 100 % / +)
  let scale = 1;
  const zoomVal = root.querySelector('#ar-zoom-val');
  const applyZoom = () => {
    sheet.style.setProperty('--ar-scale', String(scale));
    if (zoomVal) zoomVal.textContent = `${Math.round(scale * 100)} %`;
  };
  root.querySelector('#ar-zoom-in')?.addEventListener('click', () => {
    scale = Math.min(1.3, +(scale + 0.1).toFixed(1));
    applyZoom();
  });
  root.querySelector('#ar-zoom-out')?.addEventListener('click', () => {
    scale = Math.max(0.85, +(scale - 0.1).toFixed(1));
    applyZoom();
  });

  // Plein écran (barre d'outils toujours statique + bouton flottant discret "Quitter" en haut à droite)
  const fsBtn = root.querySelector('#ar-fullscreen-btn');
  const floatingFsExit = root.querySelector('#ar-floating-fs-exit');
  const setFullscreenState = (active) => {
    root.classList.toggle('is-fullscreen', active);
    if (fsBtn) {
      fsBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
      fsBtn.innerHTML = active
        ? `${renderIcon('minimize', { size: 14 })} <span>Quitter</span>`
        : `${renderIcon('maximize', { size: 14 })} <span>Plein écran</span>`;
    }
  };
  fsBtn?.addEventListener('click', () => {
    setFullscreenState(!root.classList.contains('is-fullscreen'));
  });
  floatingFsExit?.addEventListener('click', () => {
    setFullscreenState(false);
  });

  // Hors ligne
  const offlineBtn = root.querySelector('#ar-offline-btn');
  offlineBtn?.addEventListener('click', () => {
    const saved = toggleAnnaleOffline(paperId);
    offlineBtn.className = `btn ${saved ? 'btn-soft' : 'btn-outline'} btn-sm`;
    offlineBtn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    offlineBtn.innerHTML = `${renderIcon(saved ? 'check' : 'download', { size: 14 })} <span>Hors ligne</span>`;
    showToast(saved ? 'Annale enregistrée pour lecture hors ligne.' : 'Annale retirée du cache hors ligne.');
  });

  // Partage WhatsApp
  root.querySelector('#ar-share-wa-btn')?.addEventListener('click', () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const msg = `Annales officielles ${paper?.exam || ''} ${paper?.year || ''} (${paper?.subjectLabel || ''}) sur DaradjiSN : ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });

  // Chrono Mode Examen (compte à rebours pause / reset + pastille flottante discrète)
  const totalSec = Number(root.dataset.durationSec) || 7200;
  let remainingSec = totalSec;
  let running = false;
  const chronoBtn = root.querySelector('#ar-chrono-toggle');
  const chronoLabel = root.querySelector('#ar-chrono-label');
  const chronoReset = root.querySelector('#ar-chrono-reset');
  const floatingChrono = root.querySelector('#ar-floating-chrono');
  const floatingTime = root.querySelector('#ar-floating-chrono-time');
  const floatingPause = root.querySelector('#ar-floating-chrono-pause');

  const syncChronoLabel = () => {
    const formatted = formatChrono(remainingSec);
    if (chronoLabel) {
      chronoLabel.textContent = running ? `Pause · ${formatted}` : `Reprendre · ${formatted}`;
    }
    if (floatingTime) {
      floatingTime.textContent = formatted;
    }
    if (floatingPause) {
      floatingPause.textContent = running ? 'Pause' : 'Reprendre';
    }
    if (floatingChrono) {
      floatingChrono.classList.toggle('is-warning', remainingSec > 0 && remainingSec <= 300);
    }
  };

  const toggleChrono = () => {
    if (running) {
      clearAnnaleExamTimer();
      running = false;
      syncChronoLabel();
      return;
    }
    running = true;
    if (chronoReset) chronoReset.hidden = false;
    if (floatingChrono) floatingChrono.hidden = false;
    syncChronoLabel();
    activeAnnaleTimerId = window.setInterval(() => {
      if (!document.body.contains(root)) {
        clearAnnaleExamTimer();
        return;
      }
      remainingSec = Math.max(0, remainingSec - 1);
      syncChronoLabel();
      if (remainingSec === 300) {
        showToast('Il reste 5 minutes sur ton épreuve !');
      }
      if (remainingSec <= 0) {
        clearAnnaleExamTimer();
        running = false;
        syncChronoLabel();
        showToast('Temps écoulé ! Tu peux maintenant débloquer le corrigé.');
      }
    }, 1000);
  };

  chronoBtn?.addEventListener('click', toggleChrono);
  floatingPause?.addEventListener('click', toggleChrono);

  chronoReset?.addEventListener('click', () => {
    clearAnnaleExamTimer();
    running = false;
    remainingSec = totalSec;
    chronoReset.hidden = true;
    if (floatingChrono) floatingChrono.hidden = true;
    const durShort = formatChrono(totalSec).slice(0, 5).replace(':', 'h');
    if (chronoLabel) chronoLabel.textContent = `Mode Examen (${durShort})`;
  });

  // Déblocage du corrigé (gratuit/Pass Daraji)
  const unlockBtn = root.querySelector('#ar-unlock-btn');
  unlockBtn?.addEventListener('click', () => {
    if (unlockBtn.dataset.canUnlock === '1') {
      setAnnaleUnlocked(paperId);
      showToast('Corrigé détaillé débloqué !');
      renderApp();
    } else {
      openPassPaywallModal({ feature: 'les corrigés détaillés des Annales 2020–2025' });
    }
  });

  // Assistant Daradji sur un exercice corrigé (soumis au Pass Daraji / Mode Admin)
  root.querySelectorAll('[data-ar-ask-ai]').forEach((lnk) => {
    lnk.addEventListener('click', (e) => {
      if (!hasActivePass()) {
        e.preventDefault();
        openPassPaywallModal({ feature: 'l’Assistant Daradji' });
      }
    });
  });
}
