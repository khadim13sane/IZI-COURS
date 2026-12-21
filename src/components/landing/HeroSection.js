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

const HERO_PHRASES = ['Dans ta poche.', 'Même hors ligne.', 'À ton rythme.', 'Pour ton examen.'];
const HERO_PAUSE_MS = 2600;
const HERO_FADE_MS = 340;

let heroRotateTimer = null;

export function clearLandingHeroTimer() {
  if (heroRotateTimer) {
    clearTimeout(heroRotateTimer);
    heroRotateTimer = null;
  }
}

export function renderHeroSection(store) {
  const activeClassId = store.getState().profile?.classId || '3eme';

  return `
    <section class="ld-hero ld-hero--centered">
      <div class="ld-hero-centered">
        <p class="ld-hero-sign"><span class="ld-hero-sign-dot" aria-hidden="true"></span>Sénégal · 6ème à Terminale</p>

        <h1 class="ld-hero-headline">
          <span class="ld-hero-headline-line">Tout ton programme.</span>
          <span class="ld-hero-headline-line"><span class="ld-hero-headline-mark"><span class="ld-hero-rotator" id="ld-hero-rotator">${HERO_PHRASES[0]}</span></span></span>
        </h1>

        <p class="ld-hero-lead">
          Retrouve tes leçons de la 6ème à la Terminale, des exercices corrigés étape par étape et des quiz d’entraînement dans un espace clair, adapté au mobile et enrichi progressivement.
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

export function bindHeroSection(container) {
  clearLandingHeroTimer();

  const el = container?.querySelector('#ld-hero-rotator');
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (!el || reducedMotion) return;

  let idx = 0;
  const next = () => {
    if (!document.body.contains(el)) return;
    el.classList.add('is-leaving');
    heroRotateTimer = setTimeout(() => {
      idx = (idx + 1) % HERO_PHRASES.length;
      el.textContent = HERO_PHRASES[idx];
      el.classList.remove('is-leaving');
      el.classList.add('is-entering');
      void el.offsetWidth; // reflow : démarre la transition d'entrée
      el.classList.remove('is-entering');
      heroRotateTimer = setTimeout(next, HERO_PAUSE_MS);
    }, HERO_FADE_MS);
  };
  heroRotateTimer = setTimeout(next, HERO_PAUSE_MS);
}
