// Page « Pass Daradji » (#/tarifs) : les trois formules côte à côte, chacune avec
// tous les avantages. L'accueil n'en garde qu'un aperçu qui renvoie ici.
import { renderIcon } from '../components/icons.js';
import { escapeHtml } from '../utils/dom.js';
import { isAdminBypassActive } from './adminView.js';
import {
  getCurrentUser,
  isCloudPassActive,
  getPassRenewalInfo,
  formatPassDate,
  startPassCheckout,
  fetchPassPlans,
  passCheckoutMessage,
  refreshActiveSubscription
} from '../lib/cloud.js';
import { openAuthModal } from '../components/authModal.js';

/** Mêmes avantages pour toutes les durées : on reste court. */
export const PASS_BENEFITS = [
  'Zéro publicité dans toute l’application',
  'Tous les TD et exercices corrigés pas à pas',
  'Annales BFEM et BAC corrigées (2020–2026)',
  'Assistant Daradji illimité, en français et en wolof',
  'Quiz complets et téléchargement hors ligne illimités'
];

export const FREE_BENEFITS = [
  'Cours essentiels de la 6ème à la Terminale',
  'Fiches mémo de révision',
  '1 quiz rapide par chapitre',
  'Mode hors ligne limité'
];

export const PASS_PLANS = [
  { id: 'monthly', label: 'Mensuel', price: '2 000', unit: 'mois', tag: '' },
  { id: 'quarterly', label: '3 mois', price: '5 000', unit: 'trimestre', tag: '−17 %' },
  { id: 'annual', label: '1 an', price: '15 000', unit: 'an', tag: '−37 %' }
];

function passReassureText() {
  const info = getPassRenewalInfo();
  if (!info.active || isAdminBypassActive()) return 'Activation immédiate · Sans abonnement automatique';
  if (info.canRenew) {
    return `Renouvelle maintenant : ton nouveau Pass commencera le ${formatPassDate(info.expiresAt)}, aucun jour perdu.`;
  }
  return `Tu pourras renouveler ton Pass à partir du ${formatPassDate(info.renewableFrom)}.`;
}

function renderActiveBanner() {
  if (isAdminBypassActive()) {
    return '<p class="pass-active-banner" role="status">Pass actif (mode administrateur)</p>';
  }
  if (isCloudPassActive()) {
    return `<p class="pass-active-banner" role="status">Ton Pass est actif jusqu’au ${escapeHtml(formatPassDate(getPassRenewalInfo().expiresAt))}</p>`;
  }
  return '';
}

function renderChecks(items, cls = '') {
  return `<ul class="pass-list ${cls}">${items
    .map(
      (t) =>
        `<li><span class="pass-check" aria-hidden="true">${renderIcon('check', { size: 14 })}</span><span>${escapeHtml(t)}</span></li>`
    )
    .join('')}</ul>`;
}

export function renderPassView() {
  const reassure = passReassureText();
  const first = PASS_PLANS[0];
  return `
    <section class="section pass-page" id="pass-page" aria-labelledby="pass-title">
      <div class="container">
        <header class="pass-hero">
          <h1 id="pass-title">Débloque tout <span>DaradjiSN</span></h1>
          <p>L’essentiel est gratuit. Le Pass Daradji ouvre tout le reste.</p>
          ${renderActiveBanner()}
        </header>

        <div class="pass-grid">
          <article class="pass-card pass-card--pro" aria-labelledby="pass-pro-title">
            <h2 id="pass-pro-title" class="pass-card-name">Pass Daradji</h2>
            <p class="pass-card-desc">Tous les corrigés, tout hors ligne, zéro pub.</p>

            <p class="pass-price" aria-live="polite">
              <span class="pass-price-amount" id="pass-price-amount">${first.price} F</span>
              <span class="pass-price-unit" id="pass-price-unit">/ ${first.unit}</span>
            </p>

            ${renderChecks(PASS_BENEFITS)}

            <div class="pass-periods" role="group" aria-label="Choisir la durée du Pass">
              ${PASS_PLANS.map(
                (p, i) => `
                <button type="button" class="pass-period${i === 0 ? ' is-active' : ''}" data-plan="${p.id}" data-price="${p.price}" data-unit="${p.unit}" aria-pressed="${i === 0 ? 'true' : 'false'}">
                  <span class="pass-period-label">${p.label}</span>
                  <span class="pass-period-price">${p.price} F</span>
                  ${p.tag ? `<span class="pass-period-tag">${p.tag}</span>` : ''}
                </button>`
              ).join('')}
            </div>

            <button type="button" class="pass-cta" id="pass-pay-btn">Activer le Pass</button>
            <p class="pass-note">${escapeHtml(reassure)}<br />Paiement par Wave ou Orange Money.</p>
            <div class="callout callout-astuce pass-feedback" id="pass-feedback" hidden></div>
          </article>

          <article class="pass-card pass-card--free" aria-labelledby="pass-free-title">
            <h2 id="pass-free-title" class="pass-card-name">Gratuit</h2>
            <p class="pass-card-desc">Pour apprendre chaque jour.</p>
            <p class="pass-price"><span class="pass-price-amount">0 F</span></p>
            ${renderChecks(FREE_BENEFITS)}
            <a href="#/" class="pass-cta pass-cta--outline">Continuer gratuitement</a>
          </article>
        </div>
      </div>
    </section>
  `;
}

export function bindPassView(container) {
  const priceEl = container.querySelector('#pass-price-amount');
  const unitEl = container.querySelector('#pass-price-unit');
  const feedback = container.querySelector('#pass-feedback');
  const payBtn = container.querySelector('#pass-pay-btn');
  // Copie locale : les prix lus sur le serveur la mettent à jour sans toucher aux valeurs par défaut.
  const plans = PASS_PLANS.map((p) => ({ ...p }));
  let selected = plans[0];

  container.querySelectorAll('.pass-period').forEach((btn) => {
    btn.addEventListener('click', () => {
      selected = plans.find((p) => p.id === btn.dataset.plan) || plans[0];
      if (priceEl) priceEl.textContent = `${selected.price} F`;
      if (unitEl) unitEl.textContent = `/ ${selected.unit}`;
      container.querySelectorAll('.pass-period').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    });
  });

  // Les prix affichés viennent du serveur (celui-ci refacture toujours le prix en base).
  fetchPassPlans()
    .then((served) => {
      if (!served || !container.isConnected) return;
      const byId = new Map(served.map((p) => [String(p.id).toLowerCase(), p]));
      container.querySelectorAll('.pass-period').forEach((btn) => {
        const plan = plans.find((p) => p.id === btn.dataset.plan);
        const live = byId.get(btn.dataset.plan);
        if (!plan) return;
        if (!live) {
          btn.hidden = true;
          plan.unavailable = true;
          return;
        }
        plan.price = Number(live.priceFcfa).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ');
        plan.tag = live.badge || '';
        btn.dataset.price = plan.price;
        const priceSpan = btn.querySelector('.pass-period-price');
        if (priceSpan) priceSpan.textContent = `${plan.price} F`;
        let tagSpan = btn.querySelector('.pass-period-tag');
        if (plan.tag && !tagSpan) {
          tagSpan = document.createElement('span');
          tagSpan.className = 'pass-period-tag';
          btn.appendChild(tagSpan);
        }
        if (tagSpan) {
          tagSpan.textContent = plan.tag;
          tagSpan.hidden = !plan.tag;
        }
      });
      if (selected.unavailable) {
        selected = plans.find((p) => !p.unavailable) || selected;
        container.querySelectorAll('.pass-period').forEach((b) => {
          const on = b.dataset.plan === selected.id;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      }
      if (priceEl) priceEl.textContent = `${selected.price} F`;
    })
    .catch(() => null);

  payBtn?.addEventListener('click', async () => {
    if (!getCurrentUser()) {
      openAuthModal({
        requiredForPass: true,
        title: 'Connecte-toi pour activer le Pass Daradji',
        subtitle:
          'La connexion est nécessaire pour lier ton paiement à ton compte et retrouver ton Pass sur tous tes appareils.',
        onSuccess: () => payBtn.click()
      });
      return;
    }
    if (feedback) {
      feedback.hidden = false;
      feedback.textContent = `Préparation de ton paiement sécurisé (${selected.price} F)...`;
    }
    payBtn.disabled = true;
    // Page de paiement hébergée : Wave, Orange Money ou carte, au choix de l'élève.
    const result = await startPassCheckout(selected.id);
    if (result.ok && result.checkoutUrl) {
      window.location.href = result.checkoutUrl;
      return;
    }
    payBtn.disabled = false;
    if (feedback) feedback.textContent = passCheckoutMessage(result.error, result);
    // Paiement déjà reçu (confirmation retrouvée par izikit) : on affiche le Pass actif.
    if (result.error === 'SUBSCRIPTION_EXISTS') refreshActiveSubscription().catch(() => null);
  });
}
