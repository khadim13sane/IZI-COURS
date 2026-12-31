import { CONTACT_EMAIL } from '../lib/siteContact.js';

/** Page publique « Questions fréquentes » (#/faq). */
export function renderFaqView() {
  return `
    <section class="section" id="bloc-faq" tabindex="-1" style="background:var(--bg-lavender-soft);border-block:1px solid var(--indigo-100);">
      <div class="container">
        <div class="section-header">
          <h1>Questions fréquentes (FAQ)</h1>
          <p class="muted">Les réponses essentielles sur les classes couvertes, la disponibilité des cours, la navigation et les tarifs.</p>
        </div>

        <div class="faq-list">
          <details class="card faq-item" open>
            <summary>Quelles classes sont couvertes sur DaradjiSN ?</summary>
            <p class="muted">DaradjiSN couvre le collège et le lycée au Sénégal, de la 6ème à la Terminale (6ème, 5ème, 4ème, 3ème, Seconde, Première et Terminale).</p>
          </details>

          <details class="card faq-item">
            <summary>Tous les cours et exercices sont-ils déjà disponibles ?</summary>
            <p class="muted">Non : les leçons, exercices corrigés et quiz sont intégrés et vérifiés progressivement. Tu peux consulter l’état d’avancement réel par classe et par matière dans la rubrique « Suivi &amp; Sources ».</p>
          </details>

          <details class="card faq-item">
            <summary>Comment naviguer facilement sur ordinateur et sur téléphone ?</summary>
            <p class="muted">Depuis l’accueil, clique sur « Choisir une classe », utilise la barre de recherche en haut de l’écran ou sers-toi de la barre de navigation rapide en bas sur téléphone (Ma classe, Ressources, Tarifs, Compte).</p>
          </details>

          <details class="card faq-item">
            <summary>Comment fonctionnent les tarifs de DaradjiSN ?</summary>
            <p class="muted">Les cours, les fiches mémo et un quiz par chapitre sont gratuits. Le Pass Daradji débloque les TD corrigés, les corrigés des annales BFEM et BAC qui en ont un, et l’Assistant illimité. Tu choisis la durée (mois, trimestre ou, à la rentrée, année scolaire), tu paies par Wave ou Orange Money, et rien n’est prélevé automatiquement. Les prix à jour sont sur la page <a href="#/tarifs">Tarifs</a>.</p>
          </details>

          <details class="card faq-item">
            <summary>Comment contacter DaradjiSN ?</summary>
            <p class="muted">Écris-nous à <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> : question sur ton compte, ton paiement ou un contenu.</p>
          </details>
        </div>
      </div>
    </section>
  `;
}
