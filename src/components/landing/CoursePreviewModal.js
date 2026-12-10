import { renderLandingBadge, renderLandingButton, renderLandingIcon } from './ui.js';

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
      <div class="ld-modal-card ld-modal-card--premium">
        <div class="ld-modal-hero-head">
          <div class="ld-modal-hero-meta">
            ${renderLandingBadge({ text: '3ème · BFEM · Mathématiques', variant: 'gold' })}
            <h3 id="ld-modal-title" class="ld-modal-hero-title">Théorème de Thalès — Aperçu express</h3>
          </div>
          <button
            type="button"
            id="ld-close-modal-btn"
            class="ld-modal-close ld-modal-close--light"
            aria-label="Fermer l’aperçu"
          >
            ${renderLandingIcon('close', 18)}
          </button>
        </div>

        <div class="ld-modal-body">
          <div class="ld-essential-box">
            <div class="ld-essential-head">
              ${renderLandingIcon('bookOpen', 16)}
              <strong>L’essentiel en 30 secondes</strong>
            </div>
            <p class="ld-essential-text">
              Dans un triangle ABC, si M ∈ [AB], N ∈ [AC] et que les droites <strong>(MN)</strong> et <strong>(BC)</strong> sont parallèles, alors les longueurs des côtés correspondants sont proportionnelles :
            </p>
            <div class="ld-essential-formula">AM / AB = AN / AC = MN / BC</div>
          </div>

          <div class="ld-mini-quiz">
            <div class="ld-mini-quiz-head">
              <strong class="ld-mini-quiz-label">Mini-quiz interactif</strong>
              <span class="ld-badge ld-badge--terracotta-soft" id="ld-quiz-xp-badge">+20 XP</span>
            </div>
            <p class="ld-card-body">
              On donne <strong>AM = 4 cm</strong>, <strong>AB = 10 cm</strong> et <strong>AC = 15 cm</strong> avec (MN) // (BC). Quelle est la longueur <strong>AN</strong> ?
            </p>

            <div class="ld-quiz-options">
              <button type="button" data-ld-answer="wrong" class="ld-quiz-opt">
                <span class="ld-quiz-opt-letter">A</span>
                <span>4,5 cm</span>
              </button>
              <button type="button" data-ld-answer="correct" class="ld-quiz-opt">
                <span class="ld-quiz-opt-letter">B</span>
                <span>6 cm</span>
              </button>
              <button type="button" data-ld-answer="wrong" class="ld-quiz-opt">
                <span class="ld-quiz-opt-letter">C</span>
                <span>7,5 cm</span>
              </button>
            </div>

            <div id="ld-quiz-feedback" class="ld-quiz-feedback" hidden></div>
          </div>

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
    </div>
  `;
}

export function bindCoursePreviewModal(container) {
  const modal = container.querySelector('#ld-preview-modal');
  const closeBtn = container.querySelector('#ld-close-modal-btn');
  const closeSecBtn = container.querySelector('#ld-modal-close-secondary');
  const feedback = container.querySelector('#ld-quiz-feedback');
  const xpBadge = container.querySelector('#ld-quiz-xp-badge');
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
      opts.forEach((b) => b.classList.remove('is-correct', 'is-wrong'));
      opt.classList.add(isCorrect ? 'is-correct' : 'is-wrong');

      feedback.hidden = false;
      feedback.classList.remove('ld-quiz-feedback--success', 'ld-quiz-feedback--error');
      if (isCorrect) {
        feedback.classList.add('ld-quiz-feedback--success');
        feedback.innerHTML =
          '<strong>Bravo !</strong> AN = (4 × 15) / 10 = 6 cm. Tu gagnes <strong>+20 XP</strong> sur ton parcours BFEM.';
        if (xpBadge) {
          xpBadge.className = 'ld-badge ld-badge--success';
          xpBadge.textContent = '+20 XP gagnés';
        }
      } else {
        feedback.classList.add('ld-quiz-feedback--error');
        feedback.innerHTML =
          '<strong>Pas tout à fait.</strong> Pose le rapport AM / AB = AN / AC avant de calculer.';
      }
    });
  });
}
