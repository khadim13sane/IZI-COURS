import { renderSectionHeader } from './ui.js';
import { renderTestimonialCard } from './cards.js';

const TESTIMONIALS = [
  {
    quote:
      'Avant, je cherchais des exercices de maths sur des groupes WhatsApp sans jamais avoir la correction complète. Avec les TD verrouillés de DaradjiSN, j’ai gagné 3 points de moyenne avant le BFEM.',
    initials: 'AD',
    avatarTone: 'terracotta',
    name: 'Awa Diop',
    role: 'Élève en 3ème · Dakar'
  },
  {
    quote:
      'L’appli pèse moins de 5 Mo et fonctionne dans le bus sans connexion. L’Assistant IA m’a débloqué en physique nucléaire avec des explications simples en français et en wolof.',
    initials: 'MF',
    avatarTone: 'navy',
    name: 'Moussa Fall',
    role: 'Terminale S2 · Thiès'
  },
  {
    quote:
      'Ce qui me rassure, c’est qu’il n’y a aucune publicité et que je reçois le bilan de révision de mon fils chaque dimanche sur WhatsApp. Et le paiement par Wave est transparent, sans prélèvement caché.',
    initials: 'MN',
    avatarTone: 'gold',
    name: 'Mme Ndiaye',
    role: 'Parent d’élève · Saint-Louis'
  }
];

export function renderTestimonialsSection() {
  const primaryCards = TESTIMONIALS.map(
    (t) => `<div class="ld-marquee-item">${renderTestimonialCard(t)}</div>`
  ).join('');
  const clonedCards = TESTIMONIALS.map(
    (t) =>
      `<div class="ld-marquee-item ld-marquee-item--clone" aria-hidden="true">${renderTestimonialCard(t)}</div>`
  ).join('');

  return `
    <section id="temoignages" class="ld-section ld-section--alt">
      <div class="ld-container">
        ${renderSectionHeader({
          title: 'Adopté par les élèves et rassurant pour les parents',
          subtitle:
            'De Dakar à Saint-Louis en passant par Thiès, des milliers d’élèves révisent chaque soir avec DaradjiSN.'
        })}
        <div class="ld-marquee" aria-label="Témoignages élèves et parents">
          <div class="ld-marquee-track ld-marquee-track--slow">
            ${primaryCards}
            ${clonedCards}
          </div>
        </div>
      </div>
    </section>
  `;
}
