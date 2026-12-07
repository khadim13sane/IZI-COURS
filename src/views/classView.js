import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon, hasIcon } from '../components/icons.js';
import { escapeHtml } from '../utils/dom.js';

export function renderClassView(store, classId) {
  const cls = store.getClassById(classId);
  if (!cls) {
    return `
      <div class="container section">
        <div class="card">
          <h1>Classe introuvable</h1>
          <p class="muted">La classe demandée n’existe pas dans le catalogue actuel.</p>
          <a href="#/" class="btn btn-primary" style="align-self:flex-start;">Retour à l’accueil</a>
        </div>
      </div>
    `;
  }

  const subjects = cls.subjects
    .map((sid) => store.getSubjectById(sid))
    .filter(Boolean);
  const stats = store.getProgressStats(cls.id);

  return `
    <div class="container">
      ${renderBreadcrumb(
        [{ label: 'Accueil', href: '#/' }, { label: cls.name }],
        { title: `Daraji — Classe de ${cls.name}`, text: `Découvre les matières de ${cls.name} sur Daraji.` }
      )}

      <section class="card card-lavender" style="margin-top:0.5rem;">
        <div class="cluster" style="justify-content:space-between;">
          <div class="stack-sm">
            <div class="cluster">
              <span class="badge badge-violet">${escapeHtml(cls.cycle)}</span>
              <span class="badge badge-coral">${escapeHtml(cls.badge)}</span>
            </div>
            <h1>Classe de ${escapeHtml(cls.name)}</h1>
            <p class="muted">${escapeHtml(cls.description)}</p>
          </div>
          <div class="card" style="min-width:220px;">
            <span style="font-size:0.85rem;font-weight:700;">Ta progression (${escapeHtml(cls.name)})</span>
            <div class="progress-track" aria-label="Progression dans la classe">
              <div class="progress-fill" style="width:${stats.percent}%;"></div>
            </div>
            <span class="muted" style="font-size:0.84rem;">${stats.completed} / ${stats.total} ressources terminées (${stats.percent}%)</span>
          </div>
        </div>
      </section>

      ${
        cls.id === '3eme' || cls.id === 'premiere' || cls.id === 'terminale'
          ? `<section class="card" id="class-methodo-banner" style="margin-top:0.9rem;border:1.5px solid rgba(109, 40, 217, 0.25);">
              <div class="cluster" style="justify-content:space-between;align-items:center;">
                <div class="stack-sm" style="gap:0.25rem;">
                  <div class="cluster">
                    <span class="badge badge-violet">${escapeHtml(cls.name)}</span>
                    <span class="badge badge-coral">BFEM &amp; Bac</span>
                  </div>
                  <strong style="font-size:1.05rem;">Méthodo &amp; Dissertations (${escapeHtml(cls.name)})</strong>
                  <p class="muted" style="font-size:0.88rem;margin:0;">
                    Fiches pas à pas (dissertation, commentaire composé, résumé), sujets corrigés et banque de citations.
                  </p>
                </div>
                <a href="#/methodo" class="btn btn-primary btn-sm" id="class-open-methodo-btn">Ouvrir Méthodo &amp; Dissertations</a>
              </div>
            </section>`
          : ''
      }

      <section class="section">
        <div class="section-header section-header-row">
          <div>
            <h2>Matières disponibles en ${escapeHtml(cls.name)}</h2>
            <p class="muted">Choisis une matière pour consulter les cours, exercices, annales et quiz.</p>
          </div>
          <a href="#/recherche?class=${encodeURIComponent(cls.id)}" class="btn btn-outline btn-sm">Rechercher dans cette classe</a>
        </div>

        <div class="grid grid-3">
          ${subjects
            .map((subj) => {
              const count = store.countResources(cls.id, subj.id);
              const iconKey = hasIcon(subj.iconKey) ? subj.iconKey : 'book';
              return `
                <article class="card card-interactive">
                  <div class="cluster" style="justify-content:space-between;">
                    <span class="subject-icon-box" aria-hidden="true">${renderIcon(iconKey, { size: 22 })}</span>
                    <span class="badge ${count > 0 ? 'badge-violet' : 'badge-demo'}">
                      ${count} document${count > 1 ? 's' : ''} démo
                    </span>
                  </div>
                  <h3>${escapeHtml(subj.name)}</h3>
                  <p style="font-size:0.92rem;color:var(--indigo-700);flex:1;">${escapeHtml(subj.summary)}</p>
                  <a href="#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}" class="btn btn-primary">
                    Ouvrir ${escapeHtml(subj.name)}
                  </a>
                </article>
              `;
            })
            .join('')}
        </div>
      </section>
    </div>
  `;
}

export function bindClassView(container, store, classId) {
  const cls = store.getClassById(classId);
  if (cls) {
    bindBreadcrumbShare(container, {
      title: `Daraji — Classe de ${cls.name}`,
      text: `Matières et révisions de ${cls.name} sur Daraji`
    });
  }
}
