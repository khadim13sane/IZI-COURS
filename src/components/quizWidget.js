import { escapeHtml } from '../utils/dom.js';
import { renderIcon } from './icons.js';
import { showToast } from './toast.js';

export function renderQuizWidget(lesson, savedScore) {
  const questions = lesson.quiz || [];
  if (!questions.length) {
    return `<p class="muted">Aucun quiz d’auto-évaluation n’est encore associé à cette fiche.</p>`;
  }

  return `
    <div id="quiz-widget" data-lesson-id="${escapeHtml(lesson.id)}">
      <div class="cluster" style="justify-content:space-between;margin-bottom:0.9rem;">
        <span class="badge badge-violet">${questions.length} question${questions.length > 1 ? 's' : ''}</span>
        ${
          savedScore
            ? `<span class="badge badge-coral">Dernier score : ${savedScore.score} / ${savedScore.total}</span>`
            : ''
        }
      </div>
      ${questions
        .map(
          (q, qIdx) => `
          <div class="quiz-question-card" data-q-index="${qIdx}">
            <p style="font-weight:700;color:var(--indigo-900);">${qIdx + 1}. ${escapeHtml(q.question)}</p>
            <div class="quiz-options" role="group" aria-label="Choix de réponse">
              ${q.options
                .map(
                  (opt, oIdx) => `
                  <button
                    type="button"
                    class="quiz-option"
                    data-q-index="${qIdx}"
                    data-opt-index="${oIdx}"
                  >
                    <span class="badge badge-indigo" style="flex-shrink:0;">${String.fromCharCode(65 + oIdx)}</span>
                    <span>${escapeHtml(opt)}</span>
                  </button>
                `
                )
                .join('')}
            </div>
            <div class="quiz-feedback" id="quiz-feedback-${qIdx}" hidden></div>
          </div>
        `
        )
        .join('')}
      <div id="quiz-summary" class="callout callout-retenir" hidden></div>
      <button type="button" id="quiz-reset-btn" class="btn btn-outline btn-sm">Recommencer le quiz</button>
    </div>
  `;
}

export function bindQuizWidget(container, lesson, store) {
  const widget = container.querySelector('#quiz-widget');
  if (!widget || !lesson.quiz?.length) return;

  const answers = new Map();
  const total = lesson.quiz.length;

  const updateSummary = () => {
    if (answers.size < total) return;
    let correct = 0;
    answers.forEach((val) => {
      if (val) correct += 1;
    });
    store.saveQuizScore(lesson.id, correct, total);
    const summary = widget.querySelector('#quiz-summary');
    summary.hidden = false;
    summary.innerHTML = `
      <div class="callout-header">${renderIcon('target', { size: 18 })} Bilan du quiz : ${correct} / ${total}</div>
      <p>${
        correct === total
          ? 'Excellent travail ! Tu maîtrises les points essentiels de cette leçon.'
          : 'Bon entraînement ! Relis les explications ci-dessus et n’hésite pas à demander de l’aide à l’assistant Daraji.'
      }</p>
    `;
    showToast(`Quiz enregistré : ${correct}/${total}`);
  };

  widget.addEventListener('click', (e) => {
    const optBtn = e.target.closest('.quiz-option');
    if (optBtn) {
      const qIdx = Number(optBtn.dataset.qIndex);
      const oIdx = Number(optBtn.dataset.optIndex);
      const q = lesson.quiz[qIdx];
      if (!q || answers.has(qIdx)) return;

      const isRight = oIdx === q.correctIndex;
      answers.set(qIdx, isRight);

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
      fb.style.background = isRight ? 'var(--success-100)' : 'var(--danger-100)';
      fb.style.color = isRight ? 'var(--success-700)' : 'var(--danger-700)';
      fb.innerHTML = `<strong>${isRight ? 'Bonne réponse !' : 'À revoir.'}</strong> ${escapeHtml(q.explanation || '')}`;

      updateSummary();
      return;
    }

    if (e.target.id === 'quiz-reset-btn') {
      answers.clear();
      widget.querySelectorAll('.quiz-option').forEach((btn) => {
        btn.disabled = false;
        btn.classList.remove('is-correct', 'is-wrong');
      });
      widget.querySelectorAll('.quiz-feedback').forEach((fb) => {
        fb.hidden = true;
        fb.innerHTML = '';
      });
      const summary = widget.querySelector('#quiz-summary');
      if (summary) summary.hidden = true;
    }
  });
}
