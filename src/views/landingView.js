import { renderLandingHeader, bindLandingHeader } from '../components/landing/LandingHeader.js';
import { renderHeroSection, bindHeroSection } from '../components/landing/HeroSection.js';
import { renderProblemSection, bindProblemSection } from '../components/landing/ProblemSection.js';
import { renderFeaturesSection } from '../components/landing/FeaturesSection.js';
import { renderHowItWorksSection } from '../components/landing/HowItWorksSection.js';
import { renderTestimonialsSection } from '../components/landing/TestimonialsSection.js';
import { renderPricingSection } from '../components/landing/PricingSection.js';
import { renderFinalCtaSection } from '../components/landing/FinalCtaSection.js';
import { renderLandingFooter } from '../components/landing/LandingFooter.js';
import { renderCoursePreviewModal, bindCoursePreviewModal } from '../components/landing/CoursePreviewModal.js';

const LANDING_STYLESHEETS = [
  './src/styles/landing/tokens.css',
  './src/styles/landing/landing.css',
  './src/styles/landing/animations.css'
];

export function ensureLandingStyles() {
  if (typeof document === 'undefined' || !document.head) return;
  for (const href of LANDING_STYLESHEETS) {
    const cleanPath = href.replace(/^\.\//, '');
    const alreadyLoaded = [...document.querySelectorAll('link[rel="stylesheet"]')].some((lnk) =>
      String(lnk.getAttribute('href') || '').includes(cleanPath)
    );
    if (!alreadyLoaded) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.dataset.darajiLandingCss = '1';
      document.head.appendChild(link);
    }
  }
}

export function renderLandingView(store) {
  ensureLandingStyles();
  return `
    <div class="landing-page" id="daraji-landing-page">
      ${renderLandingHeader(store)}
      <main id="main-content" tabindex="-1">
        ${renderHeroSection(store)}
        ${renderProblemSection()}
        ${renderFeaturesSection()}
        ${renderHowItWorksSection()}
        ${renderTestimonialsSection()}
        ${renderPricingSection(store)}
        ${renderFinalCtaSection(store)}
      </main>
      ${renderLandingFooter()}
      ${renderCoursePreviewModal()}
    </div>
  `;
}

export function bindLandingView(container) {
  ensureLandingStyles();
  bindLandingHeader(container);
  bindHeroSection(container);
  bindProblemSection(container);
  bindCoursePreviewModal(container);
}
