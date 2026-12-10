import { renderLandingButton } from './ui.js';

export function renderFinalCtaSection(store) {
  const activeClassId = store.getState().profile?.classId || '3eme';
  return `
    <section id="cta-final" class="ld-final-cta-wrap">
      <div class="ld-container">
        <div class="ld-final-cta ld-reveal">
          <h2 class="ld-section-title ld-section-title--inverse">
            Prêt à faire passer ta moyenne au niveau supérieur ?
          </h2>
          <p class="ld-final-cta-sub">
            Gratuit pour commencer · Ultra-léger (&lt; 5 Mo) · Conçu pour le Sénégal
          </p>
          <div>
            ${renderLandingButton({
              label: 'Commencer gratuitement',
              href: `#/classe/${activeClassId}`,
              variant: 'cta-hero',
              iconRight: 'arrowRight'
            })}
          </div>
        </div>
      </div>
    </section>
  `;
}
