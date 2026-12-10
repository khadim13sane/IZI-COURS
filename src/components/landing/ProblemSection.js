import { escapeHtml } from '../../utils/dom.js';
import { renderLandingIcon, renderSectionHeader } from './ui.js';

const PROBLEMS = [
  {
    icon: 'bookX',
    iconTone: 'terracotta',
    badge: 'Organisation',
    title: 'Cahiers incomplets et annales éparpillées',
    description:
      'Entre les absences, les photocopies floues et les PDF sans corrigés clairs, l’élève perd un temps précieux à chercher quoi réviser.'
  },
  {
    icon: 'phoneOff',
    iconTone: 'navy',
    badge: 'Data & Pub',
    title: 'Applis de 300 Mo+ pleines de publicités',
    description:
      'Les plateformes étrangères vident le forfait data en quelques vidéos et distraient l’élève avec des bannières et notifications inutiles.'
  },
  {
    icon: 'helpCircle',
    iconTone: 'gold',
    badge: 'Aide le soir',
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

        <div class="ld-problem-carousel" id="ld-problem-carousel" aria-roledescription="carousel" aria-label="Défis de révision">
          <div class="ld-problem-stage">
            ${PROBLEMS.map((p, idx) => {
              const posClass = idx === 1 ? 'is-center' : idx === 0 ? 'is-left' : 'is-right';
              return `
                <article
                  class="ld-card ld-problem-card ${posClass}"
                  data-problem-idx="${idx}"
                  tabindex="0"
                >
                  <div class="ld-card-head">
                    <span class="ld-icon-box ld-icon-box--lg ld-icon-box--${escapeHtml(p.iconTone)}" aria-hidden="true">
                      ${renderLandingIcon(p.icon, 28)}
                    </span>
                    <span class="ld-badge ld-badge--terracotta-soft">${escapeHtml(p.badge)}</span>
                  </div>
                  <h3 class="ld-card-title">${escapeHtml(p.title)}</h3>
                  <p class="ld-card-body">${escapeHtml(p.description)}</p>
                </article>
              `;
            }).join('')}
          </div>

          <div class="ld-carousel-dots" role="tablist" aria-label="Choisir une carte">
            ${PROBLEMS.map(
              (p, idx) => `
                <button
                  type="button"
                  class="ld-carousel-dot ${idx === 1 ? 'is-active' : ''}"
                  data-problem-dot="${idx}"
                  aria-label="Afficher : ${escapeHtml(p.title)}"
                  aria-selected="${idx === 1 ? 'true' : 'false'}"
                ></button>
              `
            ).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function bindProblemSection(container) {
  const root = container.querySelector('#ld-problem-carousel');
  if (!root) return;

  const cards = [...root.querySelectorAll('[data-problem-idx]')];
  const dots = [...root.querySelectorAll('[data-problem-dot]')];
  if (cards.length !== 3) return;

  let activeIdx = 1;
  let paused = false;

  const applyPositions = (centerIndex) => {
    activeIdx = ((centerIndex % 3) + 3) % 3;
    const leftIdx = (activeIdx + 2) % 3;
    const rightIdx = (activeIdx + 1) % 3;

    cards.forEach((card, i) => {
      card.classList.remove('is-center', 'is-left', 'is-right');
      if (i === activeIdx) card.classList.add('is-center');
      else if (i === leftIdx) card.classList.add('is-left');
      else if (i === rightIdx) card.classList.add('is-right');
    });

    dots.forEach((dot, i) => {
      const isCur = i === activeIdx;
      dot.classList.toggle('is-active', isCur);
      dot.setAttribute('aria-selected', String(isCur));
    });
  };

  cards.forEach((card, i) => {
    card.addEventListener('click', () => applyPositions(i));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        applyPositions(i);
      }
    });
  });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => applyPositions(i));
  });

  root.addEventListener('mouseenter', () => {
    paused = true;
  });
  root.addEventListener('mouseleave', () => {
    paused = false;
  });

  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  if (typeof window !== 'undefined') {
    if (window.__ldProblemTimer) {
      window.clearInterval(window.__ldProblemTimer);
      window.__ldProblemTimer = null;
    }
    if (!reducedMotion) {
      window.__ldProblemTimer = window.setInterval(() => {
        if (!paused) {
          applyPositions(activeIdx + 1);
        }
      }, 3600);
    }
  }
}
