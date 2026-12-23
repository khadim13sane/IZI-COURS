import { renderIcon } from './icons.js';
import { escapeHtml } from '../utils/dom.js';

let paywallOpen = false;
let paywallFeature = 'l’Assistant IA et tous les corrigés de TD';

function renderPaywallInner() {
  if (!paywallOpen) return '';
  return `
    <div class="auth-modal-backdrop" id="pass-paywall-backdrop" role="dialog" aria-modal="true" aria-labelledby="pass-paywall-title">
      <div class="auth-modal-card stack-md">
        <div class="cluster" style="justify-content:space-between;align-items:flex-start;">
          <span class="badge badge-coral">${renderIcon('lock', { size: 13 })} Réservé au Pass Daradji</span>
          <button type="button" id="pass-paywall-close" class="btn btn-outline btn-sm" aria-label="Fermer">
            ${renderIcon('close', { size: 15 })}
          </button>
        </div>

        <div class="stack-sm">
          <h2 id="pass-paywall-title" style="margin:0;font-size:1.28rem;">
            Débloque ${escapeHtml(paywallFeature)}
          </h2>
          <p class="muted" style="margin:0;font-size:0.94rem;line-height:1.55;">
            Active ton <strong>Pass Daradji</strong> (dès <strong>2 000 FCFA / mois</strong> via Moneroo (Wave, Orange Money ou carte), sans renouvellement automatique) pour débloquer l’Assistant IA et tous les corrigés de TD.
          </p>
        </div>

        <ul class="pricing-features" style="margin:0;">
          <li>Assistant Daradji IA (explications étape par étape en français et wolof)</li>
          <li>Tous les corrigés détaillés de TD (6ème → Terminale)</li>
          <li>Toutes les annales BFEM &amp; BAC 2020–2026 + zéro publicité</li>
        </ul>

        <div class="stack-sm">
          <a href="#/tarifs" id="pass-paywall-cta" class="btn btn-primary" style="justify-content:center;">
            Activer mon Pass Daradji avec Moneroo →
          </a>
          <button type="button" id="pass-paywall-later" class="btn btn-outline btn-sm" style="justify-content:center;">
            Continuer en accès gratuit (cours &amp; fiches mémo)
          </button>
        </div>
      </div>
    </div>
  `;
}

export function renderPassPaywallModal() {
  return `<div id="daraji-pass-paywall-root">${renderPaywallInner()}</div>`;
}

export function closePassPaywallModal() {
  paywallOpen = false;
  if (typeof document !== 'undefined') {
    const root = document.getElementById('daraji-pass-paywall-root');
    if (root) root.innerHTML = '';
  }
}

export function openPassPaywallModal({ feature } = {}) {
  paywallOpen = true;
  paywallFeature = feature || 'l’Assistant IA et tous les corrigés de TD';
  if (typeof document !== 'undefined') {
    const root = document.getElementById('daraji-pass-paywall-root');
    if (root) {
      root.innerHTML = renderPaywallInner();
      bindPassPaywallEvents(root);
    }
  }
}

function bindPassPaywallEvents(scope) {
  scope.querySelector('#pass-paywall-close')?.addEventListener('click', closePassPaywallModal);
  scope.querySelector('#pass-paywall-later')?.addEventListener('click', closePassPaywallModal);
  scope.querySelector('#pass-paywall-cta')?.addEventListener('click', closePassPaywallModal);
  scope.querySelector('#pass-paywall-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'pass-paywall-backdrop') closePassPaywallModal();
  });
}

export function bindPassPaywallModal(container) {
  const root = container.querySelector('#daraji-pass-paywall-root');
  if (root && paywallOpen) {
    bindPassPaywallEvents(root);
  }
}
