import { renderDarajiLogoSvg, renderLandingIcon } from './ui.js';

const INCLUDED_PILLS = [
  'COURS COMPLETS',
  'TD CORRIGÉS',
  'QUIZ',
  'FICHES MÉMO',
  'ANNALES BFEM & BAC',
  'ASSISTANT IA',
  'HORS-LIGNE'
];

const EXAM_BADGES = ['BFEM', 'BAC', 'EXAMENS'];

export function renderPassBannerSection({ ctaHref = '#tarifs', scrollTarget = 'tarifs' } = {}) {
  const scrollAttr = scrollTarget ? ` data-ld-scroll="${scrollTarget}"` : '';
  return `
    <section class="ld-pass-banner-section" aria-label="Présentation Pass Daraji+">
      <div class="ld-container">
        <div class="ld-pass-folder ld-pass-folder--centered ld-reveal">
          <div class="ld-pass-tab ld-pass-tab--hero">
            ${renderDarajiLogoSvg(52)}
            <span class="ld-pass-tab-text">
              <span class="ld-pass-tab-brand">Daraji</span><span class="ld-pass-tab-plus">+</span>
            </span>
          </div>

          <div class="ld-pass-body ld-pass-body--centered">
            <div class="ld-pass-pattern" aria-hidden="true">
              <span>+</span><span>+</span><span>+</span><span>+</span>
              <span>+</span><span>+</span><span>+</span><span>+</span>
              <span>+</span><span>+</span><span>+</span><span>+</span>
            </div>

            <div class="ld-pass-content ld-pass-content--centered">
              <p class="ld-pass-overline">L’abonnement tout-en-un</p>
              <h2 class="ld-pass-title">Accès illimité aux contenus</h2>

              <div class="ld-pass-pills-row ld-pass-pills-row--centered">
                ${INCLUDED_PILLS.map((p) => `<span class="ld-pass-outline-pill">${p}</span>`).join('')}
              </div>

              <div class="ld-pass-exams-row ld-pass-exams-row--centered">
                ${EXAM_BADGES.map((b) => `<span class="ld-pass-coral-pill">${b}</span>`).join('')}
              </div>

              <div class="ld-pass-cta-wrap">
                <a href="${ctaHref}" class="ld-pass-subscribe-btn"${scrollAttr}>
                  <span>S’ABONNER</span>
                  <span class="ld-pass-subscribe-arrow" aria-hidden="true">
                    ${renderLandingIcon('arrowUpRight', 18)}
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
