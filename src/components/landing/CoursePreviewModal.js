import { renderLandingButton, renderLandingIcon } from './ui.js';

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
        <div class="ld-modal-head">
          <div>
            <span class="ld-td-subject">Aperçu interactif · 3ème BFEM</span>
            <h3 id="ld-modal-title" class="ld-card-title">Quiz rapide : Théorème de Thalès</h3>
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

        <p class="ld-card-body">
          Dans un triangle ABC, M ∈ [AB] et N ∈ [AC] tels que (MN) // (BC). On donne AM = 4 cm, AB = 10 cm et AC = 15 cm. Quelle est la longueur AN ?
        </p>

        <div class="ld-quiz-options">
          <button type="button" data-ld-answer="wrong" class="ld-quiz-opt">4,5 cm</button>
          <button type="button" data-ld-answer="correct" class="ld-quiz-opt">6 cm</button>
          <button type="button" data-ld-answer="wrong" class="ld-quiz-opt">7,5 cm</button>
        </div>

        <div id="ld-quiz-feedback" class="ld-quiz-feedback" hidden></div>

        <div class="ld-modal-footer">
          ${renderLandingButton({
            label: 'Ouvrir le vrai cours 3ème Maths',
            href: '#/lecon/3eme-maths-01-racine-carree',
            variant: 'primary',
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
          '<strong>Bravo !</strong> AN = (4 × 15) / 10 = 6 cm. Tu gagnes +20 XP sur ton parcours BFEM.';
      } else {
        feedback.classList.add('ld-quiz-feedback--error');
        feedback.innerHTML =
          '<strong>Pas tout à fait.</strong> Pose le rapport AM / AB = AN / AC avant de calculer.';
      }
    });
  });
}
