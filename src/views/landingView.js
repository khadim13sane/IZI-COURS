import { renderIcon } from '../components/icons.js';
import { renderLandingButton, bindLandingButtons } from '../components/landing/LandingButton.js';
import {
  renderProblemCard,
  renderFeatureCard,
  renderStepCard,
  renderTestimonialCard,
  renderPricingCard
} from '../components/landing/LandingCard.js';
import { renderHeroMockupCard, bindHeroMockupCard } from '../components/landing/HeroMockupCard.js';
import { renderPreviewQuizModal, bindPreviewQuizModal } from '../components/landing/PreviewQuizModal.js';
import { getCurrentUser, getAccessToken, isCloudPassActive } from '../lib/supabase.js';
import { openAuthModal } from '../components/authModal.js';
import { isAdminBypassActive } from './adminView.js';

const PROBLEM_ITEMS = [
  {
    icon: 'book',
    title: 'Cahiers incomplets et annales éparpillées',
    description:
      'Entre les absences, les photocopies floues et les PDF sans corrigés clairs, l’élève perd un temps précieux à chercher quoi réviser.'
  },
  {
    icon: 'smartphone',
    title: 'Applis de 300 Mo+ pleines de publicités',
    description:
      'Les plateformes étrangères vident le forfait data en quelques vidéos et distraient l’élève avec des bannières et notifications inutiles.'
  },
  {
    icon: 'helpCircle',
    title: 'Blocages le soir sans professeur',
    description:
      'À 21 h devant un exercice de physique ou de maths, l’élève reste bloqué faute d’explication patiente, étape par étape.'
  }
];

const FEATURE_ITEMS = [
  {
    icon: 'bookOpen',
    iconTone: 'navy',
    badge: 'Pédagogie active',
    badgeTone: 'neutral',
    title: 'Cours & TD façon manuel scolaire',
    description:
      'Des leçons structurées conformes au programme officiel, accompagnées de Travaux Dirigés dont les corrigés restent verrouillés tant que l’élève n’a pas cherché.'
  },
  {
    icon: 'trophy',
    iconTone: 'coral',
    badge: '2020–2025',
    badgeTone: 'soft-coral',
    title: 'Quiz interactifs & Annales BFEM / BAC',
    description:
      'Vérifie tes acquis en 5 minutes avec des corrections détaillées, entraîne-toi sur les sujets officiels 2020–2025 et lance des défis à tes amis sur WhatsApp.'
  },
  {
    icon: 'bot',
    iconTone: 'gold',
    badge: 'Français & Wolof',
    badgeTone: 'gold',
    title: 'Assistant Daraji (Coach IA)',
    description:
      'Bloqué sur un exercice ? Prends une photo ou pose ta question : l’assistant t’explique la méthode étape par étape, en français clair ou en wolof.'
  },
  {
    icon: 'shield',
    iconTone: 'success',
    badge: '< 5 Mo · Zéro pub',
    badgeTone: 'success',
    title: 'Ultra-léger, hors-ligne & Suivi Parent',
    description:
      'Moins de 5 Mo sur le téléphone, zéro publicité et révisions accessibles sans connexion. Chaque dimanche, un bilan clair est partageable avec les parents sur WhatsApp.'
  }
];

const STEP_ITEMS = [
  {
    stepLabel: 'Étape 1',
    badgeTone: 'coral',
    title: 'Choisis ta classe',
    description:
      'Sélectionne ton niveau de la 6ème à la Terminale (S1, S2, L1, L2 ou G), sans inscription obligatoire pour découvrir les premiers cours.'
  },
  {
    stepLabel: 'Étape 2',
    badgeTone: 'gold',
    title: 'Révise, traite tes TD et teste-toi',
    description:
      'Lis la fiche de cours, cherche l’exercice avant de déverrouiller le corrigé, puis valide tes connaissances avec un quiz chronométré.'
  },
  {
    stepLabel: 'Étape 3',
    badgeTone: 'success',
    title: 'Progresse jusqu’au BFEM ou au BAC',
    description:
      'Suis ta jauge XP chaque jour, rattrape tes chapitres faibles avec l’Assistant IA et partage ton bilan hebdomadaire avec tes parents.'
  }
];

const TESTIMONIAL_ITEMS = [
  {
    quote:
      '« Avant, je cherchais des exercices de maths sur des groupes WhatsApp sans jamais avoir la correction complète. Avec les TD verrouillés de Daraji, j’ai gagné 3 points de moyenne avant le BFEM. »',
    initials: 'AD',
    avatarTone: 'coral',
    name: 'Awa Diop',
    role: 'Élève en 3ème · Dakar'
  },
  {
    quote:
      '« L’appli pèse moins de 5 Mo et fonctionne dans le bus sans connexion. L’Assistant IA m’a débloqué en physique nucléaire avec des explications simples en français et en wolof. »',
    initials: 'MF',
    avatarTone: 'navy',
    name: 'Moussa Fall',
    role: 'Terminale S2 · Thiès'
  },
  {
    quote:
      '« Ce qui me rassure, c’est qu’il n’y a aucune publicité et que je reçois le bilan de révision de mon fils chaque dimanche sur WhatsApp. Et le paiement par Wave est transparent, sans prélèvement caché. »',
    initials: 'MN',
    avatarTone: 'gold',
    name: 'Mme Ndiaye',
    role: 'Parent d’élève · Saint-Louis'
  }
];

export function renderLandingView(store) {
  const { profile } = store.getState();
  const activeClassId = profile?.classId || '3eme';
  const passActive = isAdminBypassActive() || isCloudPassActive();

  return `
    <div class="landing-page" id="landing-page">
      <!-- HERO SECTION -->
      <section class="landing-hero">
        <div class="landing-container landing-hero-grid">
          <div class="landing-hero-copy">
            <span class="landing-status-pill" role="status">
              <span class="landing-status-dot" aria-hidden="true"></span>
              <span>Collège &amp; Lycée · Sénégal · Programme officiel</span>
            </span>

            <h1 class="landing-h1">
              <span class="landing-h1__light">Réussis ton</span>
              <span class="landing-h1__accent">BFEM et ton BAC</span>
              <span class="landing-h1__strong">sans te perdre dans tes révisions</span>
            </h1>

            <p class="landing-hero-sub">
              Cours clairs conformes au programme du Sénégal, TD à corrigés verrouillés, quiz interactifs et assistant IA — même hors connexion et sans publicité.
            </p>

            <ul class="landing-check-list" aria-label="Points forts Daraji">
              <li class="landing-check-item">
                <span class="landing-check-box" aria-hidden="true">${renderIcon('check', { size: 15 })}</span>
                <span><strong>6ème à Terminale</strong> (séries S1, S2, L1, L2, G)</span>
              </li>
              <li class="landing-check-item">
                <span class="landing-check-box" aria-hidden="true">${renderIcon('check', { size: 15 })}</span>
                <span><strong>&lt; 5 Mo hors-ligne</strong> · zéro pub · suivi parent WhatsApp</span>
              </li>
            </ul>

            <div class="landing-hero-ctas">
              ${renderLandingButton({
                id: 'landing-hero-primary-cta',
                label: 'Commencer gratuitement',
                href: '#/explorer',
                variant: 'hero-cta',
                iconRight: 'arrowRight'
              })}
              ${renderLandingButton({
                id: 'landing-hero-preview-cta',
                label: 'Voir un aperçu de cours',
                variant: 'secondary',
                iconLeft: 'play',
                dataAttrs: { 'open-landing-preview': '1' }
              })}
            </div>
          </div>

          ${renderHeroMockupCard()}
        </div>
      </section>

      <!-- SECTION PROBLÈME -->
      <section id="bloc-faq" class="landing-section landing-section--sand">
        <div class="landing-container">
          <div class="landing-section-head">
            <h2 class="landing-h2">Pourquoi réviser seul reste un casse-tête pour les élèves et les parents</h2>
            <p class="landing-lead">
              La bonne volonté ne suffit pas quand les supports manquent ou que le téléphone sature au premier chapitre.
            </p>
          </div>

          <div class="landing-grid-3">
            ${PROBLEM_ITEMS.map((item) => renderProblemCard(item)).join('')}
          </div>
        </div>
      </section>

      <!-- SECTION FONCTIONNALITÉS -->
      <section id="fonctionnalites" class="landing-section">
        <div class="landing-container">
          <div class="landing-section-head--row">
            <div class="landing-section-head">
              <h2 class="landing-h2">Tout ce qu’il faut pour progresser avec méthode</h2>
              <p class="landing-lead">
                Conçu autour de la pédagogie sénégalaise : comprendre le cours, chercher l’exercice, puis vérifier.
              </p>
            </div>
            <button type="button" class="landing-inline-link" data-open-landing-preview="1">
              <span>Essayer un chapitre gratuit</span>
              ${renderIcon('arrowRight', { size: 17 })}
            </button>
          </div>

          <div class="landing-grid-2">
            ${FEATURE_ITEMS.map((item) => renderFeatureCard(item)).join('')}
          </div>
        </div>
      </section>

      <!-- SECTION COMMENT ÇA MARCHE -->
      <section id="methode" class="landing-section landing-section--navy">
        <div class="landing-container">
          <div class="landing-section-head">
            <h2 class="landing-h2 landing-h2--on-dark">Comment ça marche en 3 étapes simples</h2>
            <p class="landing-lead landing-lead--on-dark">
              Pas de configuration compliquée : tu ouvres Daraji et tu commences à réviser en moins d’une minute.
            </p>
          </div>

          <div class="landing-grid-3">
            ${STEP_ITEMS.map((item) => renderStepCard(item)).join('')}
          </div>
        </div>
      </section>

      <!-- SECTION TÉMOIGNAGES -->
      <section id="temoignages" class="landing-section landing-section--sand">
        <div class="landing-container">
          <div class="landing-section-head">
            <h2 class="landing-h2">Adopté par les élèves et rassurant pour les parents</h2>
            <p class="landing-lead">
              De Dakar à Saint-Louis en passant par Thiès, des milliers d’élèves révisent chaque soir avec Daraji.
            </p>
          </div>

          <div class="landing-grid-3">
            ${TESTIMONIAL_ITEMS.map((item) => renderTestimonialCard(item)).join('')}
          </div>
        </div>
      </section>

      <!-- SECTION TARIFICATION (FCFA · Wave & Orange Money) -->
      <section id="bloc-tarifs" class="landing-section" tabindex="-1">
        <div class="landing-container">
          <div class="landing-section-head landing-section-head--center">
            <h2 class="landing-h2">Des tarifs simples en FCFA, sans engagement</h2>
            <p class="landing-lead">
              Paye facilement par <strong>Wave</strong> ou <strong>Orange Money</strong>, sans renouvellement automatique.
            </p>
          </div>

          <div class="landing-grid-3">
            ${renderPricingCard({
              title: 'Gratuit',
              subtitle: 'Pour découvrir Daraji à ton rythme',
              price: '0 FCFA',
              features: [
                'Accès aux cours essentiels (6ème → Terminale)',
                'Fiches mémo de révision',
                '1 quiz rapide par chapitre',
                'Mode hors-ligne limité'
              ],
              ctaLabel: 'Commencer gratuitement',
              ctaHref: `#/classe/${activeClassId}`,
              ctaVariant: 'outline'
            })}

            ${renderPricingCard({
              title: 'Pass Daraji — Mensuel',
              subtitle: 'Tout le programme débloqué mois par mois',
              price: '2 000 FCFA',
              period: '/ mois',
              badge: passActive ? 'Pass actif' : 'Recommandé BFEM & BAC',
              badgeTone: passActive ? 'success' : 'coral',
              featured: true,
              features: [
                'Tous les TD et exercices corrigés',
                'Quiz complets illimités & annales 2020–2025',
                'Assistant IA d’étude (français & wolof)',
                'Téléchargement hors-ligne illimité',
                'Suivi parent hebdomadaire sur WhatsApp'
              ],
              ctaLabel: passActive ? 'Accéder à mes cours' : 'Activer le Pass Mensuel',
              ctaHref: passActive ? '#/explorer' : '',
              ctaVariant: 'primary',
              ctaDataAttrs: passActive ? {} : { 'landing-pass-plan': 'monthly', 'landing-pass-provider': 'wave' }
            })}

            ${renderPricingCard({
              title: 'Pass Daraji — Annuel',
              subtitle: 'Toute l’année scolaire en une seule fois',
              price: '15 000 FCFA',
              period: '/ an',
              badge: 'Économise 37 %',
              badgeTone: 'success',
              features: [
                'Tout le Pass Daraji pour toute l’année',
                'Accès prioritaire aux examens blancs',
                'Sans renouvellement automatique'
              ],
              ctaLabel: passActive ? 'Accéder à mes cours' : 'Choisir le Pass Annuel',
              ctaHref: passActive ? '#/explorer' : '',
              ctaVariant: 'outline',
              ctaDataAttrs: passActive ? {} : { 'landing-pass-plan': 'annual', 'landing-pass-provider': 'wave' }
            })}
          </div>

          <div class="landing-payment-strip">
            <span>Paiements locaux 100 % sécurisés, <strong>sans renouvellement automatique</strong> :</span>
            <div class="landing-payment-badges">
              <button type="button" class="landing-pay-chip" data-landing-pass-plan="monthly" data-landing-pass-provider="wave">
                <span class="landing-pay-dot landing-pay-dot--wave" aria-hidden="true"></span>
                <span>Wave</span>
              </button>
              <button type="button" class="landing-pay-chip" data-landing-pass-plan="monthly" data-landing-pass-provider="orange_money">
                <span class="landing-pay-dot landing-pay-dot--om" aria-hidden="true"></span>
                <span>Orange Money</span>
              </button>
            </div>
          </div>

          <p id="landing-pay-feedback" class="landing-pay-feedback" hidden></p>
        </div>
      </section>

      <!-- SECTION CTA FINAL -->
      <section class="landing-section">
        <div class="landing-container">
          <div class="landing-cta-banner">
            <h2 class="landing-h2 landing-h2--on-dark">Prêt à faire passer ta moyenne au niveau supérieur ?</h2>
            <p class="landing-cta-banner__sub">Gratuit pour commencer · Zéro pub · Conçu pour le Sénégal</p>
            ${renderLandingButton({
              label: 'Explorer tous les cours gratuitement',
              href: '#/explorer',
              variant: 'hero-cta',
              iconRight: 'arrowRight'
            })}
          </div>
        </div>
      </section>

      ${renderPreviewQuizModal()}
    </div>
  `;
}

export function bindLandingView(container) {
  bindLandingButtons(container);
  bindHeroMockupCard(container);
  bindPreviewQuizModal(container);

  const feedbackEl = container.querySelector('#landing-pay-feedback');
  container.querySelectorAll('[data-landing-pass-plan]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const planKey = btn.dataset.landingPassPlan || 'monthly';
      const providerKey = btn.dataset.landingPassProvider || 'wave';
      const providerLabel = providerKey === 'orange_money' ? 'Orange Money' : 'Wave';

      if (!getCurrentUser()) {
        openAuthModal({
          requiredForPass: true,
          title: `Connecte-toi pour activer le Pass Daraji (${providerLabel})`,
          subtitle:
            'Ta connexion lie ton paiement Wave / Orange Money à ton compte afin que tu retrouves ton Pass sur tous tes téléphones.',
          onSuccess: () => btn.click()
        });
        return;
      }

      if (feedbackEl) {
        feedbackEl.hidden = false;
        feedbackEl.textContent = `Préparation du paiement ${providerLabel}...`;
      }

      try {
        const token = await getAccessToken();
        const headers = { 'Content-Type': 'application/json' };
        if (token) headers.Authorization = `Bearer ${token}`;
        const res = await fetch('/api/payment-checkout', {
          method: 'POST',
          headers,
          body: JSON.stringify({ provider: providerKey, plan: planKey })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.mode === 'live' && data.checkoutUrl) {
            window.location.href = data.checkoutUrl;
            return;
          }
          if (feedbackEl && data.message) {
            feedbackEl.textContent = data.message;
            return;
          }
        }
      } catch {
        // Fallback hors ligne / local
      }

      if (feedbackEl) {
        feedbackEl.textContent = `Demande ${providerLabel} prête : l’activation en direct s’effectue dès que le marchand ${providerLabel} est configuré sur Vercel.`;
      }
    });
  });

  // Scroll reveal fluide (respecte prefers-reduced-motion)
  if (
    typeof window !== 'undefined' &&
    !window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches &&
    'IntersectionObserver' in window &&
    Element.prototype.animate
  ) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.animate(
              [
                { opacity: 0.35, transform: 'translateY(14px)' },
                { opacity: 1, transform: 'translateY(0)' }
              ],
              { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'both' }
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    container.querySelectorAll('.landing-reveal').forEach((el) => observer.observe(el));
  }
}
