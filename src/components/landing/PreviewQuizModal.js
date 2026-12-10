import { renderIcon } from '../icons.js';

/**
 * Composant réutilisable PreviewQuizModal
 * Permet à un visiteur de tester un mini-quiz BFEM (Thalès) en 1 clic sur la landing page.
 */
export function renderPreviewQuizModal() {
  return `
    <div id="landing-preview-modal" class="landing-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="landing-preview-title" hidden>
      <div class="landing-modal-card">
        <div class="landing-modal-head">
          <div>
            <span class="landing-modal-kicker">Aperçu interactif · 3ème BFEM</span>
            <h3 id="landing-preview-title" class="landing-modal-title">Quiz rapide : Théorème de Thalès</h3>
          </div>
          <button type="button" id="landing-preview-close" class="landing-modal-close" aria-label="Fermer l’aperçu">
            ${renderIcon('close', { size: 18 })}
          </button>
        </div>

        <p class="landing-modal-question">
          Dans un triangle ABC, M ∈ [AB] et N ∈ [AC] tels que (MN) // (BC). On donne AM = 4 cm, AB = 10 cm et AC = 15 cm. Quelle est la longueur AN ?
        </p>

        <div class="landing-modal-options">
          <button type="button" class="landing-quiz-opt" data-preview-answer="wrong">4,5 cm</button>
          <button type="button" class="landing-quiz-opt" data-preview-answer="correct">6 cm</button>
          <button type="button" class="landing-quiz-opt" data-preview-answer="wrong">7,5 cm</button>
        </div>

        <div id="landing-preview-feedback" class="landing-modal-feedback" hidden></div>

        <div class="landing-modal-footer">
          <a href="#/classe/3eme/mathematiques" class="landing-btn landing-btn--primary landing-btn--full">
            <span class="landing-btn__label">Ouvrir le chapitre complet (3ème Maths)</span>
            <span class="landing-btn__icon landing-btn__icon--right" aria-hidden="true">${renderIcon('arrowRight', { size: 16 })}</span>
          </a>
        </div>
      </div>
    </div>
  `;
}

export function bindPreviewQuizModal(container) {
  const modal = container.querySelector('#landing-preview-modal');
  if (!modal) return;

  const closeBtn = modal.querySelector('#landing-preview-close');
  const feedback = modal.querySelector('#landing-preview-feedback');
  const opts = modal.querySelectorAll('[data-preview-answer]');

  const openModal = () => {
    modal.hidden = false;
  };
  const closeModal = () => {
    modal.hidden = true;
  };

  container.querySelectorAll('[data-open-landing-preview]').forEach((btn) => {
    btn.addEventListener('click', openModal);
  });

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  opts.forEach((opt) => {
    opt.addEventListener('click', () => {
      const isCorrect = opt.dataset.previewAnswer === 'correct';
      opts.forEach((o) => o.classList.remove('is-selected-ok', 'is-selected-ko'));
      opt.classList.add(isCorrect ? 'is-selected-ok' : 'is-selected-ko');
      if (!feedback) return;
      feedback.hidden = false;
      feedback.classList.toggle('is-success', isCorrect);
      feedback.classList.toggle('is-error', !isCorrect);
      feedback.innerHTML = isCorrect
        ? '<strong>Bravo !</strong> AN = (4 × 15) / 10 = 6 cm. Tu gagnes +20 XP sur ton parcours BFEM.'
        : '<strong>Pas tout à fait.</strong> Pose le rapport AM / AB = AN / AC avant de calculer.';
    });
  });
}
