import { renderLandingButton, renderLandingIcon } from './ui.js';
import { showToast } from '../toast.js';

export function renderStatsPwaSection() {
  return `
    <section class="ld-stats-section" aria-label="Chiffres clés et installation hors ligne">
      <div class="ld-container">
        <div class="ld-stats-grid">
          <article class="ld-stat-card ld-reveal">
            <h2 class="ld-stat-title">7 classes</h2>
            <p class="ld-stat-desc">De la 6ème à la Terminale</p>
          </article>
          <article class="ld-stat-card ld-reveal">
            <h2 class="ld-stat-title">9 matières</h2>
            <p class="ld-stat-desc">Cours intégrés progressivement</p>
          </article>
          <article class="ld-stat-card ld-reveal">
            <h2 class="ld-stat-title">Lecture hors ligne</h2>
            <p class="ld-stat-desc">2 ressources · ~11 Ko</p>
          </article>
        </div>

        <div class="ld-pwa-bar ld-reveal">
          <div class="ld-pwa-copy">
            <span class="ld-pwa-icon" aria-hidden="true">${renderLandingIcon('download', 19)}</span>
            <span>Installer DaradjiSN sur ton téléphone (&lt; 5 Mo · rapide en 3G)</span>
          </div>
          ${renderLandingButton({
            label: 'Installer',
            variant: 'primary',
            attrs: 'id="ld-pwa-install-btn"'
          })}
        </div>
      </div>
    </section>
  `;
}

export function bindStatsPwaSection(container) {
  container.querySelector('#ld-pwa-install-btn')?.addEventListener('click', async () => {
    const promptEv = typeof window !== 'undefined' ? window.__darajiInstallPrompt : null;
    if (promptEv && typeof promptEv.prompt === 'function') {
      promptEv.prompt();
      try {
        const choice = await promptEv.userChoice;
        if (choice?.outcome === 'accepted') {
          showToast('DaradjiSN est en cours d’installation sur ton écran d’accueil !');
        }
      } catch {
        // ignore
      }
      window.__darajiInstallPrompt = null;
      return;
    }
    showToast('Sur Safari/Chrome mobile : Partager → « Sur l’écran d’accueil » pour installer DaradjiSN (< 5 Mo).');
  });
}
