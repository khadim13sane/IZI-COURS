import { renderLandingButton } from './ui.js';

/** Conservé pour compatibilité avec app.js (plus aucun minuteur dans la Hero éditoriale). */
export function clearLandingHeroTimer() {}

export function renderHeroSection(store) {
  const activeClassId = store.getState().profile?.classId || '3eme';

  return `
    <section class="ld-hero ld-hero--editorial">
      <div class="ld-hero-editorial">
        <div class="ld-hero-rule">
          <span class="ld-hero-rule-left"><span aria-hidden="true">•</span> Programme officiel · Sénégal</span>
          <span class="ld-hero-rule-right">Collège (BFEM) · Lycée (BAC S1 · S2 · L1 · L2 · G)</span>
        </div>

        <h1 class="ld-hero-headline">
          Comprendre ses cours,<br />
          <em class="ld-hero-headline-em">réussir</em> son examen.
        </h1>

        <p class="ld-hero-lead">
          Leçons en mode papier, exercices corrigés pas à pas et annales BFEM &amp; BAC — toutes les matières de la 6ème à la Terminale, même hors ligne.
        </p>

        <div class="ld-hero-cta-wrap">
          ${renderLandingButton({
            label: 'Commencer gratuitement',
            href: `#/classe/${activeClassId}`,
            variant: 'cta-hero',
            iconRight: 'arrowRight',
            attrs: 'id="ld-hero-cta-primary"'
          })}
        </div>

        <p class="ld-hero-note">Sans engagement · Fonctionne sur téléphone et ordinateur · Wave &amp; Orange Money</p>
      </div>
    </section>
  `;
}

export function bindHeroSection() {}
