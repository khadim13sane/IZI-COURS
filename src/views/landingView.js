import { renderLandingHeader, bindLandingHeader } from '../components/landing/LandingHeader.js';
import { renderHeroSection, bindHeroSection } from '../components/landing/HeroSection.js';
import { renderStatsPwaSection, bindStatsPwaSection } from '../components/landing/StatsPwaSection.js';
import { renderProblemSection } from '../components/landing/ProblemSection.js';
import { renderCurriculumShowcaseSection } from '../components/landing/CurriculumShowcaseSection.js';
import { renderFeaturesSection } from '../components/landing/FeaturesSection.js';
import { renderHowItWorksSection } from '../components/landing/HowItWorksSection.js';
import { renderTestimonialsSection } from '../components/landing/TestimonialsSection.js';
import { renderPassBannerSection } from '../components/landing/PassBannerSection.js';
import { renderPassBanner, bindPassBanner } from '../components/passBanner.js';
import { renderFinalCtaSection } from '../components/landing/FinalCtaSection.js';
import { renderLandingFooter } from '../components/landing/LandingFooter.js';
import { renderCoursePreviewModal, bindCoursePreviewModal } from '../components/landing/CoursePreviewModal.js';
import { renderDarajiLogoSvg } from '../components/landing/ui.js';
import { hasActivePass } from '../lib/passAccess.js';
import { openPassPaywallModal } from '../components/passPaywallModal.js';

export function renderLandingView(store) {
  return `
    <div class="landing-page" id="daraji-landing-page">
      ${renderLandingHeader(store)}
      <main id="main-content" tabindex="-1">
        ${renderHeroSection(store)}
        ${renderStatsPwaSection()}
        ${renderProblemSection()}
        ${renderCurriculumShowcaseSection(store)}
        ${renderFeaturesSection()}
        ${renderHowItWorksSection()}
        ${renderTestimonialsSection()}
        ${renderPassBannerSection()}
        ${renderPassBanner({ id: 'tarifs', freeHref: `#/classe/${store.getState().profile?.classId || '3eme'}` })}
        ${renderFinalCtaSection(store)}
      </main>
      ${renderLandingFooter()}
      ${renderCoursePreviewModal()}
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
  bindStatsPwaSection(container);
  bindCoursePreviewModal(container);

  container.querySelector('#ld-ai-fab')?.addEventListener('click', () => {
    if (!hasActivePass()) {
      openPassPaywallModal({ feature: 'l’Assistant Daradji' });
      return;
    }
    window.location.hash = '#/assistant';
  });
}
