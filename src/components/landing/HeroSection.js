import { renderLandingBadge, renderLandingButton, renderLandingIcon } from './ui.js';
import { renderPwaInstallCard, bindPwaInstallCard } from '../pwaInstall.js';

export function renderHeroSection(store) {
  const state = store.getState();
  const classCount = (state.classes || []).length || 7;
  const subjectCount = (state.subjects || []).length || 9;
  const offlineCount = Math.max(2, (state.offlineLessonIds || []).length);
  const offlineKb = offlineCount * 5 + 1;

  return `
    <section class="ld-hero">
      <div class="ld-container">
        <div class="ld-hero-grid">
          <div class="ld-hero-copy">
            ${renderLandingBadge({
              text: 'Collège & Lycée · Sénégal · Programme officiel',
              variant: 'status',
              dot: true
            })}

            <h1 class="ld-hero-title">
              <span class="ld-hero-title-light">Réussis ton</span>
              <span class="ld-hero-title-accent">BFEM et ton BAC</span>
              <span class="ld-hero-title-bold">sans te perdre dans tes révisions</span>
            </h1>

            <p class="ld-hero-sub">
              Retrouve tes leçons de la 6ème à la Terminale, des exercices corrigés étape par étape et des quiz d’entraînement dans un espace clair, adapté au mobile et enrichi progressivement.
            </p>

            <div class="ld-hero-ctas">
              ${renderLandingButton({
                label: 'Choisir une classe',
                href: '#/app?ancre=choisis-ta-classe',
                variant: 'cta-hero',
                iconRight: 'arrowRight',
                attrs: 'id="ld-hero-cta-primary"'
              })}
              ${renderLandingButton({
                label: 'Découvrir le parcours',
                href: '#methode',
                variant: 'secondary',
                attrs: 'data-ld-scroll="methode"'
              })}
            </div>
          </div>

          <div class="ld-hero-visual-wrap">
            <div class="ld-float-badge ld-float-badge--top">
              ${renderLandingIcon('wifiOff', 15)}
              <span>PWA · 4,2 Mo · Hors-ligne</span>
            </div>

            <div class="ld-hero-photo-frame">
              <img
                src="./assets/images/hero-students.jpg"
                alt="Deux élèves sénégalais révisant leurs cours ensemble sur Daraji"
                class="ld-hero-photo"
                loading="eager"
              />
              <div class="ld-hero-floating-card">
                <div class="ld-hero-floating-meta">
                  <span class="ld-td-subject">Aperçu · 3ème Maths</span>
                  <strong class="ld-hero-floating-title">Racine carrée (14 exercices corrigés)</strong>
                </div>
                ${renderLandingButton({
                  label: 'Ouvrir la leçon',
                  href: '#/lecon/3eme-maths-01-racine-carree',
                  variant: 'primary',
                  className: 'ld-btn--coral-sm'
                })}
              </div>
            </div>

            <div class="ld-float-badge ld-float-badge--bottom">
              ${renderLandingIcon('award', 20)}
              <div class="ld-float-badge-text">
                <span class="ld-float-badge-title">Annales 2020–2025</span>
                <span class="ld-float-badge-sub">BFEM &amp; BAC corrigés</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 3 cartes statistiques sous le Hero -->
        <div class="ld-stats-grid ld-reveal">
          <article class="ld-stat-card">
            <span class="ld-stat-value">${classCount} classes</span>
            <span class="ld-stat-label">De la 6ème à la Terminale</span>
          </article>
          <article class="ld-stat-card">
            <span class="ld-stat-value">${subjectCount} matières</span>
            <span class="ld-stat-label">Cours intégrés progressivement</span>
          </article>
          <article class="ld-stat-card">
            <span class="ld-stat-value">Lecture hors ligne</span>
            <span class="ld-stat-label">${offlineCount} ressources · ~${offlineKb} Ko</span>
          </article>
        </div>

        <!-- Bannière d'installation PWA -->
        <div class="ld-pwa-wrap ld-reveal">
          ${renderPwaInstallCard({ compact: false })}
        </div>
      </div>
    </section>
  `;
}

export function bindHeroSection(container) {
  bindPwaInstallCard(container);
}
