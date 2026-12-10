import { renderIcon } from '../icons.js';
import { escapeHtml } from '../../utils/dom.js';
import { renderLandingButton } from './LandingButton.js';

/**
 * Composants de cartes réutilisables pour la Landing Page Daraji.
 * Zéro style inline — tous les styles vivent dans styles/landing.css.
 */

export function renderProblemCard({ icon, title, description }) {
  return `
    <article class="landing-card landing-card--problem landing-reveal">
      <span class="landing-icon-badge landing-icon-badge--soft-coral" aria-hidden="true">
        ${renderIcon(icon, { size: 22 })}
      </span>
      <h3 class="landing-card__title">${escapeHtml(title)}</h3>
      <p class="landing-card__desc">${escapeHtml(description)}</p>
    </article>
  `;
}

export function renderFeatureCard({ icon, iconTone = 'navy', badge, badgeTone = 'neutral', title, description }) {
  return `
    <article class="landing-card landing-card--feature landing-reveal">
      <div class="landing-card__top">
        <span class="landing-icon-badge landing-icon-badge--${escapeHtml(iconTone)}" aria-hidden="true">
          ${renderIcon(icon, { size: 22 })}
        </span>
        <span class="landing-pill landing-pill--${escapeHtml(badgeTone)}">${escapeHtml(badge)}</span>
      </div>
      <h3 class="landing-card__title">${escapeHtml(title)}</h3>
      <p class="landing-card__desc">${escapeHtml(description)}</p>
    </article>
  `;
}

export function renderStepCard({ stepLabel, badgeTone = 'coral', title, description }) {
  return `
    <article class="landing-card landing-card--step landing-reveal">
      <span class="landing-pill landing-pill--${escapeHtml(badgeTone)}">${escapeHtml(stepLabel)}</span>
      <h3 class="landing-card__title landing-card__title--on-dark">${escapeHtml(title)}</h3>
      <p class="landing-card__desc landing-card__desc--on-dark">${escapeHtml(description)}</p>
    </article>
  `;
}

export function renderTestimonialCard({ quote, initials, avatarTone = 'coral', name, role }) {
  return `
    <article class="landing-card landing-card--testimonial landing-reveal">
      <p class="landing-testimonial__quote">${escapeHtml(quote)}</p>
      <footer class="landing-testimonial__author">
        <span class="landing-avatar landing-avatar--${escapeHtml(avatarTone)}" aria-hidden="true">${escapeHtml(initials)}</span>
        <div>
          <p class="landing-testimonial__name">${escapeHtml(name)}</p>
          <p class="landing-testimonial__role">${escapeHtml(role)}</p>
        </div>
      </footer>
    </article>
  `;
}

export function renderPricingCard({
  title,
  subtitle,
  price,
  period = '',
  badge = '',
  badgeTone = 'coral',
  featured = false,
  features = [],
  ctaLabel,
  ctaHref = '',
  ctaVariant = 'outline',
  ctaDataAttrs = {}
}) {
  return `
    <article class="landing-card landing-card--pricing ${featured ? 'landing-card--pricing-featured' : ''} landing-reveal">
      <div class="landing-pricing__body">
        <div class="landing-pricing__head">
          <h3 class="landing-card__title">${escapeHtml(title)}</h3>
          ${badge ? `<span class="landing-pill landing-pill--${escapeHtml(badgeTone)}">${escapeHtml(badge)}</span>` : ''}
        </div>
        <p class="landing-pricing__sub">${escapeHtml(subtitle)}</p>
        <div class="landing-pricing__price-row">
          <span class="landing-pricing__price">${escapeHtml(price)}</span>
          ${period ? `<span class="landing-pricing__period">${escapeHtml(period)}</span>` : ''}
        </div>
        <ul class="landing-pricing__list">
          ${features
            .map(
              (feat) => `
            <li class="landing-pricing__item">
              <span class="landing-pricing__check ${featured ? 'is-accent' : ''}" aria-hidden="true">
                ${renderIcon('check', { size: 15 })}
              </span>
              <span>${escapeHtml(feat)}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>
      <footer class="landing-pricing__footer">
        ${renderLandingButton({
          label: ctaLabel,
          href: ctaHref,
          variant: ctaVariant,
          fullWidth: true,
          dataAttrs: ctaDataAttrs
        })}
      </footer>
    </article>
  `;
}
