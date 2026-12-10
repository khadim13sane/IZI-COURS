import { escapeHtml } from '../../utils/dom.js';
import { renderLandingIcon } from './ui.js';

export function renderCurriculumShowcaseSection(store) {
  const activeClassId = store.getState().profile?.classId || '3eme';

  const subjectTiles = [
    { label: 'Mathématiques', icon: 'calculator', tone: 'blue', href: `#/classe/${activeClassId}/mathematiques` },
    { label: 'Français', icon: 'feather', tone: 'coral', href: `#/classe/${activeClassId}/francais` },
    { label: 'Physique-Chimie', icon: 'flask', tone: 'violet', href: `#/classe/${activeClassId}/physique-chimie` },
    { label: 'SVT', icon: 'leaf', tone: 'green', href: `#/classe/${activeClassId}/svt` },
    { label: 'Histoire', icon: 'landmark', tone: 'amber', href: `#/classe/${activeClassId}/histoire` },
    { label: 'Géographie', icon: 'globe', tone: 'teal', href: `#/classe/${activeClassId}/geographie` },
    { label: 'Anglais', icon: 'languages', tone: 'indigo', href: `#/classe/${activeClassId}/anglais` },
    { label: 'Philosophie', icon: 'brain', tone: 'rose', href: '#/classe/terminale/philosophie' },
    { label: 'Économie', icon: 'trendingUp', tone: 'gold', href: '#/classe/premiere/economie' },
    { label: 'Méthodo & TD', icon: 'clipboardList', tone: 'navy', href: '#/methodo' }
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
            <!-- Colonne gauche : titre + 10 tuiles matières -->
            <div class="ld-showcase-left">
              <h2 class="ld-showcase-title">
                Couverture complète des <strong>programmes</strong> et des matières
              </h2>
              <p class="ld-showcase-sub">
                Collège (6ème → 3ème) | Lycée (2nde → Terminale S, L, G)
              </p>

              <div class="ld-subject-tiles">
                ${subjectTiles
                  .map(
                    (s) => `
                  <a href="${escapeHtml(s.href)}" class="ld-subject-tile">
                    <span class="ld-subject-tile-icon ld-tone--${escapeHtml(s.tone)}" aria-hidden="true">
                      ${renderLandingIcon(s.icon, 20)}
                    </span>
                    <span class="ld-subject-tile-label">${escapeHtml(s.label)}</span>
                  </a>
                `
                  )
                  .join('')}
              </div>

              <p class="ld-showcase-more">et bien plus…</p>
            </div>

            <!-- Colonne droite : mockup smartphone Daraji -->
            <div class="ld-showcase-right" aria-label="Aperçu mobile Daraji">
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
                    <span class="ld-phone-pass-title">Inclus avec le Pass Daraji</span>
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
