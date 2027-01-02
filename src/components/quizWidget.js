import { escapeHtml } from '../utils/dom.js';
import { formatMathInline } from '../utils/mathFormat.js';
import { renderIcon } from './icons.js';
import { showToast } from './toast.js';
import {
  openAuthModal,
  shouldShowSoftQuizPrompt,
  dismissSoftQuizPrompt48h
} from './authModal.js';
import { setExamFocusLock, clearExamFocusLock } from '../lib/examFocusLock.js';

export function buildQuestionPool(lesson, store, maxCount) {
  const base = (lesson.quiz || []).map((q, idx) => ({
    ...q,
    topicLabel: lesson.chapter || lesson.title,
    _key: `${lesson.id}:${q.id || idx}`
  }));

  if (maxCount <= base.length || !store) {
    return base.slice(0, maxCount);
  }

  const pool = [...base];
  const seen = new Set(pool.map((q) => q.question));
  const siblings = store
    .getLessonsByFilter({ classId: lesson.classId, subjectId: lesson.subjectId })
    .filter((other) => other.id !== lesson.id && other.quiz?.length);

  for (const other of siblings) {
    for (let i = 0; i < other.quiz.length; i += 1) {
      if (pool.length >= maxCount) break;
      const q = other.quiz[i];
      if (!seen.has(q.question)) {
        seen.add(q.question);
        pool.push({
          ...q,
          topicLabel: other.chapter || other.title,
          _key: `${other.id}:${q.id || i}`
        });
      }
    }
    if (pool.length >= maxCount) break;
  }

  return pool.slice(0, maxCount);
}

function formatDuration(seconds) {
  const s = Math.max(1, Math.round(seconds));
  if (s < 60) return `${s} s`;
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return rem ? `${mins} min ${rem} s` : `${mins} min`;
}

function renderQuestionsListHtml(questions) {
  return questions
    .map(
      (q, qIdx) => `
      <div class="quiz-question-card" data-q-index="${qIdx}">
        <div class="cluster" style="justify-content:space-between;margin-bottom:0.35rem;">
          <span class="muted" style="font-size:0.78rem;font-weight:700;">Question ${qIdx + 1} / ${questions.length}</span>
          ${q.topicLabel ? `<span class="badge badge-indigo" style="font-size:0.72rem;">${escapeHtml(q.topicLabel)}</span>` : ''}
        </div>
        <p class="quiz-question-text">${formatMathInline(q.question)}</p>
        <div class="quiz-options" role="group" aria-label="Choix de réponse pour la question ${qIdx + 1}">
          ${q.options
            .map(
              (opt, oIdx) => `
              <button
                type="button"
                class="quiz-option"
                data-q-index="${qIdx}"
                data-opt-index="${oIdx}"
              >
                <span class="quiz-option-letter" aria-hidden="true">${String.fromCharCode(65 + oIdx)}</span>
                <span class="quiz-option-text">${formatMathInline(opt)}</span>
              </button>
            `
            )
            .join('')}
        </div>
        <div class="quiz-feedback" id="quiz-feedback-${qIdx}" hidden></div>
      </div>
    `
    )
    .join('');
}

export function renderQuizWidget(lesson, savedScore, store = null) {
  const baseQuestions = lesson.quiz || [];
  if (!baseQuestions.length) {
    return `<p class="muted">Aucun quiz d’auto-évaluation n’est encore associé à cette fiche.</p>`;
  }

  const quickCount = baseQuestions.length;
  const quickPool = buildQuestionPool(lesson, store, quickCount);
  const fullPool = buildQuestionPool(lesson, store, 15);
  const bestScore = savedScore?.bestScore ?? savedScore?.score;
  const bestTotal = savedScore?.bestTotal ?? savedScore?.total;

  return `
    <div id="quiz-widget" class="quiz-engine" data-lesson-id="${escapeHtml(lesson.id)}">
      <div class="quiz-top-bar">
        <div class="quiz-mode-switch" role="group" aria-label="Mode du quiz">
          <button type="button" class="tab-btn is-active quiz-mode-btn" data-mode="quick" aria-pressed="true">
            Quiz rapide (${quickPool.length} question${quickPool.length > 1 ? 's' : ''})
          </button>
          ${
            fullPool.length > quickPool.length
              ? `<button type="button" class="tab-btn quiz-mode-btn" data-mode="full" aria-pressed="false">
                  Entraînement complet (${fullPool.length} questions)
                </button>`
              : ''
          }
        </div>
        <div class="cluster">
          ${
            bestScore !== undefined && bestTotal
              ? `<span class="badge badge-success" id="quiz-best-badge">Meilleur score : ${bestScore} / ${bestTotal}</span>`
              : `<span class="badge badge-violet" id="quiz-best-badge">${quickPool.length} question${quickPool.length > 1 ? 's' : ''}</span>`
          }
          <a href="#/prof?lecon=${encodeURIComponent(lesson.id)}" class="btn btn-outline btn-sm" id="quiz-assign-class-btn">Assigner à ma classe</a>
        </div>
      </div>

      <div class="quiz-progress-panel" aria-live="polite">
        <div class="cluster" style="justify-content:space-between;font-size:0.86rem;font-weight:700;">
          <span id="quiz-progress-label">Question 1 / ${quickPool.length} · 0 répondue</span>
          <span id="quiz-live-score" class="muted">Score : 0 / ${quickPool.length}</span>
        </div>
        <div class="progress-track" style="margin-top:0.4rem;">
          <div id="quiz-progress-fill" class="progress-fill" style="width:0%;"></div>
        </div>
      </div>

      <div id="quiz-questions-container">
        ${renderQuestionsListHtml(quickPool)}
      </div>

      <div id="quiz-summary" class="quiz-summary-card" hidden></div>
    </div>
  `;
}

export function bindQuizWidget(container, lesson, store) {
  const widget = container.querySelector('#quiz-widget');
  if (!widget || !lesson.quiz?.length) return;

  let currentMode = 'quick';
  const quickCount = lesson.quiz.length;
  let activeQuestions = buildQuestionPool(lesson, store, quickCount);
  let answers = new Map();
  let startedAt = Date.now();

  const questionsEl = widget.querySelector('#quiz-questions-container');
  const progressLabel = widget.querySelector('#quiz-progress-label');
  const progressFill = widget.querySelector('#quiz-progress-fill');
  const liveScoreEl = widget.querySelector('#quiz-live-score');
  const bestBadge = widget.querySelector('#quiz-best-badge');
  const summaryEl = widget.querySelector('#quiz-summary');

  const updateProgressUi = () => {
    const total = activeQuestions.length;
    const answered = answers.size;
    let correct = 0;
    answers.forEach((v) => {
      if (v.isRight) correct += 1;
    });
    const currentStep = answered >= total ? total : answered + 1;
    const pct = total ? Math.round((answered / total) * 100) : 0;

    if (progressLabel) {
      progressLabel.textContent = `Question ${currentStep} / ${total} · ${answered} répondue${answered > 1 ? 's' : ''}`;
    }
    if (progressFill) {
      progressFill.style.width = `${pct}%`;
    }
    if (liveScoreEl) {
      liveScoreEl.textContent = `Score : ${correct} / ${total}`;
    }
  };

  const resetSession = (mode) => {
    currentMode = mode;
    activeQuestions = buildQuestionPool(lesson, store, mode === 'full' ? 15 : quickCount);
    answers = new Map();
    startedAt = Date.now();
    clearExamFocusLock();
    if (questionsEl) {
      questionsEl.innerHTML = renderQuestionsListHtml(activeQuestions);
    }
    if (summaryEl) {
      summaryEl.hidden = true;
      summaryEl.innerHTML = '';
    }
    widget.querySelectorAll('.quiz-mode-btn').forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    updateProgressUi();
  };

  const renderSummary = () => {
    const total = activeQuestions.length;
    if (answers.size < total) return;

    let correct = 0;
    const toReview = [];
    answers.forEach((entry, qIdx) => {
      if (entry.isRight) {
        correct += 1;
      } else {
        const q = activeQuestions[qIdx];
        toReview.push({
          number: qIdx + 1,
          question: q.question,
          explanation: q.explanation
        });
      }
    });

    // Quiz terminé : résultats et explications s'affichent, l'assistant redevient disponible.
    clearExamFocusLock({ finished: true });
    const elapsedSec = (Date.now() - startedAt) / 1000;
    const xpEarned = correct * 10 + (correct === total ? 20 : 0);
    const saved = store.saveQuizScore(lesson.id, correct, total);

    const challengerName = store.getState().profile?.firstName || 'Un ami';
    const challengeCount = Math.min(5, total);
    let challengeCorrect = 0;
    for (let i = 0; i < challengeCount; i += 1) {
      if (answers.get(i)?.isRight) challengeCorrect += 1;
    }
    const base =
      typeof window !== 'undefined' && window.location
        ? `${window.location.origin}${window.location.pathname}`
        : 'https://daradjisn.vercel.app/';
    const challengeQuery = new URLSearchParams({
      classe: lesson.classId,
      matiere: lesson.subjectId,
      lecon: lesson.id,
      challenger: challengerName,
      score: String(challengeCorrect),
      total: String(challengeCount),
      ids: Array.from({ length: challengeCount }, (_, i) => i).join(',')
    });
    const challengeUrl = `${base}#/defi?${challengeQuery.toString()}`;
    const waText = `${challengerName} a fait ${challengeCorrect}/${challengeCount} sur « ${lesson.title} » sur DaradjiSN ! Peux-tu le battre en 1 min sans rien télécharger ? ${challengeUrl}`;

    if (bestBadge && saved) {
      bestBadge.className = 'badge badge-success';
      bestBadge.textContent = `Meilleur score : ${saved.bestScore} / ${saved.bestTotal}`;
    }

    if (summaryEl) {
      summaryEl.hidden = false;
      summaryEl.innerHTML = `
        <div class="quiz-summary-header">
          <div class="cluster">
            ${renderIcon('target', { size: 22 })}
            <h3>Résumé du quiz : ${correct} / ${total}</h3>
          </div>
          <span class="badge badge-coral">+${xpEarned} XP</span>
        </div>

        <div class="quiz-summary-stats">
          <div class="quiz-stat-pill">
            <span class="muted">Score final</span>
            <strong>${correct} / ${total} (${Math.round((correct / total) * 100)} %)</strong>
          </div>
          <div class="quiz-stat-pill">
            <span class="muted">Temps passé</span>
            <strong>${formatDuration(elapsedSec)}</strong>
          </div>
          <div class="quiz-stat-pill">
            <span class="muted">Points gagnés</span>
            <strong>+${xpEarned} XP</strong>
          </div>
        </div>

        ${
          toReview.length
            ? `<div class="quiz-review-list">
                <strong>Notions à revoir (${toReview.length}) :</strong>
                <ul>
                  ${toReview
                    .map(
                      (item) =>
                        `<li><strong>Q${item.number} :</strong> ${formatMathInline(item.question)}${
                          item.explanation ? ` — <span class="muted">${formatMathInline(item.explanation)}</span>` : ''
                        }</li>`
                    )
                    .join('')}
                </ul>
              </div>`
            : `<p style="color:var(--success-700);font-weight:700;">Sans faute ! Tu maîtrises toutes les questions de cette série.</p>`
        }

        <div class="cluster" style="margin-top:0.75rem;">
          <a
            href="https://wa.me/?text=${encodeURIComponent(waText)}"
            target="_blank"
            rel="noopener"
            id="quiz-challenge-wa-btn"
            class="btn btn-whatsapp btn-sm"
          >
            ${renderIcon('share', { size: 15 })}
            <span>Défier un ami sur WhatsApp</span>
          </a>
          <button type="button" id="quiz-reset-btn" class="btn btn-outline btn-sm">Refaire le quiz</button>
          <a href="#bloc-exercices" id="quiz-to-exercises-btn" class="btn btn-primary btn-sm">Passer aux exercices corrigés</a>
        </div>

        ${
          shouldShowSoftQuizPrompt()
            ? `<div class="soft-auth-quiz-card" id="quiz-soft-auth-card">
                <div class="stack-sm">
                  <strong>Bravo ${correct} / ${total} ! Connecte-toi avec Google pour sauvegarder ton score, tes XP et ta série</strong>
                  <span class="muted" style="font-size:0.84rem;">Tes progrès en mode invité seront transférés automatiquement sans rien perdre.</span>
                </div>
                <div class="cluster" style="margin-top:0.65rem;flex-wrap:wrap;">
                  <button type="button" id="quiz-soft-auth-connect-btn" class="btn btn-primary btn-sm">
                    Continuer avec Google
                  </button>
                  <button type="button" id="quiz-soft-auth-later-btn" class="btn btn-outline btn-sm">
                    Plus tard
                  </button>
                </div>
              </div>`
            : ''
        }
      `;
      summaryEl.querySelector('#quiz-soft-auth-connect-btn')?.addEventListener('click', () => {
        openAuthModal({
          title: `Bravo ${correct} / ${total} ! Sauvegarde tes progrès`,
          subtitle: 'Connecte-toi avec Google en 1 clic pour conserver ton score, tes XP et ta série sur tous tes téléphones.'
        });
      });
      summaryEl.querySelector('#quiz-soft-auth-later-btn')?.addEventListener('click', () => {
        dismissSoftQuizPrompt48h();
        summaryEl.querySelector('#quiz-soft-auth-card')?.remove();
        showToast('Compris ! On ne te le redemandera pas avant 48 h.');
      });
      summaryEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    showToast(`Quiz terminé : ${correct}/${total} (+${xpEarned} XP)`);
  };

  widget.addEventListener('click', (e) => {
    const modeBtn = e.target.closest('.quiz-mode-btn');
    if (modeBtn) {
      const mode = modeBtn.dataset.mode || 'quick';
      if (mode !== currentMode || answers.size > 0) {
        resetSession(mode);
      }
      return;
    }

    const optBtn = e.target.closest('.quiz-option');
    if (optBtn) {
      const qIdx = Number(optBtn.dataset.qIndex);
      const oIdx = Number(optBtn.dataset.optIndex);
      const q = activeQuestions[qIdx];
      if (!q || answers.has(qIdx)) return;

      const isRight = oIdx === q.correctIndex;
      answers.set(qIdx, { isRight, chosen: oIdx });
      // Quiz commencé : l'Assistant Daradji reste en pause jusqu'au résumé final.
      setExamFocusLock(true, { type: 'quiz', title: lesson.title, id: lesson.id });

      const card = widget.querySelector(`.quiz-question-card[data-q-index="${qIdx}"]`);
      card.querySelectorAll('.quiz-option').forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.correctIndex) {
          btn.classList.add('is-correct');
        } else if (idx === oIdx && !isRight) {
          btn.classList.add('is-wrong');
        }
      });

      const fb = card.querySelector(`#quiz-feedback-${qIdx}`);
      fb.hidden = false;
      fb.className = `quiz-feedback is-open ${isRight ? 'is-right' : 'is-wrong'}`;
      fb.innerHTML = `<strong>${isRight ? 'Bonne réponse !' : 'Mauvaise réponse.'}</strong> ${formatMathInline(q.explanation || '')}`;

      updateProgressUi();
      renderSummary();
      return;
    }

    if (e.target.id === 'quiz-reset-btn') {
      resetSession(currentMode);
      return;
    }

    if (e.target.id === 'quiz-to-exercises-btn') {
      e.preventDefault();
      document.getElementById('bloc-exercices')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}
