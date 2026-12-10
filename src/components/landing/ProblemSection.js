import { renderSectionHeader } from './ui.js';
import { renderFeatureCard } from './cards.js';

const PROBLEMS = [
  {
    icon: 'bookX',
    iconTone: 'terracotta-soft',
    title: 'Cahiers incomplets et annales éparpillées',
    description:
      'Entre les absences, les photocopies floues et les PDF sans corrigés clairs, l’élève perd un temps précieux à chercher quoi réviser.'
  },
  {
    icon: 'phoneOff',
    iconTone: 'terracotta-soft',
    title: 'Applis de 300 Mo+ pleines de publicités',
    description:
      'Les plateformes étrangères vident le forfait data en quelques vidéos et distraient l’élève avec des bannières et notifications inutiles.'
  },
  {
    icon: 'helpCircle',
    iconTone: 'terracotta-soft',
    title: 'Blocages le soir sans professeur',
    description:
      'À 21h devant un exercice de physique ou de maths, l’élève reste bloqué faute d’explication patiente, étape par étape.'
  }
];

export function renderProblemSection() {
  return `
    <section id="probleme" class="ld-section ld-section--alt">
      <div class="ld-container">
        ${renderSectionHeader({
          title: 'Pourquoi réviser seul reste un casse-tête pour les élèves et les parents',
          subtitle:
            'La bonne volonté ne suffit pas quand les supports manquent ou que le téléphone sature au premier chapitre.'
        })}
        <div class="ld-grid ld-grid--3">
          ${PROBLEMS.map((p) => renderFeatureCard({ ...p, variant: 'default' })).join('')}
        </div>
      </div>
    </section>
  `;
}
