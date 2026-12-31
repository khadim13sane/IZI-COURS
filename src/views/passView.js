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
  "Annales BFEM et BAC : sujets officiels et d'entraînement, avec des corrigés",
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
export const HOME_PASS_BENEFITS = ['Zéro publicité', 'Tous les TD et exercices corrigés', "Annales BFEM et BAC : sujets officiels et d'entraînement, avec des corrigés", 'Assistant Daradji illimité'];

/**
 * Valeurs par défaut des trois offres ; les prix, la disponibilité et la date de fin viennent du serveur
 * (`/api/daraji/pricing`). L'Année scolaire n'est affichée que si le serveur la propose.
 * `pay` complète « Payer X F pour … ».
 */
export const PASS_PLANS = [
  { id: 'monthly', label: '1 mois', price: '2 000', unit: 'mois', pay: '1 mois', tag: '' },
  { id: 'quarterly', label: '3 mois', price: '5 000', unit: 'trimestre', pay: '3 mois', tag: '−17 %' },
  { id: 'annual', label: 'Année scolaire', price: '14 000', unit: 'an', pay: 'l’année scolaire', tag: '' }
];

const formatFcfa = (n) => Number(n).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ');

/** « 2027-10-31 » → « 31 octobre 2027 » (dates serveur en UTC, comme le Sénégal). */
export function formatAccessEnd(day) {
  const d = new Date(`${day}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(day)) || Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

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

function renderOffer(p, i) {
  const annual = p.id === 'annual';
  const sub = annual
    ? '<span class="pass-offer-sub">Un seul paiement</span><span class="pass-offer-end" data-offer-end></span>'
    : p.id === 'quarterly'
      ? `<span class="pass-offer-sub" data-offer-sub>${formatFcfa(Math.round(Number(p.price.replace(/\s/g, '')) / 3))} F par mois</span>`
      : '';
  const on = p.id === 'quarterly';
  return `
    <button type="button" class="pass-offer${on ? ' is-active' : ''}" data-plan="${p.id}" aria-pressed="${on ? 'true' : 'false'}"${annual ? ' hidden' : ''}>
      <span class="pass-offer-main">
        <span class="pass-offer-label">${p.label}${p.tag ? ` <span class="pass-offer-tag" data-offer-tag>${p.tag}</span>` : ''}</span>
        ${sub}
      </span>
      <span class="pass-offer-price" data-offer-price>${p.price} F</span>
    </button>`;
}

export function renderPassView() {
  const reassure = passReassureText();
  const start = PASS_PLANS.find((p) => p.id === 'quarterly');
  return `
    <section class="section pass-page" id="pass-page" aria-labelledby="pass-title">
      <div class="container">
        <header class="pass-hero pass-hero--choose">
          <h1 id="pass-title">Choisis ton Pass</h1>
          <p>Wave ou Orange Money. Aucun prélèvement automatique.</p>
          ${renderActiveBanner()}
        </header>

        <div class="pass-grid pass-grid--choose">
          <article class="pass-card pass-card--free" aria-labelledby="pass-free-title">
            <h2 id="pass-free-title" class="pass-card-name">Gratuit</h2>
            <p class="pass-price"><span class="pass-price-amount">0 F</span></p>
            ${renderChecks(FREE_BENEFITS)}
            <a href="#/" class="pass-cta pass-cta--outline pass-cta--push">Commencer gratuitement</a>
          </article>

          <article class="pass-card pass-card--pro" aria-labelledby="pass-pro-title">
            <h2 id="pass-pro-title" class="pass-card-name">Pass Daradji</h2>
            <p class="pass-card-desc">Tous les TD corrigés, les annales BFEM et BAC, l’Assistant illimité, sans publicité.</p>

            <div class="pass-offers" role="group" aria-label="Choisir la durée du Pass">
              ${PASS_PLANS.map(renderOffer).join('')}
            </div>

            <details class="pass-promo-toggle">
              <summary>J’ai un code promo</summary>
              <form class="pass-promo" id="pass-promo-form" novalidate>
                <label for="pass-promo-input">Code promo</label>
                <div class="pass-promo-row">
                  <input id="pass-promo-input" class="input" maxlength="24" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ex. RENTREE20">
                  <button type="submit" class="btn btn-outline">Appliquer</button>
                </div>
                <p id="pass-promo-msg" role="status" aria-live="polite" hidden></p>
              </form>
            </details>

            <button type="button" class="pass-cta" id="pass-pay-btn">Payer ${start.price} F pour ${start.pay}</button>
            <p class="pass-note">${escapeHtml(reassure)}</p>
            <div class="callout callout-astuce pass-feedback" id="pass-feedback" hidden></div>
          </article>
        </div>
      </div>
    </section>
  `;
}

export function bindPassView(container) {
  const feedback = container.querySelector('#pass-feedback');
  const payBtn = container.querySelector('#pass-pay-btn');
  // Copie locale : les offres lues sur le serveur la mettent à jour sans toucher aux valeurs par défaut.
  // Seule l'Année scolaire attend la confirmation du serveur (fenêtre de vente, date de fin).
  const plans = PASS_PLANS.map((p) => ({ ...p, unavailable: p.id === 'annual' }));
  let selected = plans.find((p) => p.id === 'quarterly') || plans[0];
  // Code promo contrôlé par le serveur pour une formule donnée ; le paiement le recontrôle.
  let promo = null;
  const promoForm = container.querySelector('#pass-promo-form');
  const promoInput = container.querySelector('#pass-promo-input');
  const promoMsg = container.querySelector('#pass-promo-msg');
  const fmt = formatFcfa;
  const activePromo = () => (promo && promo.planId === selected.id ? promo : null);
  const setPromoMsg = (text, ok = false) => {
    if (!promoMsg) return;
    promoMsg.hidden = !text;
    promoMsg.textContent = text || '';
    promoMsg.dataset.state = ok ? 'ok' : 'error';
  };
  const renderPrice = () => {
    if (!payBtn) return;
    const p = activePromo();
    payBtn.textContent = `Payer ${p ? fmt(p.finalFcfa) : selected.price} F pour ${selected.pay}`;
  };
  const markSelected = () => {
    container.querySelectorAll('.pass-offer').forEach((b) => {
      const on = b.dataset.plan === selected.id;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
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

  container.querySelectorAll('.pass-offer').forEach((btn) => {
    btn.addEventListener('click', () => {
      selected = plans.find((p) => p.id === btn.dataset.plan && !p.unavailable) || selected;
      renderPrice();
      markSelected();
      if (promo && promoInput?.value.trim()) applyPromo({ quiet: true });
    });
  });

  // Les offres affichées viennent du serveur (celui-ci refacture toujours le prix en base).
  fetchPassPlans()
    .then((served) => {
      if (!container.isConnected) return;
      // Serveur muet : on garde les prix par défaut du mensuel et du trimestriel ; l'Année scolaire,
      // qui dépend de la fenêtre de vente et de la date de fin, reste masquée.
      const silent = !served;
      const byId = new Map((served || []).map((p) => [String(p.id).toLowerCase(), p]));
      container.querySelectorAll('.pass-offer').forEach((btn) => {
        const plan = plans.find((p) => p.id === btn.dataset.plan);
        const live = byId.get(btn.dataset.plan);
        if (!plan) return;
        if (!live && silent && plan.id !== 'annual') return;
        if (!live) {
          // Offre retirée (ou, pour l'Année scolaire, hors vente ou serveur muet) : on la masque.
          btn.hidden = true;
          plan.unavailable = true;
          return;
        }
        plan.unavailable = false;
        btn.hidden = false;
        plan.price = formatFcfa(live.priceFcfa);
        plan.tag = live.badge || '';
        const priceSpan = btn.querySelector('[data-offer-price]');
        if (priceSpan) priceSpan.textContent = `${plan.price} F`;
        const label = btn.querySelector('.pass-offer-label');
        let tagSpan = btn.querySelector('[data-offer-tag]');
        if (plan.tag && !tagSpan && label) {
          tagSpan = document.createElement('span');
          tagSpan.className = 'pass-offer-tag';
          tagSpan.dataset.offerTag = '';
          label.append(' ', tagSpan);
        }
        if (tagSpan) {
          tagSpan.textContent = plan.tag;
          tagSpan.hidden = !plan.tag;
        }
        if (plan.id === 'quarterly') {
          const sub = btn.querySelector('[data-offer-sub]');
          if (sub) sub.textContent = `${formatFcfa(Math.round(Number(live.priceFcfa) / 3))} F par mois`;
        }
        if (plan.id === 'annual') {
          const end = btn.querySelector('[data-offer-end]');
          const date = formatAccessEnd(live.accessEndsAt);
          if (end) {
            end.textContent = date ? `Accès jusqu’au ${date}` : '';
            end.hidden = !date;
          }
        }
      });
      if (selected.unavailable) selected = plans.find((p) => !p.unavailable) || selected;
      markSelected();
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
    // Offre retirée entre l'affichage et le clic (fin février, formule désactivée) : on recharge la liste.
    if (result.error === 'PLAN_UNAVAILABLE') {
      const row = container.querySelector(`.pass-offer[data-plan="${selected.id}"]`);
      if (row) row.hidden = true;
      selected.unavailable = true;
      selected = plans.find((p) => !p.unavailable) || selected;
      markSelected();
      renderPrice();
    }
    // Paiement déjà reçu (confirmation retrouvée par izikit) : on affiche le Pass actif.
    if (result.error === 'SUBSCRIPTION_EXISTS') refreshActiveSubscription().catch(() => null);
  });
}
