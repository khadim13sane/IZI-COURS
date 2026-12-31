const STEPS = [
  {
    title: 'Crée ton compte.',
    text: 'Tu indiques ton prénom, ton nom, ton e-mail et un mot de passe d’au moins 10 caractères. Tu peux aussi continuer avec Google, quand cette option est proposée.'
  },
  {
    title: 'Saisis le code reçu par e-mail.',
    text: 'Un code de vérification est envoyé à ton adresse. Tu le saisis pour activer ton compte, et tu peux demander un nouveau code si besoin.'
  },
  {
    title: 'Retrouve DaradjiSN, connecté.',
    text: 'Tu reviens sur la page où tu étais, avec ton compte actif. Les cours, les fiches mémo et un quiz par chapitre sont gratuits. Le Pass n’est nécessaire que pour l’Assistant, les corrigés de TD et les annales (sujets et corrigés).'
  }
];

/** Les trois étapes de l'inscription (cible du lien « Comment s'inscrire »). */
export function renderHowToSignupSection() {
  return `
    <section id="comment-sinscrire" class="ld-section" aria-labelledby="ld-signup-title">
      <div class="ld-container">
        <div class="ld-section-header ld-section-header--center">
          <h2 id="ld-signup-title" class="ld-signup-title">Comment s’inscrire</h2>
          <p class="ld-benefit-text">Trois étapes, sans carte bancaire.</p>
        </div>
        <ol class="ld-benefits ld-signup-steps">
          ${STEPS.map(
            (s, i) => `
            <li class="ld-benefit ld-signup-step">
              <span class="ld-signup-num" aria-hidden="true">${i + 1}</span>
              <h3 class="ld-benefit-title">${s.title}</h3>
              <p class="ld-benefit-text">${s.text}</p>
            </li>`
          ).join('')}
        </ol>
      </div>
    </section>
  `;
}
