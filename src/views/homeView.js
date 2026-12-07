import { HOME_RESOURCE_HUBS } from '../data/curriculum.js';
import { renderIcon } from '../components/icons.js';
import { escapeHtml } from '../utils/dom.js';

export function renderHomeView(store) {
  const state = store.getState();
  const { classes, subjects, featured, offlineIds } = state;

  return `
    <section class="hero-section">
      <div class="container">
        <div class="hero-card">
          <div class="stack-md">
            <div class="cluster">
              <span class="badge badge-violet">Collège et Lycée · Sénégal</span>
              <span class="badge badge-coral">Service éducatif payant · Tarifs à définir</span>
            </div>
            <h1>Daraji : révise tes cours et progresse à ton rythme</h1>
            <p class="hero-subtitle">
              Retrouve tes leçons de la 6ème à la Terminale, des exercices corrigés étape par étape et des quiz d’entraînement dans un espace clair, adapté au mobile et enrichi progressivement.
            </p>
            <div class="hero-actions">
              <a href="#choisis-ta-classe" class="btn btn-primary" id="cta-choose-class">Choisir une classe</a>
              <a href="#bloc-parcours" class="btn btn-outline" id="cta-discover-journey">Découvrir le parcours</a>
            </div>
          </div>

          <div class="hero-media">
            <img
              src="./assets/images/hero-students.jpg"
              alt="Deux élèves sénégalais souriants révisant ensemble avec des cahiers, une règle et une tablette"
              width="800"
              height="600"
            />
            <div class="hero-media-caption">
              <span>Aperçu · 3ème Maths : Racine carrée (14 exercices corrigés)</span>
              <a href="#/lecon/3eme-maths-01-racine-carree" class="btn btn-primary btn-sm">Ouvrir la leçon</a>
            </div>
          </div>
        </div>

        <div class="stats-strip" aria-label="Repères de la plateforme">
          <div class="stat-card">
            <div class="stat-icon" aria-hidden="true">${renderIcon('school', { size: 22 })}</div>
            <div>
              <div class="stat-value">${classes.length} classes</div>
              <div class="stat-label">De la 6ème à la Terminale</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" aria-hidden="true">${renderIcon('books', { size: 22 })}</div>
            <div>
              <div class="stat-value">${subjects.length} matières</div>
              <div class="stat-label">Cours intégrés progressivement</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" aria-hidden="true">${renderIcon('wifi', { size: 22 })}</div>
            <div>
              <div class="stat-value">Lecture hors ligne</div>
              <div class="stat-label">${offlineIds.length} ressource${offlineIds.length > 1 ? 's' : ''} enregistrée${offlineIds.length > 1 ? 's' : ''}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="home-ticker" role="region" aria-label="Parcours et fonctionnalités Daraji">
      <div class="ticker-viewport" tabindex="0">
        <div class="ticker-track">
          <ul class="ticker-group">
            <li class="ticker-item">Choisis ta classe</li>
            <li class="ticker-sep" aria-hidden="true">·</li>
            <li class="ticker-item">Retrouve tes matières</li>
            <li class="ticker-sep" aria-hidden="true">·</li>
            <li class="ticker-item">Avance leçon par leçon</li>
            <li class="ticker-sep" aria-hidden="true">·</li>
            <li class="ticker-item">Entraîne-toi avec des exercices corrigés</li>
            <li class="ticker-sep" aria-hidden="true">·</li>
            <li class="ticker-item">Vérifie avec les quiz</li>
            <li class="ticker-sep" aria-hidden="true">·</li>
            <li class="ticker-item">Révise même hors connexion</li>
            <li class="ticker-sep" aria-hidden="true">·</li>
          </ul>
          <ul class="ticker-group" aria-hidden="true">
            <li class="ticker-item">Choisis ta classe</li>
            <li class="ticker-sep">·</li>
            <li class="ticker-item">Retrouve tes matières</li>
            <li class="ticker-sep">·</li>
            <li class="ticker-item">Avance leçon par leçon</li>
            <li class="ticker-sep">·</li>
            <li class="ticker-item">Entraîne-toi avec des exercices corrigés</li>
            <li class="ticker-sep">·</li>
            <li class="ticker-item">Vérifie avec les quiz</li>
            <li class="ticker-sep">·</li>
            <li class="ticker-item">Révise même hors connexion</li>
            <li class="ticker-sep">·</li>
          </ul>
        </div>
      </div>
    </div>

    <section class="section" id="bloc-parcours" tabindex="-1" style="background:var(--bg-lavender-soft);border-block:1px solid var(--indigo-100);">
      <div class="container">
        <div class="section-header section-header-row">
          <div>
            <h2>Ton parcours en 3 étapes</h2>
            <p class="muted">Une méthode simple pour réviser sans te perdre. Les contenus sont ajoutés et vérifiés progressivement.</p>
          </div>
          <a href="#/suivi" class="btn btn-soft btn-sm">Voir l’avancement des cours</a>
        </div>

        <div class="grid grid-3 journey-grid">
          <article class="card journey-step">
            <span class="journey-step-num" aria-hidden="true">1</span>
            <h3>Choisir sa classe et sa matière</h3>
            <p class="muted">Sélectionne ton niveau (de la 6ème à la Terminale) puis la matière que tu veux réviser.</p>
          </article>

          <article class="card journey-step">
            <span class="journey-step-num" aria-hidden="true">2</span>
            <h3>Comprendre la leçon</h3>
            <p class="muted">Lis l’essentiel du cours, les formules clés et les méthodes expliquées étape par étape.</p>
          </article>

          <article class="card journey-step">
            <span class="journey-step-num" aria-hidden="true">3</span>
            <h3>S’entraîner</h3>
            <p class="muted">Vérifie ta compréhension avec le quiz rapide et les exercices corrigés détaillés.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section" id="choisis-ta-classe" tabindex="-1">
      <div class="container">
        <div class="section-header section-header-row">
          <div>
            <h2>Choisis ta classe</h2>
            <p class="muted">Accède aux matières et aux ressources disponibles pour ton niveau.</p>
          </div>
          <a href="#/classe/3eme" class="btn btn-soft btn-sm">Ouvrir la classe de 3ème</a>
        </div>

        <div class="grid grid-4">
          ${classes
            .map((cls) => {
              const stats = store.getProgressStats(cls.id);
              return `
                <article class="card card-interactive class-card">
                  <div class="stack-sm">
                    <div class="class-badge-row">
                      <span class="class-level-pill">${escapeHtml(cls.name)}</span>
                      <span class="badge ${cls.cycle === 'Collège' ? 'badge-violet' : 'badge-coral'}">${escapeHtml(cls.cycle)}</span>
                    </div>
                    <span class="muted" style="font-size:0.8rem;font-weight:700;">${escapeHtml(cls.badge)}</span>
                    <p style="font-size:0.92rem;color:var(--indigo-700);">${escapeHtml(cls.description)}</p>
                  </div>
                  <div class="stack-sm" style="margin-top:0.4rem;">
                    <div class="cluster" style="justify-content:space-between;font-size:0.82rem;">
                      <span class="muted">${cls.subjects.length} matières</span>
                      <span class="muted">${stats.total} ressource${stats.total > 1 ? 's' : ''}</span>
                    </div>
                    <a href="#/classe/${encodeURIComponent(cls.id)}" class="btn btn-primary" aria-label="Voir les matières de ${escapeHtml(cls.name)}">
                      Voir les matières
                    </a>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      </div>
    </section>

    <section class="section" id="bloc-ressources" style="background:var(--bg-lavender-soft);border-block:1px solid var(--indigo-100);">
      <div class="container">
        <div class="section-header">
          <h2>Ressources pour réviser efficacement</h2>
          <p class="muted">Accède directement aux cours, exercices corrigés, quiz et fiches pratiques.</p>
        </div>

        <div class="grid grid-3">
          ${HOME_RESOURCE_HUBS.map((hub) => {
            const [kind, val] = hub.filterType.split(':');
            const href =
              kind === 'route'
                ? `#/${encodeURIComponent(val)}`
                : kind === 'category'
                ? `#/recherche?cat=${encodeURIComponent(val)}`
                : `#/recherche?tag=${encodeURIComponent(val)}`;
            return `
              <a href="${href}" class="card card-interactive resource-tile" style="text-decoration:none;">
                <div class="resource-icon-box" aria-hidden="true">${renderIcon(hub.iconKey, { size: 22 })}</div>
                <div class="stack-sm">
                  <h3 style="font-size:1.05rem;">${escapeHtml(hub.title)}</h3>
                  <p style="font-size:0.9rem;color:var(--indigo-700);">${escapeHtml(hub.description)}</p>
                </div>
              </a>
            `;
          }).join('')}
        </div>
      </div>
    </section>

    <section class="section" id="bloc-tarifs" tabindex="-1">
      <div class="container">
        <div class="section-header">
          <div class="cluster">
            <span class="badge badge-coral">Service payant</span>
            <span class="badge badge-indigo">Tarifs en cours de finalisation</span>
          </div>
          <h2>Tarifs et accès à Daraji</h2>
          <p class="muted">Daraji est un service éducatif payant. Les formules exactes et leurs montants seront publiés dès leur validation définitive.</p>
        </div>

        <article class="card pricing-card">
          <div class="pricing-card-header">
            <div class="stack-sm">
              <h3>Accès complet Daraji</h3>
              <p class="muted">Formule(s) officielle(s) en préparation pour les élèves du collège et du lycée.</p>
            </div>
            <div class="pricing-price-box">
              <span class="pricing-amount">À renseigner</span>
              <span class="muted" style="font-size:0.85rem;">Durée : à renseigner</span>
            </div>
          </div>

          <div class="pricing-meta-grid">
            <div class="pricing-meta-item">
              <strong>Prix et durée</strong>
              <span>À renseigner (aucun montant ni abonnement définitif arrêté pour l’instant).</span>
            </div>
            <div class="pricing-meta-item">
              <strong>Contenus inclus</strong>
              <span>Leçons progressives, exercices corrigés étape par étape, quiz et fiches mémo (périmètre exact à confirmer).</span>
            </div>
            <div class="pricing-meta-item">
              <strong>Modalités de paiement</strong>
              <span>À renseigner (aucune transaction simulée tant que les comptes de paiement ne sont pas configurés).</span>
            </div>
          </div>

          <div class="cluster" style="margin-top:0.5rem;">
            <a href="#choisis-ta-classe" class="btn btn-primary" data-scroll-target="choisis-ta-classe">Choisir une classe</a>
            <a href="#bloc-faq" class="btn btn-outline" data-scroll-target="bloc-faq">Lire les questions fréquentes</a>
          </div>
        </article>
      </div>
    </section>

    <section class="section" id="bloc-faq" tabindex="-1" style="background:var(--bg-lavender-soft);border-block:1px solid var(--indigo-100);">
      <div class="container">
        <div class="section-header">
          <h2>Questions fréquentes (FAQ)</h2>
          <p class="muted">Les réponses essentielles sur les classes couvertes, la disponibilité des cours, la navigation et les tarifs.</p>
        </div>

        <div class="faq-list">
          <details class="card faq-item" open>
            <summary>Quelles classes sont couvertes sur Daraji ?</summary>
            <p class="muted">Daraji couvre le collège et le lycée au Sénégal, de la 6ème à la Terminale (6ème, 5ème, 4ème, 3ème, Seconde, Première et Terminale).</p>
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
            <summary>Comment fonctionnent les tarifs de Daraji ?</summary>
            <p class="muted">Daraji est un service payant. Les montants, durées et formules d’abonnement n’ont pas encore été arrêtés : ils sont affichés comme « Tarif à définir » en attendant leur confirmation officielle.</p>
          </details>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header section-header-row">
          <div>
            <h2>À la une</h2>
            <p class="muted">Sélection de leçons et d’exercices disponibles dans le prototype.</p>
          </div>
          <a href="#/admin" class="btn btn-outline btn-sm">Gérer « À la une » (Admin)</a>
        </div>

        <div class="grid grid-3">
          ${featured
            .map(
              (item) => `
              <article class="card card-interactive">
                <div class="featured-media">
                  <img src="${escapeHtml(item.image || './assets/images/exam-prep.jpg')}" alt="${escapeHtml(item.imageAlt || item.title)}" loading="lazy" />
                </div>
                <div class="cluster">
                  <span class="badge badge-violet">${escapeHtml(item.tag)}</span>
                </div>
                <h3>${escapeHtml(item.title)}</h3>
                <p style="font-size:0.92rem;color:var(--indigo-700);flex:1;">${escapeHtml(item.description)}</p>
                <a href="#/lecon/${encodeURIComponent(item.lessonId)}" class="btn btn-indigo">Ouvrir la ressource</a>
              </article>
            `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function bindHomeEvents(container) {
  const scrollButtons = [
    { trigger: '#cta-choose-class', target: '#choisis-ta-classe' },
    { trigger: '#cta-discover-journey', target: '#bloc-parcours' }
  ];

  scrollButtons.forEach(({ trigger, target }) => {
    const btn = container.querySelector(trigger);
    const el = container.querySelector(target);
    if (btn && el) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.focus({ preventScroll: true });
      });
    }
  });

  container.querySelectorAll('[data-scroll-target]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = container.querySelector(`#${link.dataset.scrollTarget}`);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.focus({ preventScroll: true });
    });
  });
}
