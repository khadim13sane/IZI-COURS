import { renderSectionHeader } from './ui.js';
import { renderStepCard } from './cards.js';

const STEPS = [
  {
    stepLabel: 'Étape 1',
    badgeVariant: 'terracotta',
    title: 'Choisis ta classe',
    description:
      'Sélectionne ton niveau de la 6ème à la Terminale (S1, S2, L1, L2 ou G), sans inscription obligatoire pour découvrir les premiers cours.'
  },
  {
    stepLabel: 'Étape 2',
    badgeVariant: 'gold',
    title: 'Révise, traite tes TD et teste-toi',
    description:
      'Lis la fiche de cours, cherche l’exercice avant de déverrouiller le corrigé, puis valide tes connaissances avec un quiz chronométré.'
  },
  {
    stepLabel: 'Étape 3',
    badgeVariant: 'success',
    title: 'Progresse jusqu’au BFEM ou au BAC',
    description:
      'Suis ta jauge XP chaque jour, rattrape tes chapitres faibles avec l’Assistant IA et partage ton bilan hebdomadaire avec tes parents.'
  }
];

export function renderHowItWorksSection() {
  return `
    <section id="methode" class="ld-section ld-section--navy">
      <div class="ld-container">
        ${renderSectionHeader({
          title: 'Comment ça marche en 3 étapes simples',
          subtitle:
            'Pas de configuration compliquée : tu ouvres DaradjiSN et tu commences à réviser en moins d’une minute.',
          inverse: true
        })}
        <div class="ld-grid ld-grid--3">
          ${STEPS.map((s) => renderStepCard(s)).join('')}
        </div>
      </div>
    </section>
  `;
}
