// Page de retour après paiement du Pass (#/paiement/retour?commande=…).
// « Pass activé » n'est affiché que si le serveur le confirme pour cet élève et cette
// commande ; sinon l'écran d'attente (ou d'échec). Prénom, formule, montant et date
// viennent de la base, jamais de l'adresse de retour.
import { renderBrandLogo } from '../components/brandLogo.js';
import { escapeHtml } from '../utils/dom.js';
import { fetchPaymentReturn, refreshActiveSubscription } from '../lib/cloud.js';
import { getSiteSettings } from '../lib/siteSettings.js';
import { openAuthModal } from '../components/authModal.js';
import { HOME_PASS_BENEFITS } from './passView.js';

const FALLBACK_SUPPORT = 'contact.daradji@gmail.com';
/** Relecture automatique : toutes les 3 s pendant environ 1 minute, puis bouton « Actualiser ». */
const POLL_INTERVAL_MS = 3000;
const POLL_ATTEMPTS = 20;

let mountSeq = 0;

function supportEmail() {
  return getSiteSettings().supportEmail || FALLBACK_SUPPORT;
}

function formatFcfa(amount) {
  return `${Number(amount).toLocaleString('fr-FR')} FCFA`;
}

function formatLongDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'Africa/Dakar'
    });
  } catch {
    return '';
  }
}

const CHECK_ICON =
  '<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const CLOCK_ICON =
  '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
const SMALL_CHECK =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

function header() {
  return `
    <header class="pay-return-header">
      <a href="#/" class="pay-return-brand" aria-label="DaradjiSN, accueil">${renderBrandLogo({ compact: true, height: 34 })}</a>
      <a href="#/compte" class="pay-return-space">Mon espace</a>
    </header>`;
}

function renderActive(data) {
  const name = data.firstName ? `, ${escapeHtml(data.firstName)}` : '';
  const rows = [
    ['Formule', escapeHtml(data.formula)],
    ['Montant payé', escapeHtml(formatFcfa(data.amountFcfa))],
    ['Valable jusqu’au', escapeHtml(formatLongDate(data.validUntil))],
    ['Renouvellement', '<span class="pay-return-ok">Aucun prélèvement automatique</span>']
  ]
    .map(([label, value]) => `<div class="pay-return-row"><dt>${label}</dt><dd>${value}</dd></div>`)
    .join('');
  const benefits = HOME_PASS_BENEFITS.map((b) => `<li>${SMALL_CHECK}<span>${escapeHtml(b)}</span></li>`).join('');
  return `
    ${header()}
    <section class="pay-return-hero" aria-live="polite">
      <div class="pay-return-check">${CHECK_ICON}</div>
      <span class="pay-return-badge">PASS DARADJI ACTIVÉ</span>
      <h1>Bienvenue${name} !</h1>
      <p class="pay-return-lead">Tout ton programme est ouvert.</p>
      <p class="pay-return-sub">Ton paiement est confirmé. Tu peux commencer à réviser tout de suite.</p>
    </section>
    <main class="pay-return-main">
      <section class="pay-return-card" aria-labelledby="pay-recap-title">
        <h2 id="pay-recap-title">Récapitulatif de ton Pass</h2>
        <dl class="pay-return-rows">${rows}</dl>
      </section>
      <section class="pay-return-card" aria-labelledby="pay-unlocked-title">
        <h2 id="pay-unlocked-title">Ce qui est débloqué maintenant</h2>
        <ul class="pay-return-benefits">${benefits}</ul>
      </section>
      <div class="pay-return-actions">
        <a class="pay-return-btn pay-return-btn--primary" href="#/app">Commencer à réviser →</a>
        <a class="pay-return-btn pay-return-btn--ghost" href="#/pass">Voir mon Pass</a>
      </div>
      <p class="pay-return-help">Un problème ? Écris-nous : ${escapeHtml(supportEmail())}</p>
    </main>`;
}

function renderPending() {
  return `
    <main class="pay-return-wait">
      <section class="pay-return-waitcard" role="status" aria-live="polite">
        <div class="pay-return-clock">${CLOCK_ICON}</div>
        <h1>Nous vérifions ton paiement</h1>
        <p>Ton Pass s’activera dès la confirmation. Ne paie pas une deuxième fois.</p>
        <button type="button" class="pay-return-btn pay-return-btn--dark" data-pay-refresh>Actualiser</button>
        <p class="pay-return-help">Débité et toujours en attente ? Écris à ${escapeHtml(supportEmail())} avec l’heure et le montant.</p>
      </section>
    </main>`;
}

function renderFailed(notFound) {
  const text = notFound
    ? 'Nous n’avons pas retrouvé cette commande sur ton compte. Aucun Pass n’a été activé.'
    : 'Le paiement n’a pas abouti : aucun Pass n’a été activé.';
  return `
    <main class="pay-return-wait">
      <section class="pay-return-waitcard" role="status" aria-live="polite">
        <div class="pay-return-clock pay-return-clock--alert">${CLOCK_ICON}</div>
        <h1>Paiement non abouti</h1>
        <p>${text}</p>
        <a class="pay-return-btn pay-return-btn--dark" href="#/pass">Réessayer</a>
        <p class="pay-return-help">Débité malgré tout ? Écris à ${escapeHtml(supportEmail())} avec l’heure et le montant.</p>
      </section>
    </main>`;
}

/**
 * Affiche la page dans `root` et la tient à jour. Chaque appel invalide le précédent
 * (nouveau rendu de l'app) : une seule boucle de relecture vit à la fois.
 */
export function mountPaiementRetour(root, commande) {
  mountSeq += 1;
  const seq = mountSeq;
  const alive = () => seq === mountSeq && root.isConnected;
  let timer = null;
  let attempts = 0;
  let busy = false;
  let shown = '';

  const show = (key, html) => {
    if (!alive() || shown === key) return;
    shown = key;
    root.innerHTML = `<div class="pay-return" id="main-content">${html}</div>`;
    root.querySelector('[data-pay-refresh]')?.addEventListener('click', () => {
      attempts = 0;
      check();
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  async function check() {
    if (busy || !alive()) return;
    busy = true;
    window.clearTimeout(timer);
    const res = await fetchPaymentReturn(commande).catch(() => null);
    busy = false;
    if (!alive()) return;
    if (res && res.status === 401) {
      // Session perdue : la connexion ramène sur cette page.
      openAuthModal();
      return;
    }
    if (res && res.status === 404) return show('notfound', renderFailed(true));
    const state = res && res.ok ? res.data?.state : null;
    if (state === 'active') {
      show('active', renderActive(res.data));
      // L'app relit son propre état de Pass (menus, corrigés) sans redessiner cette page.
      refreshActiveSubscription().catch(() => null);
      return;
    }
    if (state === 'failed') return show('failed', renderFailed(false));
    // Attente (ou serveur injoignable) : on reste sur l'écran d'attente et on relit.
    show('pending', renderPending());
    attempts += 1;
    if (attempts < POLL_ATTEMPTS) timer = window.setTimeout(check, POLL_INTERVAL_MS);
  }

  show('pending', renderPending());
  check();
}
