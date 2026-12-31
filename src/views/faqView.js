import { CONTACT_EMAIL } from '../lib/siteContact.js';
import { fetchPassPlans } from '../lib/cloud.js';

/** Rubriques des filtres (« Toutes » n'est pas une rubrique : elle montre tout). */
const FILTERS = [
  { id: 'all', label: 'Toutes' },
  { id: 'cours', label: 'Cours' },
  { id: 'pass', label: 'Pass et paiement' },
  { id: 'site', label: 'Utiliser le site' }
];

/** Durées proposées : l'année scolaire n'est citée que si le serveur la vend (voir bindFaqView). */
const DURATIONS_WITHOUT_ANNUAL = 'mois ou trimestre';
const DURATIONS_WITH_ANNUAL = 'mois, trimestre ou année scolaire';

const ITEMS = [
  {
    cat: 'cours',
    open: true,
    q: 'Quelles classes sont couvertes sur DaradjiSN ?',
    a: 'DaradjiSN couvre le collège et le lycée au Sénégal, de la 6ème à la Terminale (6ème, 5ème, 4ème, 3ème, Seconde, Première et Terminale).'
  },
  {
    cat: 'cours',
    q: 'Tous les cours et exercices sont-ils déjà disponibles ?',
    a: 'Non : les leçons, exercices corrigés et quiz sont intégrés et vérifiés progressivement. Tu peux consulter l’état d’avancement réel par classe et par matière dans la rubrique « <a href="#/suivi">Suivi &amp; Sources</a> ».'
  },
  {
    cat: 'site',
    q: 'Comment naviguer facilement sur ordinateur et sur téléphone ?',
    a: 'Depuis l’accueil, clique sur « Choisir une classe », utilise la barre de recherche en haut de l’écran ou sers-toi de la barre de navigation rapide en bas sur téléphone (Ma classe, Annales, Ressources, Assistant, Compte).'
  },
  {
    cat: 'pass',
    q: 'Qu’est-ce qui est gratuit, et qu’est-ce que le Pass débloque ?',
    a: 'Les cours, les fiches mémo et un quiz par chapitre sont gratuits. Le Pass Daradji débloque les TD corrigés, les corrigés des annales BFEM et BAC qui en ont un, et l’Assistant illimité.'
  },
  {
    cat: 'pass',
    q: 'Comment payer, et serai-je prélevé automatiquement ?',
    a: `Tu choisis la durée (<span data-faq-durations>${DURATIONS_WITHOUT_ANNUAL}</span>), tu paies par Wave ou Orange Money, et rien n’est prélevé automatiquement. Les prix à jour sont sur la page <a href="#/tarifs">Tarifs</a>.`
  },
  {
    cat: 'site',
    q: 'Comment contacter DaradjiSN ?',
    a: `Écris-nous à <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> : question sur ton compte, ton paiement ou un contenu.`
  }
];

/** Page publique « Questions fréquentes » (#/faq). */
export function renderFaqView() {
  return `
    <div class="fq-page" id="bloc-faq" tabindex="-1">
      <section class="fq-hero" aria-labelledby="fq-title">
        <div class="container fq-hero-inner">
          <h1 id="fq-title">Comment pouvons-nous <span class="fq-accent">t’aider ?</span></h1>
          <p>Cours, Pass, paiement : les réponses essentielles.</p>
          <form class="fq-search" role="search" id="fq-search-form" autocomplete="off">
            <label for="fq-search-input" class="sr-only">Rechercher dans la FAQ</label>
            <input id="fq-search-input" class="fq-search-input" type="search" placeholder="Ex. : Wave, classes, contact" />
          </form>
        </div>
      </section>

      <section class="fq-body">
        <div class="container">
          <div class="fq-filters" role="group" aria-label="Filtrer les questions">
            ${FILTERS.map(
              (f, i) =>
                `<button type="button" class="fq-chip${i === 0 ? ' is-active' : ''}" data-faq-filter="${f.id}" aria-pressed="${i === 0}">${f.label}</button>`
            ).join('')}
          </div>

          <div class="fq-layout">
            <div class="fq-main">
              <p class="fq-status sr-only" id="fq-status" role="status" aria-live="polite"></p>
              <div class="fq-list" id="fq-list">
                ${ITEMS.map(
                  (it) => `
                <details class="fq-item" data-cat="${it.cat}"${it.open ? ' open' : ''}>
                  <summary>${it.q}</summary>
                  <div class="fq-answer"><p>${it.a}</p></div>
                </details>`
                ).join('')}
              </div>
              <p class="fq-empty" id="fq-empty" hidden>Aucune question ne correspond. Essaie un autre mot, ou écris-nous : <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>
            </div>

            <aside class="fq-aside" aria-label="Aide complémentaire">
              <div class="fq-card fq-card--contact">
                <h2>Tu n’as pas trouvé ?</h2>
                <p>Question sur ton compte, ton paiement ou un contenu : écris-nous.</p>
                <a class="fq-mail-btn" href="mailto:${CONTACT_EMAIL}">Envoyer un e-mail</a>
                <span class="fq-mail-addr">${CONTACT_EMAIL}</span>
              </div>
              <div class="fq-card fq-card--prices">
                <h2>Voir les prix</h2>
                <p>Les tarifs à jour sont sur la page Tarifs.</p>
                <a class="fq-link" href="#/tarifs">Ouvrir les tarifs</a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  `;
}

/** « Été » et « ete » se valent : minuscules, sans accents ni ligatures. */
export function normalizeFaqText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .toLowerCase()
    .trim();
}

export function bindFaqView(container) {
  const root = container.querySelector('#bloc-faq');
  if (!root) return;
  const input = root.querySelector('#fq-search-input');
  const chips = [...root.querySelectorAll('[data-faq-filter]')];
  const items = [...root.querySelectorAll('.fq-item')];
  const empty = root.querySelector('#fq-empty');
  const status = root.querySelector('#fq-status');
  const haystacks = items.map((el) => normalizeFaqText(el.textContent));
  let filter = 'all';

  const apply = () => {
    const words = normalizeFaqText(input?.value).split(/\s+/).filter(Boolean);
    let shown = 0;
    items.forEach((el, i) => {
      const okCat = filter === 'all' || el.dataset.cat === filter;
      const okText = words.every((w) => haystacks[i].includes(w));
      const visible = okCat && okText;
      el.hidden = !visible;
      if (visible) shown += 1;
    });
    if (empty) empty.hidden = shown > 0;
    if (status) status.textContent = shown === 0 ? 'Aucune question trouvée.' : `${shown} question${shown > 1 ? 's' : ''} affichée${shown > 1 ? 's' : ''}.`;
  };

  input?.addEventListener('input', apply);
  root.querySelector('#fq-search-form')?.addEventListener('submit', (e) => e.preventDefault());
  chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      filter = chip.dataset.faqFilter;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      apply();
    })
  );

  // L'année scolaire n'est citée que si le serveur la propose (comme sur la page Tarifs).
  const spans = [...root.querySelectorAll('[data-faq-durations]')];
  fetchPassPlans()
    .then((plans) => {
      const annual = Array.isArray(plans) && plans.some((p) => p?.id === 'ANNUAL');
      spans.forEach((s) => {
        s.textContent = annual ? DURATIONS_WITH_ANNUAL : DURATIONS_WITHOUT_ANNUAL;
      });
      haystacks.splice(0, haystacks.length, ...items.map((el) => normalizeFaqText(el.textContent)));
    })
    .catch(() => {});
}
