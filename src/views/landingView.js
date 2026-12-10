import { renderLandingHeader, bindLandingHeader } from '../components/landing/LandingHeader.js';
import { renderHeroSection, bindHeroSection } from '../components/landing/HeroSection.js';
import { renderStatsPwaSection, bindStatsPwaSection } from '../components/landing/StatsPwaSection.js';
import { renderProblemSection } from '../components/landing/ProblemSection.js';
import { renderCurriculumShowcaseSection } from '../components/landing/CurriculumShowcaseSection.js';
import { renderFeaturesSection } from '../components/landing/FeaturesSection.js';
import { renderHowItWorksSection } from '../components/landing/HowItWorksSection.js';
import { renderTestimonialsSection } from '../components/landing/TestimonialsSection.js';
import { renderPassBannerSection } from '../components/landing/PassBannerSection.js';
import { renderPricingSection } from '../components/landing/PricingSection.js';
import { renderFinalCtaSection } from '../components/landing/FinalCtaSection.js';
import { renderLandingFooter } from '../components/landing/LandingFooter.js';
import { renderCoursePreviewModal, bindCoursePreviewModal } from '../components/landing/CoursePreviewModal.js';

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
        ${renderPricingSection(store)}
        ${renderFinalCtaSection(store)}
      </main>
      ${renderLandingFooter()}
      ${renderCoursePreviewModal()}
    </div>
  `;
}

export function bindLandingView(container) {
  bindLandingHeader(container);
  bindHeroSection(container);
  bindStatsPwaSection(container);
  bindCoursePreviewModal(container);
}
