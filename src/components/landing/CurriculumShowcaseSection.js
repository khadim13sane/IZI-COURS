import { escapeHtml } from '../../utils/dom.js';
import { renderLandingIcon } from './ui.js';

export function renderCurriculumShowcaseSection() {
  const subjectTiles = [
    { label: 'Mathématiques', icon: 'calculator', tone: 'blue' },
    { label: 'Français', icon: 'feather', tone: 'coral' },
    { label: 'Physique-Chimie', icon: 'flask', tone: 'violet' },
    { label: 'SVT', icon: 'leaf', tone: 'green' },
    { label: 'Histoire', icon: 'landmark', tone: 'amber' },
    { label: 'Géographie', icon: 'globe', tone: 'teal' },
    { label: 'Anglais', icon: 'languages', tone: 'indigo' },
    { label: 'Philosophie', icon: 'brain', tone: 'rose' },
    { label: 'Économie', icon: 'trendingUp', tone: 'gold' },
    { label: 'Méthodo & TD', icon: 'clipboardList', tone: 'navy' }
  ];

  const passPills = [
    'FICHES MÉMO',
    'FLASHCARDS',
    'TD CORRIGÉS',
    'ANNALES BFEM/BAC',
    'ASSISTANT IA'
  ];

  return `
    <section id="programmes" class="ld-section">
      <div class="ld-container">
        <div class="ld-showcase-card ld-reveal">
          <div class="ld-showcase-grid">
            <!-- Colonne gauche : titre + 10 tuiles matières (visuel non cliquable) -->
            <div class="ld-showcase-left">
              <h2 class="ld-showcase-title">
                Couverture complète des <strong>programmes</strong> et des matières
              </h2>
              <p class="ld-showcase-sub">
                Collège (6ème → 3ème) | Lycée (2nde → Terminale S, L, STEG)
              </p>

              <div class="ld-subject-tiles" aria-label="Aperçu des matières disponibles">
                ${subjectTiles
                  .map(
                    (s) => `
                  <div class="ld-subject-tile">
                    <span class="ld-subject-tile-icon ld-tone--${escapeHtml(s.tone)}" aria-hidden="true">
                      ${renderLandingIcon(s.icon, 20)}
                    </span>
                    <span class="ld-subject-tile-label">${escapeHtml(s.label)}</span>
                  </div>
                `
                  )
                  .join('')}
              </div>

              <p class="ld-showcase-more">et bien plus…</p>
            </div>

            <!-- Colonne droite : mockup smartphone DaradjiSN -->
            <div class="ld-showcase-right" aria-label="Aperçu mobile DaradjiSN">
              <div class="ld-phone-frame">
                <div class="ld-phone-notch" aria-hidden="true"></div>
                <div class="ld-phone-screen">
                  <div class="ld-phone-top">
                    <div class="ld-phone-search">
                      ${renderLandingIcon('search', 14)}
                      <span>Rechercher un cours…</span>
                    </div>
                    <span class="ld-phone-streak">
                      ${renderLandingIcon('flame', 14)}
                      <span>7j</span>
                    </span>
                  </div>

                  <div class="ld-phone-selector">
                    <span>Tes matières de 3ème</span>
                    ${renderLandingIcon('chevronDown', 15)}
                  </div>

                  <div class="ld-phone-mini-grid">
                    ${subjectTiles
                      .slice(0, 6)
                      .map(
                        (s) => `
                      <div class="ld-phone-mini-tile">
                        <span class="ld-phone-mini-icon ld-tone--${escapeHtml(s.tone)}" aria-hidden="true">
                          ${renderLandingIcon(s.icon, 15)}
                        </span>
                        <span>${escapeHtml(s.label)}</span>
                      </div>
                    `
                      )
                      .join('')}
                  </div>

                  <div class="ld-phone-pass-box">
                    <span class="ld-phone-pass-title">Inclus avec le Pass DaradjiSN</span>
                    <div class="ld-phone-pass-pills">
                      ${passPills.map((p) => `<span class="ld-phone-pass-pill">${escapeHtml(p)}</span>`).join('')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
