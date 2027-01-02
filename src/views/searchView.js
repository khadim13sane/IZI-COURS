import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { escapeHtml } from '../utils/dom.js';

export function renderSearchView(store, params = {}) {
  const { subjects } = store.getState();
  const classes = store.getVisibleClasses();
  const activeClass = store.getClassById(store.getState().profile?.classId) || classes[0];
  const categories = store.getCategories();

  const q = params.q || '';
  const classId = params.class || '';
  const subjectId = params.subject || '';
  const categoryId = params.cat || '';
  const tag = params.tag || '';

  const results = store.getLessonsByFilter({
    query: q,
    classId: classId || undefined,
    subjectId: subjectId || undefined,
    categoryId: categoryId || undefined,
    tag: tag || undefined
  });

  return `
    <div class="container">
      ${renderBreadcrumb(
        [{ label: 'Accueil', href: '#/' }, { label: 'Explorer les ressources' }],
        { title: 'DaradjiSN — Recherche de ressources', text: 'Trouve un cours, un quiz, une annale ou une vidéo sur DaradjiSN.' }
      )}

      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div>
            <h1>Rechercher &amp; filtrer les ressources</h1>
            <p class="muted">Explore les cours, exercices corrigés, annales BFEM/Bac, dissertations, actualités et guides d’orientation.</p>
          </div>
          <div class="cluster">
            <a href="#/methodo" class="btn btn-primary btn-sm" id="resources-methodo-link">Méthodo &amp; Dissertations</a>
            <a href="#/prof" class="btn btn-outline btn-sm" id="resources-prof-link">Espace Prof · Donner un devoir</a>
          </div>
        </div>

        <form id="search-filter-form" class="card card-lavender" style="margin-bottom:1.5rem;">
          <div class="grid grid-4">
            <div class="form-field">
              <label for="filter-q">Mot-clé</label>
              <input id="filter-q" name="q" type="search" class="input" value="${escapeHtml(q)}" placeholder="Thalès, Bac, quiz…" />
            </div>
            <div class="form-field">
              <label for="filter-class">Classe</label>
              <select id="filter-class" name="class" class="select">
                <option value="">${classes.length > 1 ? 'Toutes les classes' : escapeHtml(classes[0]?.name || 'Toutes les classes')}</option>
                ${classes
                  .map((c) => `<option value="${escapeHtml(c.id)}" ${c.id === classId ? 'selected' : ''}>${escapeHtml(c.name)}</option>`)
                  .join('')}
              </select>
            </div>
            <div class="form-field">
              <label for="filter-subject">Matière</label>
              <select id="filter-subject" name="subject" class="select">
                <option value="">Toutes les matières</option>
                ${subjects
                  .map((s) => `<option value="${escapeHtml(s.id)}" ${s.id === subjectId ? 'selected' : ''}>${escapeHtml(s.name)}</option>`)
                  .join('')}
              </select>
            </div>
            <div class="form-field">
              <label for="filter-cat">Catégorie</label>
              <select id="filter-cat" name="cat" class="select">
                <option value="">Toutes les catégories</option>
                ${categories
                  .map((cat) => `<option value="${escapeHtml(cat.id)}" ${cat.id === categoryId ? 'selected' : ''}>${escapeHtml(cat.name)}</option>`)
                  .join('')}
              </select>
            </div>
          </div>

          <div class="cluster" style="justify-content:space-between;margin-top:0.5rem;">
            <div class="cluster">
              ${tag ? `<span class="badge badge-coral">Thème actif : #${escapeHtml(tag)}</span>` : ''}
              <span class="muted" style="font-size:0.9rem;">${results.length} résultat${results.length > 1 ? 's' : ''} trouvé${results.length > 1 ? 's' : ''}</span>
            </div>
            <div class="cluster">
              <a href="#/recherche" class="btn btn-outline btn-sm">Réinitialiser</a>
              <button type="submit" class="btn btn-primary btn-sm">Appliquer les filtres</button>
            </div>
          </div>
        </form>

        ${
          results.length
            ? `<div class="grid grid-3">
                ${results
                  .map((item) => {
                    const cls = store.getClassById(item.classId)?.name || item.classId;
                    const subj = store.getSubjectById(item.subjectId)?.name || item.subjectId;
                    const cat = store.getCategoryById(item.categoryId)?.name || item.categoryId;
                    return `
                      <article class="card card-interactive">
                        <div class="cluster">
                          <span class="badge badge-violet">${escapeHtml(cls)}</span>
                          <span class="badge badge-indigo">${escapeHtml(subj)}</span>
                          <span class="badge badge-coral">${escapeHtml(cat)}</span>
                        </div>
                        <h3>${escapeHtml(item.title)}</h3>
                        <p style="font-size:0.92rem;color:var(--indigo-700);flex:1;">${escapeHtml(item.description)}</p>
                        <a href="#/lecon/${encodeURIComponent(item.id)}" class="btn btn-link">Ouvrir</a>
                      </article>
                    `;
                  })
                  .join('')}
              </div>`
            : `<div class="card">
                <h2>Aucun document ne correspond à ces critères</h2>
                <p class="muted">Essaie d’élargir tes filtres ou explore le parcours complet ${escapeHtml(activeClass?.name || '3ème')} · Mathématiques.</p>
                <a href="#/classe/${encodeURIComponent(activeClass?.id || '3eme')}/mathematiques" class="btn btn-primary" style="align-self:flex-start;">Aller vers ${escapeHtml(activeClass?.name || '3ème')} · Mathématiques</a>
              </div>`
        }
      </section>
    </div>
  `;
}

export function bindSearchView(container, navigate) {
  bindBreadcrumbShare(container, {
    title: 'DaradjiSN — Recherche de ressources',
    text: 'Catalogue des cours et révisions DaradjiSN'
  });

  const form = container.querySelector('#search-filter-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const qs = new URLSearchParams();
    for (const [k, v] of fd.entries()) {
      if (String(v).trim()) qs.set(k, String(v).trim());
    }
    const queryStr = qs.toString();
    navigate(queryStr ? `#/recherche?${queryStr}` : '#/recherche');
  });
}
