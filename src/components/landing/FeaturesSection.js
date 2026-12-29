import { renderLandingIcon, renderSectionHeader } from './ui.js';
import { renderFeatureCard } from './cards.js';

const FEATURES = [
  {
    icon: 'bookOpen',
    iconTone: 'navy',
    badge: 'Pédagogie active',
    badgeVariant: 'neutral',
    title: 'Cours & TD façon manuel scolaire',
    description:
      'Des leçons structurées conformes au programme officiel, accompagnées de Travaux Dirigés dont les corrigés restent verrouillés tant que l’élève n’a pas cherché.'
  },
  {
    icon: 'trophy',
    iconTone: 'terracotta',
    badge: '2020–2026',
    badgeVariant: 'terracotta-soft',
    title: 'Quiz interactifs & Annales BFEM / BAC',
    description:
      'Vérifie tes acquis en 5 minutes avec des corrections détaillées, entraîne-toi sur les sujets officiels en PDF (Bac 2023–2026) et sur des sujets d’entraînement signalés, et lance des défis à tes amis sur WhatsApp.'
  },
  {
    icon: 'bot',
    iconTone: 'gold',
    badge: 'Français & Wolof',
    badgeVariant: 'gold',
    title: 'Assistant Daradji (Coach IA)',
    description:
      'Bloqué sur un exercice ? Prends une photo ou pose ta question : l’assistant t’explique la méthode étape par étape, en français clair ou en wolof.'
  },
  {
    icon: 'shieldCheck',
    iconTone: 'success',
    badge: '< 5 Mo · Hors-ligne',
    badgeVariant: 'success',
    title: 'Ultra-léger, hors-ligne & Suivi Parent',
    description:
      'Moins de 5 Mo sur le téléphone, ultra-rapide en 3G et révisions accessibles sans connexion. Chaque dimanche, un bilan clair est partageable avec les parents sur WhatsApp.'
  }
];

export function renderFeaturesSection() {
  const actionBtn = `
    <button type="button" class="ld-btn-try-chapter" data-open-preview>
      <span>Essayer un chapitre gratuit</span>
      <span class="ld-btn-try-circle" aria-hidden="true">
        ${renderLandingIcon('arrowRight', 16, 'ld-btn-try-arrow')}
      </span>
    </button>
  `;

  return `
    <section id="fonctionnalites" class="ld-section">
      <div class="ld-container">
        ${renderSectionHeader({
          title: 'Tout ce qu’il faut pour progresser avec méthode',
          subtitle:
            'Conçu autour de la pédagogie sénégalaise : comprendre le cours, chercher l’exercice, puis vérifier.',
          actionHtml: actionBtn
        })}
        <div class="ld-grid ld-grid--2">
          ${FEATURES.map((f) => renderFeatureCard({ ...f, variant: 'elevated' })).join('')}
        </div>
      </div>
    </section>
  `;
}
