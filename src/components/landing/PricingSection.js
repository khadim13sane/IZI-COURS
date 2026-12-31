import { renderOrangeMoneyBadgeSvg, renderSectionHeader, renderWaveBadgeSvg } from './ui.js';
import { HOME_FREE_BENEFITS, HOME_PASS_BENEFITS, PASS_PLANS, renderChecks } from '../../views/passView.js';

export function renderPricingSection(store) {
  const activeClassId = store.getState().profile?.classId || '3eme';

  const monthly = PASS_PLANS.find((x) => x.id === 'monthly');
  const quarterly = PASS_PLANS.find((x) => x.id === 'quarterly');
  const annual = PASS_PLANS.find((x) => x.id === 'annual');

  return `
    <section id="tarifs" class="ld-section pass-home">
      <div class="ld-container">
        ${renderSectionHeader({
          title: 'Des tarifs simples en FCFA, sans engagement',
          subtitle:
            'Paye facilement par <strong>Wave</strong> ou <strong>Orange Money</strong>, sans renouvellement automatique.',
          align: 'center'
        })}

        <div class="pass-trio pass-trio--four">
          <article class="pass-card pass-card--free" aria-labelledby="ld-free-title">
            <h3 id="ld-free-title" class="pass-card-name">Gratuit</h3>
            <p class="pass-card-desc">Pour apprendre chaque jour.</p>
            <p class="pass-price"><span class="pass-price-amount">0 F</span></p>
            ${renderChecks(HOME_FREE_BENEFITS)}
            <a href="#/classe/${activeClassId}" class="pass-cta pass-cta--outline">Commencer gratuitement</a>
          </article>

          <article class="pass-card pass-card--pro pass-card--featured" aria-labelledby="ld-monthly-title">
            <span class="pass-badge">Recommandé BFEM &amp; BAC</span>
            <h3 id="ld-monthly-title" class="pass-card-name">Pass Daradji · Mensuel</h3>
            <p class="pass-card-desc">Tout le programme débloqué mois par mois.</p>
            <p class="pass-price"><span class="pass-price-amount">${monthly.price} F</span><span class="pass-price-unit">/ ${monthly.unit}</span></p>
            ${renderChecks(HOME_PASS_BENEFITS)}
            <a href="#/tarifs" class="pass-cta">Choisir le Pass mensuel</a>
            <p class="pass-note">Activation immédiate · Sans abonnement automatique</p>
          </article>

          <article class="pass-card pass-card--pro" aria-labelledby="ld-quarterly-title">
            <span class="pass-badge pass-badge--save">Économise 17 %</span>
            <h3 id="ld-quarterly-title" class="pass-card-name">Pass Daradji · Trimestriel</h3>
            <p class="pass-card-desc">Un trimestre complet, sans y repenser chaque mois.</p>
            <p class="pass-price"><span class="pass-price-amount">${quarterly.price} F</span><span class="pass-price-unit">/ ${quarterly.unit}</span></p>
            ${renderChecks(HOME_PASS_BENEFITS)}
            <a href="#/tarifs" class="pass-cta">Choisir le Pass trimestriel</a>
            <p class="pass-note">Soit 1 667 F par mois · Sans abonnement automatique</p>
          </article>

          <article class="pass-card pass-card--pro" aria-labelledby="ld-annual-title">
            <span class="pass-badge pass-badge--save">Économise 37 %</span>
            <h3 id="ld-annual-title" class="pass-card-name">Pass Daradji · Annuel</h3>
            <p class="pass-card-desc">Toute l’année scolaire en une seule fois.</p>
            <p class="pass-price"><span class="pass-price-amount">${annual.price} F</span><span class="pass-price-unit">/ ${annual.unit}</span></p>
            ${renderChecks(HOME_PASS_BENEFITS)}
            <a href="#/tarifs" class="pass-cta">Choisir le Pass annuel</a>
            <p class="pass-note">Soit 1 250 F par mois · Sans abonnement automatique</p>
          </article>
        </div>

        <div class="ld-trust-strip ld-reveal">
          <span>Paiements locaux 100 % sécurisés, <strong>sans renouvellement automatique</strong> :</span>
          <div class="ld-payment-pills">
            ${renderWaveBadgeSvg()}
            ${renderOrangeMoneyBadgeSvg()}
          </div>
        </div>
      </div>
    </section>
  `;
}
