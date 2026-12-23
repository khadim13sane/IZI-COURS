import { renderIcon } from './icons.js';

export function renderPwaInstallCard() {
  return `
    <div class="pwa-install-banner" id="pwa-install-banner">
      <div class="cluster" style="gap:0.75rem;">
        <span class="stat-icon" style="width:38px;height:38px;" aria-hidden="true">${renderIcon('download', { size: 18 })}</span>
        <div>
          <strong style="display:block;font-size:0.95rem;">Installer DaradjiSN sur ton téléphone (&lt; 5 Mo · rapide en 3G)</strong>
          <span class="muted" style="font-size:0.84rem;" id="pwa-install-hint">Ultra-léger, rapide en 3G et utilisable hors connexion.</span>
        </div>
      </div>
      <button type="button" id="pwa-install-btn" class="btn btn-primary btn-sm">
        ${renderIcon('download', { size: 15 })}
        <span>Installer</span>
      </button>
    </div>

    <div class="onboarding-backdrop" id="ios-install-modal" role="dialog" aria-modal="true" aria-labelledby="ios-install-title" hidden>
      <div class="onboarding-card" style="max-width:460px;">
        <div class="onboarding-topbar">
          <span class="badge badge-violet">Installation téléphone</span>
          <button type="button" id="ios-install-close" class="btn btn-outline btn-sm" aria-label="Fermer">×</button>
        </div>
        <h2 id="ios-install-title" style="font-size:1.25rem;">Ajouter DaradjiSN à ton écran d’accueil</h2>
        <div class="stack-sm">
          <div class="card card-lavender" style="padding:0.9rem;">
            <strong>Étape 1 · Sur iPhone (Safari) ou Android (Chrome)</strong>
            <p class="muted" style="font-size:0.9rem;">
              Appuie sur le bouton <strong>Partager</strong> (icône carré avec flèche ↑ en bas de Safari) ou sur le menu <strong>⋮</strong> en haut à droite de Chrome.
            </p>
          </div>
          <div class="card card-lavender" style="padding:0.9rem;">
            <strong>Étape 2 · Confirmer l’ajout</strong>
            <p class="muted" style="font-size:0.9rem;">
              Sélectionne <strong>« Sur l’écran d’accueil »</strong> (ou <strong>« Installer l’application »</strong>) puis appuie sur <strong>Ajouter</strong>.
            </p>
          </div>
        </div>
        <button type="button" id="ios-install-done" class="btn btn-primary" style="align-self:flex-end;">J’ai compris</button>
      </div>
    </div>
  `;
}

export function bindPwaInstallCard(container) {
  const installBtn = container.querySelector('#pwa-install-btn');
  const modal = container.querySelector('#ios-install-modal');
  const closeBtn = container.querySelector('#ios-install-close');
  const doneBtn = container.querySelector('#ios-install-done');

  const closeModal = () => {
    if (modal) modal.hidden = true;
  };

  closeBtn?.addEventListener('click', closeModal);
  doneBtn?.addEventListener('click', closeModal);

  installBtn?.addEventListener('click', async () => {
    const deferred = typeof window !== 'undefined' ? window.__darajiInstallPrompt : null;
    if (deferred?.prompt) {
      deferred.prompt();
      try {
        await deferred.userChoice;
      } catch {
        // ignore
      }
      window.__darajiInstallPrompt = null;
      return;
    }
    if (modal) modal.hidden = false;
  });
}
