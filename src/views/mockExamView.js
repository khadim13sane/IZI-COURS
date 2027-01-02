import { ANNALES_PAPERS as ALL_ANNALES_PAPERS } from '../data/annales.js';
import { canAccessClass, visibleAnnales } from '../lib/classAccess.js';

/** Annales du cloisonnement : un élève de 3ème n'a que le BFEM, un élève de Terminale que le BAC. */
const annales = () => visibleAnnales(ALL_ANNALES_PAPERS);
import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { escapeHtml, validateImageFile, sanitizeImageDataUrl } from '../utils/dom.js';
import { formatExerciseContent } from '../utils/mathFormat.js';
import { saveMockExamResultCloud } from '../lib/cloud.js';
import { withCorrections, loadAnnaleCorrections } from '../lib/corriges.js';
import { hasActivePass } from '../lib/passAccess.js';
import { setExamFocusLock, clearExamFocusLock } from '../lib/examFocusLock.js';
import { openPassPaywallModal } from '../components/passPaywallModal.js';

let mockExamTimerId = null;

function lockAssistantForMock(paper) {
  setExamFocusLock(true, {
    type: 'examen-blanc',
    title: `${paper.exam || ''} ${paper.year || ''} · ${paper.subjectLabel || ''}`.replace(/\s+/g, ' ').trim() || 'Examen blanc',
    id: paper.id
  });
}

function clearMockExamTimer() {
  if (mockExamTimerId && typeof window !== 'undefined') {
    window.clearInterval(mockExamTimerId);
    mockExamTimerId = null;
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

function getMention(scoreOutOf20) {
  if (scoreOutOf20 >= 16) return { label: 'Très Bien', badgeClass: 'badge-success' };
  if (scoreOutOf20 >= 14) return { label: 'Bien', badgeClass: 'badge-violet' };
  if (scoreOutOf20 >= 12) return { label: 'Assez Bien', badgeClass: 'badge-indigo' };
  if (scoreOutOf20 >= 10) return { label: 'Passable', badgeClass: 'badge-coral' };
  return { label: 'À consolider', badgeClass: 'badge-coral' };
}

function examBadgeLabel(exam) {
  return exam === 'BFEM' ? 'BFEM' : 'BAC';
}

function defaultExamForProfile(store) {
  const classId = store.getState().profile?.classId || '3eme';
  if (['terminale', 'tle', 'premiere', '1ere', 'seconde', '2nde'].includes(classId)) {
    return 'Baccalauréat';
  }
  return 'BFEM';
}

function getPapersForExam(exam) {
  return annales().filter((p) => p.exam === exam).sort((a, b) => b.year - a.year);
}

function getSubjectsForExam(exam) {
  const map = new Map();
  getPapersForExam(exam).forEach((p) => {
    if (!map.has(p.subjectId)) {
      map.set(p.subjectId, p.subjectLabel);
    }
  });
  return [...map.entries()];
}

function getPaperForSelection(exam, subjectId, preferredPaperId = '') {
  if (preferredPaperId) {
    const exact = annales().find((p) => p.id === preferredPaperId);
    if (exact) return withCorrections(exact);
  }
  const papers = getPapersForExam(exam);
  const bySubject = papers.filter((p) => p.subjectId === subjectId);
  return withCorrections(bySubject[0] || papers[0] || annales()[0]);
}

function estimateInitialExerciseScore(ex, response) {
  const max = Number(ex.points) || 5;
  if (!response) return 0;
  if (response.evalStatus === 'done') return Math.round(max * 0.8 * 2) / 2;
  if (response.evalStatus === 'partial') return Math.round(max * 0.5 * 2) / 2;
  const hasWork = Boolean((response.text || '').trim() || response.photoDataUrl);
  if (hasWork) return Math.round(max * 0.5 * 2) / 2;
  return 0;
}

function computeScoreSummary(paper, scoresMap) {
  const totalPoints = paper.exercises.reduce((acc, ex) => acc + (Number(ex.points) || 0), 0) || paper.totalPoints || 20;
  const earnedTotal = paper.exercises.reduce((acc, ex) => acc + (Number(scoresMap[ex.id]) || 0), 0);
  const raw20 = totalPoints > 0 ? (earnedTotal / totalPoints) * 20 : 0;
  const scoreOutOf20 = Math.round(raw20 * 10) / 10;
  const mention = getMention(scoreOutOf20);
  return { earnedTotal, totalPoints, scoreOutOf20, mention };
}

function buildCatchUpTips(paper, scoresMap) {
  const gaps = paper.exercises
    .map((ex, idx) => {
      const max = Number(ex.points) || 0;
      const earned = Number(scoresMap[ex.id]) || 0;
      const lost = Math.max(0, Math.round((max - earned) * 10) / 10);
      return { idx: idx + 1, title: ex.title, max, earned, lost };
    })
    .filter((item) => item.lost > 0)
    .sort((a, b) => b.lost - a.lost);

  if (!gaps.length) {
    return [
      'Excellent travail : tous les points du barème ont été validés.',
      'Continue à t’entraîner en Conditions réelles pour maintenir ta rapidité le jour J.'
    ];
  }

  return gaps.slice(0, 3).map(
    (g) =>
      `Exercice ${g.idx} (${g.lost} pt${g.lost > 1 ? 's' : ''} à récupérer sur ${g.max}) : reprends la méthode détaillée dans le corrigé de « ${g.title} » pour sécuriser ces points facilement.`
  );
}

function createSessionState(store, params = {}) {
  const preferredPaper = params.paper ? annales().find((p) => p.id === params.paper) : null;
  const exam = preferredPaper ? preferredPaper.exam : defaultExamForProfile(store);
  const subjects = getSubjectsForExam(exam);
  const subjectId = preferredPaper ? preferredPaper.subjectId : subjects[0]?.[0] || 'maths';
  const paper = getPaperForSelection(exam, subjectId, preferredPaper?.id || '');

  return {
    step: 'config', // 'config' | 'running' | 'review'
    exam: paper.exam,
    subjectId: paper.subjectId,
    paperId: paper.id,
    format: 'express', // 'express' | 'real'
    totalSeconds: 20 * 60,
    remainingSeconds: 20 * 60,
    alert5MinShown: false,
    autoSubmitted: false,
    savedRecordId: null,
    responses: {}, // { [ex.id]: { text, photoDataUrl, photoName, evalStatus } }
    scores: {} // { [ex.id]: number }
  };
}

let activeSession = null;

function renderConfigPhase(session) {
  const subjects = getSubjectsForExam(session.exam);
  const paper = getPaperForSelection(session.exam, session.subjectId, session.paperId);
  const realLabel = paper.durationLabel || `${paper.durationMinutes} min`;
  const badge = examBadgeLabel(session.exam);

  return `
    <section class="section" style="padding-top:0.75rem;">
      <div class="section-header section-header-row">
        <div>
          <div class="cluster" style="margin-bottom:0.4rem;">
            <span class="badge ${session.exam === 'BFEM' ? 'badge-violet' : 'badge-coral'}">${badge}</span>
            <span class="badge badge-indigo">Simulation officielle sans correction visible</span>
          </div>
          <h1>Examen Blanc Chronométré</h1>
          <p class="muted">
            Choisis ton examen, ta matière et ton format. Les corrections restent masquées pendant toute la durée de l’épreuve, puis un bilan façon correcteur officiel calcule ta note sur 20.
          </p>
        </div>
        <a href="#/annales" class="btn btn-outline btn-sm">Retour aux Annales</a>
      </div>

      <article class="card stack-md" id="mock-exam-config-card">
        <div class="stack-sm">
          <label class="field-label" style="font-weight:700;">1. Niveau d’examen</label>
          <div class="cluster">
            ${canAccessClass('3eme') ? `<button
              type="button"
              class="btn ${session.exam === 'BFEM' ? 'btn-primary' : 'btn-outline'} btn-sm"
              data-exam-choice="BFEM"
            >
              <span class="badge badge-violet" style="margin-right:0.35rem;">BFEM</span> Collège · 3ème
            </button>` : ''}
            ${canAccessClass('terminale') ? `<button
              type="button"
              class="btn ${session.exam === 'Baccalauréat' ? 'btn-primary' : 'btn-outline'} btn-sm"
              data-exam-choice="Baccalauréat"
            >
              <span class="badge badge-coral" style="margin-right:0.35rem;">BAC</span> Lycée · Terminale
            </button>` : ''}
          </div>
        </div>

        <div class="grid grid-2">
          <div class="form-field">
            <label for="mock-exam-subject">2. Matière</label>
            <select id="mock-exam-subject" class="select">
              ${subjects
                .map(
                  ([id, label]) =>
                    `<option value="${escapeHtml(id)}" ${session.subjectId === id ? 'selected' : ''}>${escapeHtml(label)}</option>`
                )
                .join('')}
            </select>
          </div>

          <div class="form-field">
            <label for="mock-exam-paper">Sujet d’épreuve</label>
            <select id="mock-exam-paper" class="select">
              ${getPapersForExam(session.exam)
                .filter((p) => p.subjectId === session.subjectId)
                .map(
                  (p) =>
                    `<option value="${escapeHtml(p.id)}" ${paper.id === p.id ? 'selected' : ''}>${escapeHtml(p.title)} (${p.totalPoints} pts)</option>`
                )
                .join('')}
            </select>
          </div>
        </div>

        <div class="stack-sm">
          <label class="field-label" style="font-weight:700;">3. Format chronométré</label>
          <div class="grid grid-2">
            <button
              type="button"
              class="card card-interactive mock-format-card ${session.format === 'express' ? 'is-selected' : ''}"
              data-format-choice="express"
              style="text-align:left;"
            >
              <div class="cluster" style="justify-content:space-between;">
                <strong>Épreuve Express (20 min)</strong>
                <span class="badge badge-violet">Rapide</span>
              </div>
              <p class="muted" style="font-size:0.88rem;margin-top:0.35rem;">
                Format court idéal pour réviser un sujet complet sous pression et obtenir ta note sur 20 rapidement.
              </p>
            </button>

            <button
              type="button"
              class="card card-interactive mock-format-card ${session.format === 'real' ? 'is-selected' : ''}"
              data-format-choice="real"
              style="text-align:left;"
            >
              <div class="cluster" style="justify-content:space-between;">
                <strong>Conditions réelles (${escapeHtml(realLabel)})</strong>
                <span class="badge badge-coral">Officiel</span>
              </div>
              <p class="muted" style="font-size:0.88rem;margin-top:0.35rem;">
                Durée officielle complète de l’épreuve (${escapeHtml(realLabel)}) avec alerte douce à 5 minutes de la fin.
              </p>
            </button>
          </div>
        </div>

        <div class="callout callout-info">
          <strong>Règles de l’épreuve :</strong> ${paper.exercises.length} exercices · Barème total ${paper.totalPoints} points · Corrections masquées jusqu’à la remise de ta copie.
        </div>

        <div class="cluster">
          <button type="button" id="mock-exam-start-btn" class="btn btn-primary">
            ${renderIcon('play', { size: 18 })}
            <span>Démarrer l’épreuve chronométrée</span>
          </button>
        </div>
      </article>
    </section>
  `;
}

function renderRunningPhase(session, paper) {
  const badge = examBadgeLabel(paper.exam);
  const formatLabel =
    session.format === 'express' ? 'Épreuve Express (20 min)' : `Conditions réelles (${paper.durationLabel})`;
  const isFiveMinWarning = session.remainingSeconds <= 300 && session.remainingSeconds > 0;

  return `
    <section class="section" style="padding-top:0.5rem;">
      <div class="mock-exam-topbar ${isFiveMinWarning ? 'is-warning' : ''}" id="mock-exam-topbar">
        <div class="cluster">
          <span class="badge ${paper.exam === 'BFEM' ? 'badge-violet' : 'badge-coral'}">${badge}</span>
          <strong style="font-size:0.95rem;">${escapeHtml(paper.subjectLabel)}</strong>
          <span class="muted" style="font-size:0.85rem;">${escapeHtml(formatLabel)}</span>
        </div>

        <div class="cluster">
          <span class="badge ${isFiveMinWarning ? 'badge-coral' : 'badge-indigo'}" id="mock-exam-chrono" style="font-size:1rem;font-variant-numeric:tabular-nums;">
            ${formatChrono(session.remainingSeconds)}
          </span>
          <button type="button" id="mock-exam-submit-btn" class="btn btn-primary btn-sm">
            Rendre ma copie
          </button>
        </div>
      </div>

      <div
        id="mock-exam-5min-alert"
        class="mock-exam-alert-5min"
        ${isFiveMinWarning ? '' : 'hidden'}
        role="status"
      >
        <strong>Plus que 5 minutes !</strong> Relis tes résultats et vérifie chaque exercice avant la remise automatique de la copie.
      </div>

      <div class="callout callout-warning" id="mock-exam-locked-notice" style="margin-top:0.85rem;">
        <strong>Corrections masquées pendant l’épreuve :</strong> concentre-toi sur ta démarche. Le corrigé détaillé et ta note sur 20 apparaîtront dès que tu cliqueras sur « Rendre ma copie ».
      </div>

      <div class="stack-md" style="margin-top:1rem;">
        ${paper.exercises
          .map((ex, idx) => {
            const resp = session.responses[ex.id] || { text: '', photoDataUrl: '', photoName: '', evalStatus: '' };
            return `
              <article class="card mock-exam-exercise" data-ex-id="${escapeHtml(ex.id)}">
                <div class="cluster" style="justify-content:space-between;">
                  <h2 style="font-size:1.1rem;">Exercice ${idx + 1} — ${ex.points} point${ex.points > 1 ? 's' : ''}</h2>
                  <span class="badge badge-indigo">${escapeHtml(ex.title)}</span>
                </div>

                <div class="exercise-statement" style="margin-top:0.5rem;">
                  ${formatExerciseContent(ex.statement)}
                </div>

                <div class="stack-sm" style="margin-top:0.85rem;padding-top:0.85rem;border-top:1px solid var(--border);">
                  <div class="form-field">
                    <label for="ex-text-${escapeHtml(ex.id)}">Ta réponse / démarche</label>
                    <textarea
                      id="ex-text-${escapeHtml(ex.id)}"
                      class="input mock-exam-answer"
                      rows="3"
                      data-ex-text="${escapeHtml(ex.id)}"
                      placeholder="Rédige ici ta réponse, tes formules ou les étapes clés de ton brouillon..."
                    >${escapeHtml(resp.text || '')}</textarea>
                  </div>

                  <div class="cluster" style="justify-content:space-between;flex-wrap:wrap;">
                    <div class="cluster">
                      <label class="btn btn-outline btn-sm" style="cursor:pointer;">
                        ${renderIcon('camera', { size: 16 })}
                        <span>Importer une photo du brouillon</span>
                        <input
                          type="file"
                          accept="image/*"
                          capture="environment"
                          data-ex-photo="${escapeHtml(ex.id)}"
                          hidden
                        />
                      </label>
                      ${
                        resp.photoDataUrl
                          ? `<span class="badge badge-success" data-photo-badge="${escapeHtml(ex.id)}">${escapeHtml(resp.photoName || 'Brouillon joint')}</span>
                             <button type="button" class="btn btn-outline btn-sm" data-ex-photo-clear="${escapeHtml(ex.id)}">Retirer</button>`
                          : ''
                      }
                    </div>

                    <div class="cluster" role="group" aria-label="Auto-évaluation exercice ${idx + 1}">
                      <span class="muted" style="font-size:0.82rem;">Auto-évaluation :</span>
                      <button type="button" class="btn btn-sm ${resp.evalStatus === 'done' ? 'btn-primary' : 'btn-outline'}" data-ex-eval="${escapeHtml(ex.id)}" data-eval-val="done">Traité</button>
                      <button type="button" class="btn btn-sm ${resp.evalStatus === 'partial' ? 'btn-primary' : 'btn-outline'}" data-ex-eval="${escapeHtml(ex.id)}" data-eval-val="partial">Partiel</button>
                      <button type="button" class="btn btn-sm ${resp.evalStatus === 'none' ? 'btn-primary' : 'btn-outline'}" data-ex-eval="${escapeHtml(ex.id)}" data-eval-val="none">À revoir</button>
                    </div>
                  </div>

                  ${
                    sanitizeImageDataUrl(resp.photoDataUrl)
                      ? `<img src="${escapeHtml(sanitizeImageDataUrl(resp.photoDataUrl))}" alt="Photo du brouillon pour l'exercice ${idx + 1}" class="mock-exam-draft-preview" />`
                      : ''
                  }
                </div>
              </article>
            `;
          })
          .join('')}
      </div>

      <div class="cluster" style="margin-top:1.25rem;justify-content:flex-end;">
        <button type="button" id="mock-exam-submit-bottom-btn" class="btn btn-primary">
          Rendre ma copie et afficher le corrigé
        </button>
      </div>
    </section>
  `;
}

function renderReviewPhase(session, paper) {
  const badge = examBadgeLabel(paper.exam);
  const { earnedTotal, totalPoints, scoreOutOf20, mention } = computeScoreSummary(paper, session.scores);
  const tips = buildCatchUpTips(paper, session.scores);
  const elapsedSeconds = Math.max(0, session.totalSeconds - session.remainingSeconds);

  return `
    <section class="section" style="padding-top:0.75rem;">
      <article class="card mock-exam-scorecard" id="mock-exam-scorecard">
        <div class="cluster" style="justify-content:space-between;">
          <div class="cluster">
            <span class="badge ${paper.exam === 'BFEM' ? 'badge-violet' : 'badge-coral'}">${badge}</span>
            <span class="badge badge-indigo">${escapeHtml(paper.subjectLabel)}</span>
            <span class="badge badge-success" id="mock-exam-saved-badge">Enregistré dans Suivi</span>
          </div>
          <span class="muted" style="font-size:0.85rem;">
            ${session.autoSubmitted ? 'Remise automatique (temps écoulé)' : 'Copie remise'} · Temps : ${formatChrono(elapsedSeconds)}
          </span>
        </div>

        <div class="cluster" style="justify-content:space-between;align-items:center;margin-top:0.75rem;">
          <div>
            <h1 style="margin-bottom:0.2rem;">Bilan façon correcteur officiel</h1>
            <p class="muted" style="font-size:0.93rem;">
              Ajuste les curseurs de la grille ci-dessous selon le corrigé pour obtenir ta note exacte sur 20.
            </p>
          </div>
          <div style="text-align:right;">
            <div id="mock-exam-final-grade" style="font-size:2.1rem;font-weight:800;color:var(--indigo-900);line-height:1.1;">
              ${scoreOutOf20.toFixed(1).replace('.', ',')} / 20
            </div>
            <div style="margin-top:0.25rem;">
              <span id="mock-exam-mention-badge" class="badge ${mention.badgeClass}">Mention : ${escapeHtml(mention.label)}</span>
              <span class="muted" id="mock-exam-raw-points" style="font-size:0.82rem;margin-left:0.35rem;">(${earnedTotal} / ${totalPoints} pts)</span>
            </div>
          </div>
        </div>

        <div class="mock-exam-tips-card" id="mock-exam-tips" style="margin-top:0.9rem;">
          <strong>Points faciles à rattraper la prochaine fois :</strong>
          <ul style="margin:0.4rem 0 0 1.2rem;padding:0;" id="mock-exam-tips-list">
            ${tips.map((t) => `<li style="margin-bottom:0.25rem;">${escapeHtml(t)}</li>`).join('')}
          </ul>
        </div>

        <div class="cluster" style="margin-top:0.9rem;">
          <button type="button" id="mock-exam-ai-btn" class="btn btn-soft btn-sm">
            ${renderIcon('assistant', { size: 16 })}
            <span>Demander une estimation à l’Assistant IA</span>
          </button>
          <a href="#/suivi" class="btn btn-outline btn-sm">Voir l’historique dans Suivi</a>
          <button type="button" id="mock-exam-restart-btn" class="btn btn-outline btn-sm">Nouvel examen blanc</button>
        </div>
      </article>

      <div class="stack-md" style="margin-top:1.25rem;">
        ${paper.exercises
          .map((ex, idx) => {
            const resp = session.responses[ex.id] || {};
            const currentScore = Number(session.scores[ex.id]) || 0;
            return `
              <article class="card stack-sm" data-review-ex="${escapeHtml(ex.id)}">
                <div class="cluster" style="justify-content:space-between;">
                  <h2 style="font-size:1.1rem;">Exercice ${idx + 1} — ${ex.points} point${ex.points > 1 ? 's' : ''}</h2>
                  <span class="badge badge-violet" id="ex-grade-badge-${escapeHtml(ex.id)}">${currentScore} / ${ex.points} pts</span>
                </div>

                ${
                  resp.text || resp.photoDataUrl
                    ? `<div class="callout callout-info" style="font-size:0.9rem;">
                        <strong>Ta copie :</strong>
                        ${resp.text ? `<div style="margin-top:0.3rem;white-space:pre-wrap;">${escapeHtml(resp.text)}</div>` : ''}
                        ${sanitizeImageDataUrl(resp.photoDataUrl) ? `<img src="${escapeHtml(sanitizeImageDataUrl(resp.photoDataUrl))}" alt="Brouillon exercice ${idx + 1}" class="mock-exam-draft-preview" style="margin-top:0.5rem;" />` : ''}
                      </div>`
                    : ''
                }

                <div class="solution-box">
                  <strong>Corrigé officiel — ${escapeHtml(ex.title)}</strong>
                  <div class="exercise-solution" style="margin-top:0.45rem;">${formatExerciseContent(ex.solution)}</div>
                </div>

                <div class="cluster" style="justify-content:space-between;padding-top:0.5rem;border-top:1px solid var(--border);">
                  <label for="score-range-${escapeHtml(ex.id)}" style="font-weight:600;font-size:0.9rem;">
                    Grille de notation (0 à ${ex.points} pts) :
                  </label>
                  <div class="cluster" style="flex:1;max-width:340px;">
                    <input
                      id="score-range-${escapeHtml(ex.id)}"
                      type="range"
                      min="0"
                      max="${ex.points}"
                      step="0.5"
                      value="${currentScore}"
                      data-ex-score="${escapeHtml(ex.id)}"
                      style="flex:1;"
                    />
                    <span class="badge badge-indigo" id="score-val-${escapeHtml(ex.id)}">${currentScore} / ${ex.points}</span>
                  </div>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    </section>
  `;
}

export function renderMockExamView(store, params = {}) {
  clearMockExamTimer();

  if (!activeSession || (params.paper && activeSession.step === 'config' && activeSession.paperId !== params.paper)) {
    activeSession = createSessionState(store, params);
  }

  const paper = getPaperForSelection(activeSession.exam, activeSession.subjectId, activeSession.paperId);
  const badge = examBadgeLabel(paper.exam);

  let bodyHtml = '';
  if (activeSession.step === 'running') {
    bodyHtml = renderRunningPhase(activeSession, paper);
  } else if (activeSession.step === 'review') {
    bodyHtml = renderReviewPhase(activeSession, paper);
  } else {
    bodyHtml = renderConfigPhase(activeSession);
  }

  return `
    <div class="container">
      ${renderBreadcrumb(
        [
          { label: 'Accueil', href: '#/' },
          { label: 'Annales BFEM & Bac', href: '#/annales' },
          { label: `Examen Blanc (${badge})` }
        ],
        {
          title: `DaradjiSN — Examen Blanc ${badge}`,
          text: `Mode Examen Blanc Chronométré ${badge} sur DaradjiSN`
        }
      )}
      ${bodyHtml}
    </div>
  `;
}

function persistMockExamToStore(store, session, paper) {
  const { totalPoints, scoreOutOf20, mention } = computeScoreSummary(paper, session.scores);
  const elapsedSeconds = Math.max(0, session.totalSeconds - session.remainingSeconds);
  const record = store.saveMockExamResult({
    id: session.savedRecordId,
    paperId: paper.id,
    paperTitle: paper.title,
    exam: paper.exam,
    badge: examBadgeLabel(paper.exam),
    subjectId: paper.subjectId,
    subjectLabel: paper.subjectLabel,
    format: session.format,
    formatLabel:
      session.format === 'express' ? 'Épreuve Express (20 min)' : `Conditions réelles (${paper.durationLabel})`,
    scoreOutOf20,
    totalPoints,
    mention: mention.label,
    elapsedSeconds,
    autoSubmitted: session.autoSubmitted,
    exerciseScores: paper.exercises.map((ex) => ({
      id: ex.id,
      title: ex.title,
      earned: Number(session.scores[ex.id]) || 0,
      max: Number(ex.points) || 0
    }))
  });
  session.savedRecordId = record.id;
  saveMockExamResultCloud({
    examLevel: examBadgeLabel(paper.exam),
    subject: paper.subjectLabel || paper.subjectId,
    format: session.format,
    scoreOn20: scoreOutOf20,
    mention: mention.label,
    durationSeconds: elapsedSeconds,
    details: { paperId: paper.id, paperTitle: paper.title }
  }).catch(() => null);
}

export function bindMockExamView(container, store, params = {}, rerender = () => {}) {
  bindBreadcrumbShare(container, {
    title: 'DaradjiSN — Examen Blanc Chronométré',
    text: 'Entraînement chronométré BFEM et Baccalauréat sur DaradjiSN'
  });

  if (!activeSession) {
    activeSession = createSessionState(store, params);
  }

  const paper = getPaperForSelection(activeSession.exam, activeSession.subjectId, activeSession.paperId);

  if (activeSession.step === 'config') {
    container.querySelectorAll('[data-exam-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextExam = btn.dataset.examChoice;
        const subjects = getSubjectsForExam(nextExam);
        const nextSubj = subjects[0]?.[0] || 'maths';
        const nextPaper = getPaperForSelection(nextExam, nextSubj);
        activeSession.exam = nextExam;
        activeSession.subjectId = nextPaper.subjectId;
        activeSession.paperId = nextPaper.id;
        rerender();
      });
    });

    container.querySelector('#mock-exam-subject')?.addEventListener('change', (e) => {
      activeSession.subjectId = e.target.value;
      const nextPaper = getPaperForSelection(activeSession.exam, activeSession.subjectId);
      activeSession.paperId = nextPaper.id;
      rerender();
    });

    container.querySelector('#mock-exam-paper')?.addEventListener('change', (e) => {
      activeSession.paperId = e.target.value;
      rerender();
    });

    container.querySelectorAll('[data-format-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSession.format = btn.dataset.formatChoice;
        rerender();
      });
    });

    container.querySelector('#mock-exam-start-btn')?.addEventListener('click', async () => {
      // Les énoncés d'annales sont servis par izikit (Pass exigé) : chargement avant de démarrer.
      if ((paper.exercises || []).some((ex) => !ex.questions && !ex.statement && !ex.intro)) {
        if (!hasActivePass()) {
          openPassPaywallModal({ feature: 'les annales et l’examen blanc' });
          return;
        }
        const outcome = await loadAnnaleCorrections(paper.id);
        if (outcome !== 'ok') {
          showToast('Impossible de charger l’annale pour le moment.');
          return;
        }
        showToast('Annale chargée : appuie de nouveau sur Démarrer.');
        rerender();
        return;
      }
      const durationSec =
        activeSession.format === 'express' ? 20 * 60 : (Number(paper.durationMinutes) || 120) * 60;
      activeSession.step = 'running';
      activeSession.totalSeconds = durationSec;
      activeSession.remainingSeconds = durationSec;
      activeSession.alert5MinShown = false;
      activeSession.autoSubmitted = false;
      activeSession.savedRecordId = null;
      activeSession.responses = {};
      activeSession.scores = {};
      lockAssistantForMock(paper);
      rerender();
    });
    // Pas d'épreuve en cours (configuration, ou rechargement de la page) : l'assistant est libre.
    clearExamFocusLock();
    return;
  }

  if (activeSession.step === 'running') {
    lockAssistantForMock(paper);
    const submitExam = (isAuto = false) => {
      clearMockExamTimer();
      clearExamFocusLock({ finished: true });
      activeSession.autoSubmitted = isAuto;
      paper.exercises.forEach((ex) => {
        activeSession.scores[ex.id] = estimateInitialExerciseScore(ex, activeSession.responses[ex.id]);
      });
      activeSession.step = 'review';
      persistMockExamToStore(store, activeSession, paper);
      if (isAuto) {
        showToast('Temps écoulé ! Ta copie a été remise automatiquement.');
      } else {
        showToast('Copie remise ! Consulte ton bilan façon correcteur officiel.');
      }
      rerender();
    };

    const chronoEl = container.querySelector('#mock-exam-chrono');
    const topbarEl = container.querySelector('#mock-exam-topbar');
    const alert5MinEl = container.querySelector('#mock-exam-5min-alert');

    clearMockExamTimer();
    mockExamTimerId = window.setInterval(() => {
      if (!activeSession || activeSession.step !== 'running') {
        clearMockExamTimer();
        return;
      }
      if (activeSession.remainingSeconds > 0) {
        activeSession.remainingSeconds -= 1;
      }
      if (chronoEl) {
        chronoEl.textContent = formatChrono(activeSession.remainingSeconds);
      }
      if (activeSession.remainingSeconds <= 300 && activeSession.remainingSeconds > 0) {
        topbarEl?.classList.add('is-warning');
        if (chronoEl) {
          chronoEl.classList.remove('badge-indigo');
          chronoEl.classList.add('badge-coral');
        }
        if (alert5MinEl) alert5MinEl.hidden = false;
        if (!activeSession.alert5MinShown) {
          activeSession.alert5MinShown = true;
          showToast('Il reste 5 minutes avant la fin de l’épreuve.');
        }
      }
      if (activeSession.remainingSeconds <= 0) {
        submitExam(true);
      }
    }, 1000);

    container.querySelector('#mock-exam-submit-btn')?.addEventListener('click', () => submitExam(false));
    container.querySelector('#mock-exam-submit-bottom-btn')?.addEventListener('click', () => submitExam(false));

    container.querySelectorAll('[data-ex-text]').forEach((textarea) => {
      textarea.addEventListener('input', () => {
        const exId = textarea.dataset.exText;
        activeSession.responses[exId] = {
          ...(activeSession.responses[exId] || {}),
          text: textarea.value
        };
      });
    });

    container.querySelectorAll('[data-ex-eval]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.exEval;
        const val = btn.dataset.evalVal;
        activeSession.responses[exId] = {
          ...(activeSession.responses[exId] || {}),
          evalStatus: val
        };
        container.querySelectorAll(`[data-ex-eval="${exId}"]`).forEach((b) => {
          b.className = `btn btn-sm ${b.dataset.evalVal === val ? 'btn-primary' : 'btn-outline'}`;
        });
      });
    });

    container.querySelectorAll('[data-ex-photo]').forEach((input) => {
      input.addEventListener('change', () => {
        const file = input.files?.[0];
        if (!file) return;
        const check = validateImageFile(file);
        if (!check.ok) {
          input.value = '';
          showToast(check.error);
          return;
        }
        const exId = input.dataset.exPhoto;
        const reader = new FileReader();
        reader.onload = () => {
          const safeUrl = sanitizeImageDataUrl(String(reader.result || ''));
          if (!safeUrl) {
            showToast('Image invalide.');
            return;
          }
          activeSession.responses[exId] = {
            ...(activeSession.responses[exId] || {}),
            photoDataUrl: safeUrl,
            photoName: file.name
          };
          rerender();
        };
        reader.readAsDataURL(file);
      });
    });

    container.querySelectorAll('[data-ex-photo-clear]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.exPhotoClear;
        if (activeSession.responses[exId]) {
          activeSession.responses[exId].photoDataUrl = '';
          activeSession.responses[exId].photoName = '';
        }
        rerender();
      });
    });
    return;
  }

  if (activeSession.step === 'review') {
    const updateLiveScoreUI = () => {
      const { earnedTotal, totalPoints, scoreOutOf20, mention } = computeScoreSummary(paper, activeSession.scores);
      const tips = buildCatchUpTips(paper, activeSession.scores);
      const gradeEl = container.querySelector('#mock-exam-final-grade');
      const mentionEl = container.querySelector('#mock-exam-mention-badge');
      const rawEl = container.querySelector('#mock-exam-raw-points');
      const tipsList = container.querySelector('#mock-exam-tips-list');

      if (gradeEl) gradeEl.textContent = `${scoreOutOf20.toFixed(1).replace('.', ',')} / 20`;
      if (mentionEl) {
        mentionEl.className = `badge ${mention.badgeClass}`;
        mentionEl.textContent = `Mention : ${mention.label}`;
      }
      if (rawEl) rawEl.textContent = `(${earnedTotal} / ${totalPoints} pts)`;
      if (tipsList) {
        tipsList.innerHTML = tips.map((t) => `<li style="margin-bottom:0.25rem;">${escapeHtml(t)}</li>`).join('');
      }
      persistMockExamToStore(store, activeSession, paper);
    };

    container.querySelectorAll('[data-ex-score]').forEach((range) => {
      range.addEventListener('input', () => {
        const exId = range.dataset.exScore;
        const val = Number(range.value) || 0;
        activeSession.scores[exId] = val;
        const ex = paper.exercises.find((e) => e.id === exId);
        const max = ex ? ex.points : 5;
        const valEl = container.querySelector(`#score-val-${exId}`);
        const badgeEl = container.querySelector(`#ex-grade-badge-${exId}`);
        if (valEl) valEl.textContent = `${val} / ${max}`;
        if (badgeEl) badgeEl.textContent = `${val} / ${max} pts`;
        updateLiveScoreUI();
      });
    });

    container.querySelector('#mock-exam-ai-btn')?.addEventListener('click', () => {
      const { scoreOutOf20, mention } = computeScoreSummary(paper, activeSession.scores);
      const prompt = `Je viens de terminer l'examen blanc "${paper.title}" avec une estimation de ${scoreOutOf20}/20 (${mention.label}). Peux-tu me donner des conseils pour gagner plus de points ?`;
      window.location.hash = `#/assistant?prompt=${encodeURIComponent(prompt)}`;
    });

    container.querySelector('#mock-exam-restart-btn')?.addEventListener('click', () => {
      activeSession = createSessionState(store, { paper: paper.id });
      rerender();
    });
  }
}
