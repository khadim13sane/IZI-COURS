import { renderLandingHeader, bindLandingHeader } from '../components/landing/LandingHeader.js';
import { renderHeroSection, bindHeroSection } from '../components/landing/HeroSection.js';
import { renderCurriculumShowcaseSection } from '../components/landing/CurriculumShowcaseSection.js';
import { renderBenefitsSection } from '../components/landing/BenefitsSection.js';
import { renderHowToSignupSection } from '../components/landing/HowToSignupSection.js';
import { renderPublicFooter } from '../components/publicFooter.js';
import { renderTestimonialsSection } from '../components/landing/TestimonialsSection.js';
import { renderPassBanner, bindPassBanner } from '../components/passBanner.js';
import { renderDarajiLogoSvg } from '../components/landing/ui.js';
import { hasActivePass } from '../lib/passAccess.js';
import { openPassPaywallModal } from '../components/passPaywallModal.js';

export function renderLandingView(store) {
  return `
    <div class="landing-page" id="daraji-landing-page">
      ${renderLandingHeader(store)}
      <main id="main-content" tabindex="-1">
        ${renderHeroSection(store)}
        ${renderCurriculumShowcaseSection(store)}
        ${renderBenefitsSection()}
        ${renderHowToSignupSection()}
        ${renderTestimonialsSection()}
        ${renderPassBanner({ id: 'tarifs', freeHref: `#/classe/${store.getState().profile?.classId || '3eme'}` })}
      </main>
      ${renderPublicFooter({ ctaHref: `#/classe/${store.getState().profile?.classId || '3eme'}` })}
      <button
        type="button"
        id="ld-ai-fab"
        class="ld-ai-fab"
        aria-label="Ouvrir l’Assistant Daradji · IA"
        title="Assistant Daradji · IA"
      >
        <span class="ld-ai-fab-tooltip" aria-hidden="true">Assistant Daradji · IA</span>
        ${renderDarajiLogoSvg(44)}
        <span class="ld-ai-fab-dot" aria-hidden="true">IA</span>
      </button>
    </div>
  `;
}

export function bindLandingView(container) {
  bindLandingHeader(container);
  bindPassBanner(container);
  bindHeroSection(container);
  bindMarqueePause(container);

  container.querySelector('#ld-ai-fab')?.addEventListener('click', () => {
    if (!hasActivePass()) {
      openPassPaywallModal({ feature: 'l’Assistant Daradji' });
      return;
    }
    window.location.hash = '#/assistant';
  });
}

/** Défilement des avis : pause au toucher (le temps de lire), reprise ensuite. */
function bindMarqueePause(container) {
  const marquee = container.querySelector('.ld-marquee');
  if (!marquee) return;
  let timer = null;
  const pause = () => {
    clearTimeout(timer);
    marquee.classList.add('is-paused');
  };
  const resume = () => {
    clearTimeout(timer);
    timer = setTimeout(() => marquee.classList.remove('is-paused'), 4000);
  };
  marquee.addEventListener('touchstart', pause, { passive: true });
  marquee.addEventListener('touchend', resume, { passive: true });
  marquee.addEventListener('touchcancel', resume, { passive: true });
}
