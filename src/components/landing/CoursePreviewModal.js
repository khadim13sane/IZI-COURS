import { renderLandingBadge, renderLandingButton, renderLandingIcon } from './ui.js';
import { formatMathInline } from '../../utils/mathFormat.js';

const PREVIEW_FORMULAS = [
  '$(\\sqrt{a})^2 = a \\quad (a \\ge 0)$',
  '$\\sqrt{a^2} = |a|$',
  '$\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b}$',
  '$\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}} \\quad (b > 0)$'
];

export function renderCoursePreviewModal() {
  return `
    <div
      id="ld-preview-modal"
      class="ld-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ld-modal-title"
      hidden
    >
      <div class="ld-modal-card">
        <div class="ld-modal-header-band">
          <div>
            ${renderLandingBadge({ text: '3ème · BFEM · Mathématiques · Racine carrée', variant: 'terracotta' })}
            <h3 id="ld-modal-title" class="ld-card-title">Définition et propriétés opératoires</h3>
          </div>
          <button
            type="button"
            id="ld-close-modal-btn"
            class="ld-modal-close"
            aria-label="Fermer l’aperçu"
          >
            ${renderLandingIcon('close', 18)}
          </button>
        </div>

        <div class="ld-modal-essential-box">
          <span class="ld-modal-essential-label">Rappel essentiel</span>
          <p class="ld-modal-essential-text">
            ${formatMathInline('Pour tout nombre réel $a \\ge 0$, $\\sqrt{a}$ est l’unique nombre positif dont le carré vaut $a$. Attention : en général $\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}$ !')}
          </p>
        </div>

        <div class="ld-formula-sheet" aria-label="Propriétés opératoires de la racine carrée">
          ${PREVIEW_FORMULAS.map((f) => `<div class="ld-formula-line">${formatMathInline(f)}</div>`).join('')}
        </div>

        <p class="ld-card-body">
          <strong>Mini-quiz (+20 XP) :</strong> ${formatMathInline('Que vaut $\\sqrt{16 + 9}$ ?')}
        </p>

        <div class="ld-quiz-options">
          <button type="button" data-ld-answer="correct" class="ld-quiz-opt">5</button>
          <button type="button" data-ld-answer="wrong" class="ld-quiz-opt">7</button>
          <button type="button" data-ld-answer="wrong" class="ld-quiz-opt">25</button>
        </div>

        <div id="ld-quiz-feedback" class="ld-quiz-feedback" hidden></div>

        <div class="ld-modal-footer">
          ${renderLandingButton({
            label: 'Ouvrir la leçon complète',
            href: '#/lecon/3eme-maths-01-racine-carree',
            variant: 'cta-hero',
            iconRight: 'arrowRight'
          })}
          <button type="button" id="ld-modal-close-secondary" class="ld-text-link">Fermer</button>
        </div>
      </div>
    </div>
  `;
}

export function bindCoursePreviewModal(container) {
  const modal = container.querySelector('#ld-preview-modal');
  const closeBtn = container.querySelector('#ld-close-modal-btn');
  const closeSecBtn = container.querySelector('#ld-modal-close-secondary');
  const feedback = container.querySelector('#ld-quiz-feedback');
  const openBtns = container.querySelectorAll('[data-open-preview]');
  const opts = container.querySelectorAll('[data-ld-answer]');

  const openModal = () => {
    if (!modal) return;
    modal.hidden = false;
    closeBtn?.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
  };

  openBtns.forEach((btn) => btn.addEventListener('click', openModal));
  closeBtn?.addEventListener('click', closeModal);
  closeSecBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  opts.forEach((opt) => {
    opt.addEventListener('click', () => {
      if (!feedback) return;
      const isCorrect = opt.dataset.ldAnswer === 'correct';
      feedback.hidden = false;
      feedback.classList.remove('ld-quiz-feedback--success', 'ld-quiz-feedback--error');
      if (isCorrect) {
        feedback.classList.add('ld-quiz-feedback--success');
        feedback.innerHTML =
          '<strong>Bravo ! +20 XP</strong> — On calcule d’abord la somme sous le radical : √(16 + 9) = √25 = <strong>5</strong> (et non √16 + √9 = 7).';
      } else {
        feedback.classList.add('ld-quiz-feedback--error');
        feedback.innerHTML =
          '<strong>Pas tout à fait.</strong> Attention au piège classique : √(a + b) ≠ √a + √b ! Calcule d’abord 16 + 9 = 25, puis prends la racine carrée.';
      }
    });
  });
}
