const BENEFITS = [
  { title: 'Cours et TD', text: 'Le corrigé s’ouvre après ton essai.' },
  { title: 'Annales BFEM et BAC', text: 'Sujets officiels et d’entraînement.' },
  { title: 'Assistant Daradji', text: 'Une explication étape par étape quand tu bloques.' }
];

/** Les trois bénéfices (cible du lien « Fonctionnalités »). */
export function renderBenefitsSection() {
  return `
    <section id="fonctionnalites" class="ld-section">
      <div class="ld-container">
        <div class="ld-benefits">
          ${BENEFITS.map(
            (b) => `
            <article class="ld-benefit">
              <h3 class="ld-benefit-title">${b.title}</h3>
              <p class="ld-benefit-text">${b.text}</p>
            </article>`
          ).join('')}
        </div>
      </div>
    </section>
  `;
}
