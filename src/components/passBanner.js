// Bandeau Pass de l'accueil (visiteurs et élèves connectés). Le prix « à partir de » est celui du
// serveur (/api/daraji/pricing, lu en base) : aucune valeur écrite ici, la ligne reste masquée
// tant que le serveur n'a pas répondu.
import { fetchPassPlans } from '../lib/cloud.js';

const formatFcfa = (n) => Number(n).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ');

/** Durée d'une formule en mots, d'après son nombre de jours. */
function unitFor(days) {
  const d = Number(days);
  if (d <= 31) return 'mois';
  if (d <= 92) return 'trimestre';
  return 'an';
}

/**
 * @param {{ id?: string, freeHref?: string, freeAttrs?: string }} options
 *   id : ancre de la section (le menu « Tarifs FCFA » vise #tarifs) ;
 *   freeHref / freeAttrs : action du bouton « Commencer gratuitement » ;
 *   showFree : false quand la personne est déjà dans les cours (page classe).
 */
export function renderPassBanner({ id = 'tarifs', freeHref = '#/', freeAttrs = '', showFree = true } = {}) {
  return `
    <section id="${id}" class="pass-banner-section" tabindex="-1" aria-labelledby="${id}-title" data-pass-banner>
      <div class="pass-banner">
        <div class="pass-banner-text">
          <h2 id="${id}-title" class="pass-banner-title">Commence gratuitement.<br>Débloque tout avec le Pass.</h2>
          <p class="pass-banner-sub">TD corrigés, annales BFEM et BAC, Assistant illimité, sans publicité.</p>
        </div>
        <div class="pass-banner-actions">
          <p class="pass-banner-from" data-pass-banner-from hidden>
            <span class="pass-banner-from-label">Pass à partir de</span>
            <span class="pass-banner-from-amount" data-pass-banner-price></span>
            <span class="pass-banner-from-unit" data-pass-banner-unit></span>
          </p>
          <a href="#/tarifs" class="pass-banner-btn pass-banner-btn--primary">Voir les tarifs</a>
          ${showFree ? `<a href="${freeHref}" class="pass-banner-btn pass-banner-btn--outline"${freeAttrs}>Commencer gratuitement</a>` : ''}
          <p class="pass-banner-note">Wave ou Orange Money · Aucun prélèvement automatique</p>
        </div>
      </div>
    </section>
  `;
}

export function bindPassBanner(container) {
  const from = container.querySelector('[data-pass-banner-from]');
  if (!from) return;
  fetchPassPlans()
    .then((plans) => {
      const priced = (plans || []).filter((p) => Number.isFinite(Number(p.priceFcfa)) && Number(p.priceFcfa) > 0);
      if (!priced.length || !from.isConnected) return;
      const cheapest = priced.reduce((a, b) => (Number(b.priceFcfa) < Number(a.priceFcfa) ? b : a));
      from.querySelector('[data-pass-banner-price]').textContent = `${formatFcfa(cheapest.priceFcfa)} F`;
      from.querySelector('[data-pass-banner-unit]').textContent = `/ ${unitFor(cheapest.days)}`;
      from.hidden = false;
    })
    .catch(() => null);
}
