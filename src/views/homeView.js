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
              <span class="badge badge-violet">Ressources adaptées au programme sénégalais</span>
              <span class="badge badge-demo">Aperçu démo</span>
            </div>
            <h1>Tes cours et révisions au même endroit</h1>
            <p class="hero-subtitle">
              Daraji accompagne les élèves du collège et du lycée au Sénégal, de la 6ème à la Terminale :
              manuels clairs, exercices corrigés, quiz rapides et préparation ciblée au BFEM, au Baccalauréat et aux concours.
            </p>
            <div class="hero-actions">
              <a href="#choisis-ta-classe" class="btn btn-primary" id="cta-choose-class">Choisir ma classe</a>
              <a href="#/recherche?tag=bac" class="btn btn-coral">Voir les annales du Bac</a>
              <a href="#/recherche?cat=cours" class="btn btn-outline">Trouver un cours</a>
              <a href="#/classe/3eme" class="btn btn-soft">Préparer le BFEM</a>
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
              <span>Lot 1 (6ème · Maths) : Nombres décimaux arithmétiques</span>
              <a href="#/lecon/6eme-maths-01-nombres-decimaux" class="btn btn-primary btn-sm">Ouvrir</a>
            </div>
          </div>
        </div>

        <div class="stats-strip" aria-label="Indicateurs de la plateforme">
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
              <div class="stat-label">Adaptées à chaque niveau</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" aria-hidden="true">${renderIcon('wifi', { size: 22 })}</div>
            <div>
              <div class="stat-value">Accès hors connexion</div>
              <div class="stat-label">${offlineIds.length} ressource${offlineIds.length > 1 ? 's' : ''} prête${offlineIds.length > 1 ? 's' : ''} sans réseau</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="choisis-ta-classe" tabindex="-1">
      <div class="container">
        <div class="section-header section-header-row">
          <div>
            <h2>Choisis ta classe</h2>
            <p class="muted">Sélectionne ton niveau pour accéder aux matières, leçons et révisions correspondantes.</p>
          </div>
          <a href="#/classe/3eme" class="btn btn-soft btn-sm">Exemple complet : 3ème (BFEM)</a>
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
                      <span class="muted">${stats.total} fiche${stats.total > 1 ? 's' : ''} démo</span>
                    </div>
                    <a href="#/classe/${encodeURIComponent(cls.id)}" class="btn btn-primary" aria-label="Explorer la classe de ${escapeHtml(cls.name)}">
                      Explorer
                    </a>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      </div>
    </section>

    <section class="section" style="background:var(--bg-lavender-soft);border-block:1px solid var(--indigo-100);">
      <div class="container">
        <div class="section-header">
          <h2>Ressources pour réviser efficacement</h2>
          <p class="muted">Accède directement aux examens, quiz, exercices corrigés et guides pratiques.</p>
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

    <section class="section">
      <div class="container">
        <div class="section-header section-header-row">
          <div>
            <h2>À la une</h2>
            <p class="muted">Fiches, recueils d’exercices et guides de préparation (exemples fictifs de démonstration).</p>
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
                <a href="#/lecon/${encodeURIComponent(item.lessonId)}" class="btn btn-indigo">Consulter la ressource</a>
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
  const chooseBtn = container.querySelector('#cta-choose-class');
  const target = container.querySelector('#choisis-ta-classe');
  if (chooseBtn && target) {
    chooseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.focus({ preventScroll: true });
    });
  }
}
