import { renderOrangeMoneyBadgeSvg, renderSectionHeader, renderWaveBadgeSvg } from './ui.js';
import { renderPricingCard } from './cards.js';

export function renderPricingSection(store) {
  const activeClassId = store.getState().profile?.classId || '3eme';

  const plans = [
    {
      title: 'Gratuit',
      subtitle: 'Pour découvrir DaradjiSN à ton rythme',
      price: '0 FCFA',
      period: '',
      highlighted: false,
      checkTone: 'success',
      features: [
        'Accès aux cours essentiels (6ème → Terminale)',
        'Fiches mémo de révision',
        '1 quiz rapide par chapitre',
        'Mode hors-ligne limité',
        'Accès libre avec publicités discrètes'
      ],
      ctaLabel: 'Commencer gratuitement',
      ctaHref: `#/classe/${activeClassId}`,
      ctaVariant: 'secondary'
    },
    {
      title: 'Pass DaradjiSN — Mensuel',
      subtitle: 'Tout le programme débloqué mois par mois',
      price: '2 000 FCFA',
      period: '/ mois',
      badge: 'Recommandé BFEM & BAC',
      badgeVariant: 'terracotta',
      highlighted: true,
      checkTone: 'terracotta',
      features: [
        'Navigation 100 % sans publicité (Zéro pub)',
        'Tous les TD et exercices corrigés',
        'Quiz complets illimités & annales 2020–2026',
        'Assistant IA d’étude (français & wolof)',
        'Téléchargement hors-ligne illimité',
        'Suivi parent hebdomadaire sur WhatsApp'
      ],
      ctaLabel: 'Activer le Pass Mensuel',
      ctaHref: '#/tarifs',
      ctaVariant: 'primary'
    },
    {
      title: 'Pass DaradjiSN — Annuel',
      subtitle: 'Toute l’année scolaire en une seule fois',
      price: '15 000 FCFA',
      period: '/ an',
      badge: 'Économise 37 %',
      badgeVariant: 'success',
      highlighted: false,
      checkTone: 'success',
      features: [
        'Navigation 100 % sans publicité (Zéro pub)',
        'Tout le Pass DaradjiSN pour toute l’année',
        'Accès prioritaire aux examens blancs',
        'Sans renouvellement automatique'
      ],
      ctaLabel: 'Choisir le Pass Annuel',
      ctaHref: '#/tarifs',
      ctaVariant: 'secondary'
    }
  ];

  return `
    <section id="tarifs" class="ld-section">
      <div class="ld-container">
        ${renderSectionHeader({
          title: 'Des tarifs simples en FCFA, sans engagement',
          subtitle:
            'Paye facilement par <strong>Wave</strong> ou <strong>Orange Money</strong>, sans renouvellement automatique.',
          align: 'center'
        })}

        <div class="ld-grid ld-grid--3">
          ${plans.map((p) => renderPricingCard(p)).join('')}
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
