import { renderIcon } from './icons.js';
import { escapeHtml } from '../utils/dom.js';

let paywallOpen = false;
let paywallFeature = 'l’Assistant IA et tous les corrigés de TD';

function renderPaywallInner() {
  if (!paywallOpen) return '';
  return `
    <div class="auth-modal-backdrop paywall-backdrop" id="pass-paywall-backdrop" role="dialog" aria-modal="true" aria-labelledby="pass-paywall-title">
      <div class="paywall-card">
        <div class="paywall-hero">
          <div class="paywall-hero-top">
            <span class="paywall-badge">${renderIcon('lock', { size: 13 })} Réservé au Pass Daradji</span>
            <button type="button" id="pass-paywall-close" class="paywall-close" aria-label="Fermer">
              ${renderIcon('close', { size: 16 })}
            </button>
          </div>
          <h2 id="pass-paywall-title" class="paywall-title">Débloque ${escapeHtml(paywallFeature)}</h2>
          <p class="paywall-price">
            <span class="paywall-price-from">dès</span>
            <span class="paywall-price-amount">2 000</span>
            <span class="paywall-price-unit">FCFA / mois</span>
          </p>
          <p class="paywall-price-note">Sans renouvellement automatique. Wave, Orange Money ou carte.</p>
        </div>

        <div class="paywall-body">
          <ul class="paywall-features">
            <li>
              <span class="paywall-check">${renderIcon('check', { size: 14 })}</span>
              <span><strong>Assistant Daradji IA</strong> : explications étape par étape, en français et en wolof</span>
            </li>
            <li>
              <span class="paywall-check">${renderIcon('check', { size: 14 })}</span>
              <span><strong>Tous les corrigés détaillés</strong> de TD, de la 6ème à la Terminale</span>
            </li>
            <li>
              <span class="paywall-check">${renderIcon('check', { size: 14 })}</span>
              <span><strong>Annales BFEM &amp; BAC</strong> 2020–2026 corrigées, sans publicité</span>
            </li>
          </ul>

          <div class="paywall-actions">
            <a href="#/tarifs" id="pass-paywall-cta" class="btn btn-primary paywall-cta">
              Activer mon Pass →
            </a>
            <button type="button" id="pass-paywall-later" class="paywall-later">
              Continuer en accès gratuit (cours &amp; fiches mémo)
            </button>
          </div>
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
