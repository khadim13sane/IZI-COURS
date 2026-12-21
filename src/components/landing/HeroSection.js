import { renderLandingButton } from './ui.js';

const CLASS_PILLS = [
  { id: '6eme', label: '6e' },
  { id: '5eme', label: '5e' },
  { id: '4eme', label: '4e' },
  { id: '3eme', label: '3e (BFEM)' },
  { id: 'seconde', label: '2nde' },
  { id: 'premiere', label: '1ère' },
  { id: 'terminale', label: 'Tle (BAC)' }
];

/** Conservé pour compatibilité avec app.js (plus aucun minuteur dans la Hero). */
export function clearLandingHeroTimer() {}

export function renderHeroSection(store) {
  const activeClassId = store.getState().profile?.classId || '3eme';

  return `
    <section class="ld-hero ld-hero--centered">
      <div class="ld-hero-centered">
        <p class="ld-hero-sign"><span class="ld-hero-sign-dot" aria-hidden="true"></span>Sénégal · 6ème à Terminale</p>

        <h1 class="ld-hero-headline">
          <span class="ld-hero-headline-line">Tout ton programme.</span>
          <span class="ld-hero-headline-line"><span class="ld-hero-headline-mark">Dans ta poche.</span></span>
        </h1>

        <p class="ld-hero-lead">
          Leçons en mode papier, exercices corrigés et annales du BFEM &amp; BAC. Accessibles partout, même sans connexion.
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

        <ul class="ld-hero-classes" aria-label="Accès direct par classe">
          ${CLASS_PILLS.map(
            (c) => `<li><a class="ld-hero-class-pill" href="#/classe/${c.id}">${c.label}</a></li>`
          ).join('')}
        </ul>
      </div>
    </section>
  `;
}

export function bindHeroSection() {}
