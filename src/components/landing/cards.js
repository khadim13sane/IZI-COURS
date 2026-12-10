import { escapeHtml } from '../../utils/dom.js';
import { renderLandingBadge, renderLandingButton, renderLandingIcon } from './ui.js';

/**
 * Composant réutilisable FeatureCard (utilisé dans ProblemSection et FeaturesSection)
 */
export function renderFeatureCard({
  icon,
  iconTone = 'terracotta-soft',
  title,
  description,
  badge = '',
  badgeVariant = 'neutral',
  variant = 'default'
}) {
  const cardCls = `ld-card ld-reveal${variant === 'elevated' ? ' ld-card--elevated' : ''}`;
  return `
    <article class="${cardCls}">
      <div class="ld-card-head">
        <span class="ld-icon-box ld-icon-box--${escapeHtml(iconTone)}" aria-hidden="true">
          ${renderLandingIcon(icon, 24)}
        </span>
        ${badge ? renderLandingBadge({ text: badge, variant: badgeVariant }) : ''}
      </div>
      <h3 class="ld-card-title">${escapeHtml(title)}</h3>
      <p class="ld-card-body">${escapeHtml(description)}</p>
    </article>
  `;
}

/**
 * Composant réutilisable StepCard (HowItWorksSection)
 */
export function renderStepCard({ stepLabel, badgeVariant = 'terracotta', title, description }) {
  return `
    <article class="ld-card ld-card--step ld-reveal">
      <div>${renderLandingBadge({ text: stepLabel, variant: badgeVariant })}</div>
      <h3 class="ld-card-title ld-card-title--inverse">${escapeHtml(title)}</h3>
      <p class="ld-card-body ld-card-body--inverse">${escapeHtml(description)}</p>
    </article>
  `;
}

/**
 * Composant réutilisable TestimonialCard (TestimonialsSection)
 */
export function renderTestimonialCard({ quote, initials, avatarTone = 'terracotta', name, role }) {
  return `
    <article class="ld-card ld-testimonial-card ld-reveal">
      <p class="ld-testimonial-quote">« ${escapeHtml(quote)} »</p>
      <footer class="ld-testimonial-author">
        <span class="ld-avatar ld-avatar--${escapeHtml(avatarTone)}" aria-hidden="true">${escapeHtml(initials)}</span>
        <div>
          <p class="ld-author-name">${escapeHtml(name)}</p>
          <p class="ld-author-role">${escapeHtml(role)}</p>
        </div>
      </footer>
    </article>
  `;
}

/**
 * Composant réutilisable PricingCard (PricingSection)
 */
export function renderPricingCard({
  title,
  subtitle,
  price,
  period = '',
  badge = '',
  badgeVariant = 'terracotta',
  highlighted = false,
  features = [],
  checkTone = 'success',
  ctaLabel,
  ctaHref = '',
  ctaVariant = 'secondary',
  ctaAttrs = ''
}) {
  const cardCls = `ld-card ld-card--pricing ld-reveal${highlighted ? ' ld-card--pricing-featured' : ''}`;
  return `
    <article class="${cardCls}">
      <div class="ld-card-top">
        <div class="ld-card-head">
          <h3 class="ld-card-title">${escapeHtml(title)}</h3>
          ${badge ? renderLandingBadge({ text: badge, variant: badgeVariant }) : ''}
        </div>
        <p class="ld-card-body">${escapeHtml(subtitle)}</p>
        <div class="ld-price-row">
          <span class="ld-price-amount">${escapeHtml(price)}</span>
          ${period ? `<span class="ld-price-period">${escapeHtml(period)}</span>` : ''}
        </div>
        <ul class="ld-price-features">
          ${features
            .map(
              (f) => `
            <li class="ld-price-feature-item">
              ${renderLandingIcon('check', 16, `ld-price-check--${checkTone}`)}
              <span>${escapeHtml(f)}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>
      <footer>
        ${renderLandingButton({
          label: ctaLabel,
          href: ctaHref,
          variant: ctaVariant,
          fullWidth: true,
          attrs: ctaAttrs
        })}
      </footer>
    </article>
  `;
}
