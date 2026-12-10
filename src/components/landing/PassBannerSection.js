import { renderLandingIcon } from './ui.js';

const INCLUDED_PILLS = [
  'COURS COMPLETS',
  'TD VERROUILLÉS',
  'QUIZ',
  'FICHES MÉMO',
  'ANNALES CORRIGÉES',
  'ASSISTANT IA',
  'HORS-LIGNE'
];

const EXAM_BADGES = ['BFEM', 'BAC', 'EXAMENS SN'];

export function renderPassBannerSection() {
  return `
    <section class="ld-pass-banner-section" aria-label="Présentation Pass Daraji+">
      <div class="ld-container">
        <div class="ld-pass-folder ld-reveal">
          <div class="ld-pass-tab">
            <span class="ld-pass-tab-brand">Daraji</span><span class="ld-pass-tab-plus">+</span>
          </div>

          <div class="ld-pass-body">
            <div class="ld-pass-pattern" aria-hidden="true">
              <span>+</span><span>+</span><span>+</span><span>+</span>
              <span>+</span><span>+</span><span>+</span><span>+</span>
              <span>+</span><span>+</span><span>+</span><span>+</span>
            </div>

            <div class="ld-pass-content">
              <p class="ld-pass-overline">L’abonnement tout-en-un</p>
              <h2 class="ld-pass-title">Accès illimité aux contenus</h2>

              <div class="ld-pass-pills-row">
                ${INCLUDED_PILLS.map((p) => `<span class="ld-pass-outline-pill">${p}</span>`).join('')}
              </div>

              <div class="ld-pass-exams-row">
                ${EXAM_BADGES.map((b) => `<span class="ld-pass-coral-pill">${b}</span>`).join('')}
              </div>

              <div class="ld-pass-cta-wrap">
                <a href="#tarifs" class="ld-pass-subscribe-btn" data-ld-scroll="tarifs">
                  <span>S’ABONNER</span>
                  <span class="ld-pass-subscribe-arrow" aria-hidden="true">
                    ${renderLandingIcon('arrowUpRight', 16)}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
