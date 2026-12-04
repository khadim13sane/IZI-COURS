import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { CURRICULUM_SOURCES_CATALOG, LESSONS_6EME_MATHS_PLAN } from '../data/curriculumTracker.js';
import { renderIcon } from '../components/icons.js';
import { escapeHtml } from '../utils/dom.js';

let trackerClassFilter = '';

export function renderTrackerView(store) {
  const { classes } = store.getState();

  const filteredCatalog = trackerClassFilter
    ? CURRICULUM_SOURCES_CATALOG.filter((row) => row.classId === trackerClassFilter)
    : CURRICULUM_SOURCES_CATALOG;

  const totalSubjects = CURRICULUM_SOURCES_CATALOG.length;
  const verifiedCount = CURRICULUM_SOURCES_CATALOG.filter((r) => r.verificationStatus === 'Vérifiée').length;
  const toVerifyCount = CURRICULUM_SOURCES_CATALOG.filter((r) => r.verificationStatus !== 'Vérifiée').length;
  const done6e = LESSONS_6EME_MATHS_PLAN.filter((l) => l.status === 'terminée').length;

  return `
    <div class="container">
      ${renderBreadcrumb(
        [{ label: 'Accueil', href: '#/' }, { label: 'Suivi des programmes & Sources' }],
        {
          title: 'Daraji — Tableau de suivi des programmes',
          text: 'Avancement des cours 6ème → Terminale et sources vérifiées.'
        }
      )}

      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div>
            <h1>Tableau de suivi des programmes (6ème → Terminale)</h1>
            <p class="muted">
              Progression basée sur les référentiels <a href="https://samacours.com/programmes" target="_blank" rel="noopener">Sama Cours</a>.
              Les cours Daraji sont rédigés de manière originale par lots de 3 leçons. Les leçons non rédigées restent marquées « À rédiger ».
            </p>
          </div>
          <a href="#/lecon/6eme-maths-01-nombres-decimaux" class="btn btn-primary btn-sm">Ouvrir Lot 1 : 6ème Maths (Leçon 1)</a>
        </div>

        <div class="grid grid-4" style="margin-bottom:1.5rem;">
          <div class="stat-card">
            <div class="stat-icon" aria-hidden="true">${renderIcon('school', { size: 20 })}</div>
            <div>
              <div class="stat-value">7 classes</div>
              <div class="stat-label">${totalSubjects} fiches matières suivies</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" aria-hidden="true">${renderIcon('check', { size: 20 })}</div>
            <div>
              <div class="stat-value">${verifiedCount} vérifiées</div>
              <div class="stat-label">Sources officielles citées</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" aria-hidden="true">${renderIcon('alert', { size: 20 })}</div>
            <div>
              <div class="stat-value">${toVerifyCount} à vérifier</div>
              <div class="stat-label">Fascicules / listes à croiser</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" aria-hidden="true">${renderIcon('books', { size: 20 })}</div>
            <div>
              <div class="stat-value">${done6e} / ${LESSONS_6EME_MATHS_PLAN.length}</div>
              <div class="stat-label">6ème Maths (Lot 1 terminé)</div>
            </div>
          </div>
        </div>

        <article class="card" style="margin-bottom:1.75rem;">
          <div class="cluster" style="justify-content:space-between;">
            <div>
              <h2>1. Suivi détaillé — 6ème Mathématiques (19 leçons)</h2>
              <p class="muted" style="font-size:0.9rem;">
                Source : <a href="https://samacours.com/programmes/6eme/mathematiques" target="_blank" rel="noopener">samacours.com/programmes/6eme/mathematiques</a> ·
                Document officiel cité : <em>Guide d’usage des programmes de mathématiques (de la 6e à la 3e)</em>.
              </p>
            </div>
            <span class="badge badge-success">Programme complet : 19 / 19 leçons rédigées</span>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Partie</th>
                  <th scope="col">Leçon</th>
                  <th scope="col">Durée</th>
                  <th scope="col">Statut</th>
                  <th scope="col">Remarque / Accès</th>
                </tr>
              </thead>
              <tbody>
                ${LESSONS_6EME_MATHS_PLAN.map((l) => {
                  const badgeClass =
                    l.status === 'terminée'
                      ? 'badge-success'
                      : l.status === 'à vérifier'
                      ? 'badge-coral'
                      : 'badge-demo';
                  return `
                    <tr>
                      <td><strong>${l.order}</strong></td>
                      <td style="font-size:0.86rem;">${escapeHtml(l.part)}</td>
                      <td><strong>${escapeHtml(l.title)}</strong></td>
                      <td>${escapeHtml(l.duration)}</td>
                      <td><span class="badge ${badgeClass}">${escapeHtml(l.status)}</span></td>
                      <td>
                        ${
                          l.lessonId
                            ? `<a href="#/lecon/${encodeURIComponent(l.lessonId)}" class="btn btn-primary btn-sm">Lire le cours</a>`
                            : `<span class="muted" style="font-size:0.85rem;">${escapeHtml(l.note || 'À rédiger')}</span>`
                        }
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </article>

        <article class="card">
          <div class="cluster" style="justify-content:space-between;">
            <div>
              <h2>2. Tableau global des classes, matières, séries et sources (6ème → Terminale)</h2>
              <p class="muted" style="font-size:0.9rem;">Filtrer par classe pour vérifier les séries du lycée, les documents officiels cités et les points à vérifier.</p>
            </div>
            <div class="cluster">
              <label for="tracker-class-filter" class="sr-only">Filtrer par classe</label>
              <select id="tracker-class-filter" class="select" style="min-width:190px;">
                <option value="">Toutes les classes (7)</option>
                ${classes
                  .map(
                    (c) => `<option value="${escapeHtml(c.id)}" ${c.id === trackerClassFilter ? 'selected' : ''}>${escapeHtml(c.name)} (${escapeHtml(c.cycle)})</option>`
                  )
                  .join('')}
              </select>
            </div>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th scope="col">Classe</th>
                  <th scope="col">Matière</th>
                  <th scope="col">Série / Filière</th>
                  <th scope="col">Source &amp; document cité</th>
                  <th scope="col">Vérification</th>
                  <th scope="col">Statut rédaction</th>
                </tr>
              </thead>
              <tbody>
                ${filteredCatalog
                  .map((row) => {
                    const clsName = store.getClassById(row.classId)?.name || row.classId;
                    const subjName = store.getSubjectById(row.subjectId)?.name || row.subjectId;
                    const verClass = row.verificationStatus === 'Vérifiée' ? 'badge-violet' : 'badge-coral';
                    return `
                      <tr>
                        <td><a href="#/classe/${encodeURIComponent(row.classId)}"><strong>${escapeHtml(clsName)}</strong></a></td>
                        <td><a href="#/classe/${encodeURIComponent(row.classId)}/${encodeURIComponent(row.subjectId)}">${escapeHtml(subjName)}</a></td>
                        <td style="font-size:0.86rem;">${escapeHtml(row.series)}</td>
                        <td style="font-size:0.86rem;">
                          <div><strong>${escapeHtml(row.officialDocTitle)}</strong> (${escapeHtml(row.docYear)})</div>
                          <div><a href="${escapeHtml(row.samacoursUrl)}" target="_blank" rel="noopener">${escapeHtml(row.samacoursUrl)}</a></div>
                          ${row.discrepancyNote ? `<div class="muted" style="margin-top:0.2rem;">Note : ${escapeHtml(row.discrepancyNote)}</div>` : ''}
                        </td>
                        <td><span class="badge ${verClass}">${escapeHtml(row.verificationStatus)}</span></td>
                        <td style="font-size:0.86rem;">${escapeHtml(row.status)}</td>
                      </tr>
                    `;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </div>
  `;
}

export function bindTrackerView(container, rerender) {
  bindBreadcrumbShare(container, {
    title: 'Daraji — Suivi des programmes',
    text: 'Tableau de suivi 6ème → Terminale sur Daraji'
  });

  const select = container.querySelector('#tracker-class-filter');
  select?.addEventListener('change', (e) => {
    trackerClassFilter = e.target.value;
    rerender();
  });
}
