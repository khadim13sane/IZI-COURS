/**
 * « Signaler une erreur » : bouton discret placé en bas d'une leçon ou d'une annale, et fenêtre
 * de saisie. Le signalement part chez izikit (compte requis) ; les administrateurs le traitent
 * dans l'onglet Signalements.
 */
import { escapeHtml } from '../utils/dom.js';
import { showToast } from './toast.js';
import { openAuthModal } from './authModal.js';
import { getCurrentUser, sendContentReport } from '../lib/cloud.js';

export function renderReportButton({ kind, targetId, targetLabel }) {
  return `<p class="report-line no-print" style="margin:1.5rem 0 0;text-align:center;">
    <button type="button" class="btn btn-ghost btn-sm" data-report-kind="${escapeHtml(kind)}" data-report-id="${escapeHtml(targetId)}" data-report-label="${escapeHtml(targetLabel)}">Signaler une erreur dans ce contenu</button>
  </p>`;
}

function openReportDialog({ kind, targetId, targetLabel }) {
  const overlay = document.createElement('div');
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'report-title');
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:1rem;z-index:80;';
  overlay.innerHTML = `
    <form class="card stack-sm" style="width:min(480px,100%);" novalidate>
      <h2 id="report-title" style="margin:0;font-size:1.1rem;">Signaler une erreur</h2>
      <p class="muted" style="margin:0;">${escapeHtml(targetLabel)}</p>
      <label for="report-message">Qu’est-ce qui ne va pas ?</label>
      <textarea id="report-message" class="input" rows="5" maxlength="1000" required placeholder="Exemple : la réponse de l’exercice 2 est 14, pas 12."></textarea>
      <p class="muted" id="report-error" role="alert" style="margin:0;min-height:1.2em;color:var(--coral-600,#c0392b);"></p>
      <div class="cluster">
        <button type="submit" class="btn btn-primary btn-sm">Envoyer</button>
        <button type="button" class="btn btn-outline btn-sm" data-report-cancel>Annuler</button>
      </div>
    </form>`;
  const close = () => overlay.remove();
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || (e.target instanceof Element && e.target.closest('[data-report-cancel]'))) close();
  });
  overlay.addEventListener('keydown', (e) => e.key === 'Escape' && close());
  overlay.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const message = overlay.querySelector('#report-message').value.trim();
    const errorEl = overlay.querySelector('#report-error');
    if (message.length < 5) {
      errorEl.textContent = 'Décris l’erreur en quelques mots (5 caractères minimum).';
      return;
    }
    const submit = overlay.querySelector('[type="submit"]');
    submit.disabled = true;
    const res = await sendContentReport({ kind, targetId, targetLabel, message });
    if (res.ok) {
      close();
      showToast('Merci, ton signalement a été envoyé.');
    } else {
      submit.disabled = false;
      errorEl.textContent = res.message || 'L’envoi a échoué. Réessaie dans un instant.';
    }
  });
  document.body.appendChild(overlay);
  overlay.querySelector('#report-message').focus();
}

export function bindReportButtons(container) {
  container.querySelectorAll('[data-report-kind]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!getCurrentUser()) {
        showToast('Connecte-toi pour signaler une erreur.');
        openAuthModal();
        return;
      }
      openReportDialog({ kind: btn.dataset.reportKind, targetId: btn.dataset.reportId, targetLabel: btn.dataset.reportLabel });
    });
  });
}
