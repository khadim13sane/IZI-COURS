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
  refreshActiveSubscription,
  checkPromoCode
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

/** Versions courtes, pour les aperçus de l'accueil. */
export const HOME_FREE_BENEFITS = ['Cours essentiels de la 6ème à la Terminale', 'Fiches mémo et 1 quiz rapide par chapitre', 'Mode hors ligne limité'];
export const HOME_PASS_BENEFITS = ['Zéro publicité', 'Tous les TD et exercices corrigés', 'Annales BFEM et BAC corrigées (2020–2026)', 'Assistant Daradji illimité'];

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

export function renderChecks(items, cls = '') {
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

            <form class="pass-promo" id="pass-promo-form" novalidate style="margin:0.75rem 0;">
              <label for="pass-promo-input" style="display:block;font-size:0.9rem;margin-bottom:0.35rem;">Code promo (facultatif)</label>
              <div style="display:flex;gap:0.5rem;">
                <input id="pass-promo-input" class="input" maxlength="24" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ex. RENTREE20" style="flex:1;min-width:0;min-height:44px;">
                <button type="submit" class="btn btn-outline" style="min-height:44px;">Appliquer</button>
              </div>
              <p id="pass-promo-msg" role="status" aria-live="polite" style="margin:0.4rem 0 0;font-size:0.9rem;" hidden></p>
            </form>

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
  // Code promo contrôlé par le serveur pour une formule donnée ; le paiement le recontrôle.
  let promo = null;
  const promoForm = container.querySelector('#pass-promo-form');
  const promoInput = container.querySelector('#pass-promo-input');
  const promoMsg = container.querySelector('#pass-promo-msg');
  const fmt = (n) => Number(n).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ');
  const activePromo = () => (promo && promo.planId === selected.id ? promo : null);
  const setPromoMsg = (text, ok = false) => {
    if (!promoMsg) return;
    promoMsg.hidden = !text;
    promoMsg.textContent = text || '';
    promoMsg.style.color = ok ? 'var(--color-success, #1a7f4b)' : 'var(--color-danger, #b3261e)';
  };
  const renderPrice = () => {
    if (!priceEl) return;
    const p = activePromo();
    priceEl.textContent = p ? `${fmt(p.finalFcfa)} F` : `${selected.price} F`;
  };
  async function applyPromo({ quiet = false } = {}) {
    const code = String(promoInput?.value || '').trim();
    if (!code) {
      promo = null;
      setPromoMsg('');
      renderPrice();
      return;
    }
    if (!getCurrentUser()) {
      setPromoMsg('Connecte-toi pour utiliser un code promo.');
      if (!quiet) openAuthModal({ requiredForPass: true, title: 'Connecte-toi pour utiliser un code promo', onSuccess: () => applyPromo() });
      return;
    }
    const planAtCheck = selected.id;
    setPromoMsg('Vérification du code...', true);
    const res = await checkPromoCode(code, planAtCheck);
    if (selected.id !== planAtCheck) return;
    if (res.ok && res.valid) {
      promo = { code: res.code, planId: planAtCheck, finalFcfa: res.finalFcfa };
      setPromoMsg(`Code ${res.code} appliqué : −${fmt(res.discountFcfa)} F (au lieu de ${fmt(res.baseFcfa)} F).`, true);
    } else {
      promo = null;
      setPromoMsg(res.message || 'Ce code n’est pas valable.');
    }
    renderPrice();
  }
  promoForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    applyPromo();
  });
  promoInput?.addEventListener('input', () => {
    promoInput.value = promoInput.value.toUpperCase();
    if (promo) {
      promo = null;
      setPromoMsg('');
      renderPrice();
    }
  });

  container.querySelectorAll('.pass-period').forEach((btn) => {
    btn.addEventListener('click', () => {
      selected = plans.find((p) => p.id === btn.dataset.plan) || plans[0];
      renderPrice();
      if (unitEl) unitEl.textContent = `/ ${selected.unit}`;
      if (promo && promoInput?.value.trim()) applyPromo({ quiet: true });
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
      renderPrice();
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
      const p = activePromo();
      feedback.textContent = `Préparation de ton paiement sécurisé (${p ? fmt(p.finalFcfa) : selected.price} F)...`;
    }
    payBtn.disabled = true;
    // Page de paiement hébergée : Wave, Orange Money ou carte, au choix de l'élève.
    const result = await startPassCheckout(selected.id, activePromo()?.code || '');
    if (result.ok && result.checkoutUrl) {
      window.location.href = result.checkoutUrl;
      return;
    }
    payBtn.disabled = false;
    if (feedback) feedback.textContent = passCheckoutMessage(result.error, result);
    if (result.error === 'PROMO_INVALID') {
      // Le code n'est plus valable (expiré, épuisé…) : on retire la réduction affichée.
      promo = null;
      setPromoMsg(passCheckoutMessage(result.error, result));
      renderPrice();
    }
    // Paiement déjà reçu (confirmation retrouvée par izikit) : on affiche le Pass actif.
    if (result.error === 'SUBSCRIPTION_EXISTS') refreshActiveSubscription().catch(() => null);
  });
}
