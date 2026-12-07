import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon } from '../components/icons.js';
import { escapeHtml } from '../utils/dom.js';

export function renderCategoryView(store, classId, subjectId, categoryId) {
  const cls = store.getClassById(classId);
  const subj = store.getSubjectById(subjectId);
  const cat = store.getCategoryById(categoryId);

  if (!cls || !subj || !cat) {
    return `
      <div class="container section">
        <div class="card">
          <h1>Catégorie introuvable</h1>
          <a href="#/" class="btn btn-primary" style="align-self:flex-start;">Retour à l’accueil</a>
        </div>
      </div>
    `;
  }

  const state = store.getState();
  const docs = store.getLessonsByFilter({ classId, subjectId, categoryId });

  return `
    <div class="container">
      ${renderBreadcrumb(
        [
          { label: 'Accueil', href: '#/' },
          { label: cls.name, href: `#/classe/${encodeURIComponent(cls.id)}` },
          { label: subj.name, href: `#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}` },
          { label: cat.name }
        ],
        {
          title: `Daraji — ${cat.name} · ${subj.name} (${cls.name})`,
          text: `${cat.name} en ${subj.name} (${cls.name}) sur Daraji`
        }
      )}

      <section class="section" style="padding-top:1rem;">
        <div class="section-header section-header-row">
          <div class="stack-sm">
            <div class="cluster">
              <span class="badge badge-violet">${escapeHtml(cls.name)}</span>
              <span class="badge badge-indigo">${escapeHtml(subj.name)}</span>
            </div>
            <h1 class="cluster">${renderIcon(cat.iconKey, { size: 28 })} <span>${escapeHtml(cat.name)}</span></h1>
            <p class="muted">${escapeHtml(cat.description)}</p>
          </div>
          <a href="#/admin" class="btn btn-outline btn-sm">+ Ajouter un contenu (Admin)</a>
        </div>

        ${
          docs.length
            ? `<div class="grid grid-2">
                ${docs
                  .map((doc) => {
                    const isDone = state.completedLessons.includes(doc.id);
                    const isFav = state.favorites.includes(doc.id);
                    const isOffline = state.offlineIds.includes(doc.id);
                    const qStat = state.quizScores?.[doc.id];
                    const bestS = qStat?.bestScore ?? qStat?.score;
                    const bestT = qStat?.bestTotal ?? qStat?.total;
                    return `
                      <article class="card card-interactive">
                        <div class="cluster" style="justify-content:space-between;">
                          <div class="cluster">
                            ${bestS !== undefined && bestT ? `<span class="badge badge-success">Meilleur quiz : ${bestS}/${bestT}</span>` : ''}
                            ${isDone ? `<span class="badge badge-success">${renderIcon('check', { size: 13 })} Terminé</span>` : ''}
                            ${isOffline ? `<span class="badge badge-indigo">${renderIcon('download', { size: 13 })} Hors ligne</span>` : ''}
                            ${isFav ? `<span class="badge badge-coral">${renderIcon('star', { size: 13, filled: true })} Favori</span>` : ''}
                          </div>
                        </div>
                        <span class="muted" style="font-size:0.84rem;font-weight:700;">${escapeHtml(doc.chapter)} · ${escapeHtml(doc.duration || '25 min')}</span>
                        <h2>${escapeHtml(doc.title)}</h2>
                        <p style="color:var(--indigo-700);flex:1;">${escapeHtml(doc.description)}</p>
                        <div class="cluster">
                          <a href="${categoryId === 'td' ? `#/td/${encodeURIComponent(doc.id)}` : `#/lecon/${encodeURIComponent(doc.id)}${categoryId !== 'cours' ? `?vue=${encodeURIComponent(categoryId)}` : ''}`}" class="btn btn-primary">
                            ${categoryId === 'exercices' ? 'Ouvrir les exercices' : categoryId === 'quiz' ? 'Faire le quiz' : categoryId === 'fiches' ? 'Lire la fiche mémo' : categoryId === 'td' ? 'Ouvrir le TD' : 'Ouvrir la leçon'}
                          </a>
                          <a href="#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}" class="btn btn-outline btn-sm">Autres catégories</a>
                        </div>
                      </article>
                    `;
                  })
                  .join('')}
              </div>`
            : `<div class="card card-lavender">
                <h2>Aucun document de démonstration dans cette catégorie pour l’instant</h2>
                <p style="color:var(--indigo-700);">
                  Cette première version de Daraji propose le parcours complet en <strong>3ème → Mathématiques</strong> (toutes catégories), ainsi que des ressources phares en Français, SVT, Philosophie et Géographie.
                  Tu peux aussi créer une nouvelle leçon ici directement via l’interface d’administration !
                </p>
                <div class="cluster">
                  <a href="#/classe/3eme/mathematiques" class="btn btn-primary">Explorer 3ème · Mathématiques</a>
                  <a href="#/admin" class="btn btn-coral">Créer une leçon dans Admin</a>
                </div>
              </div>`
        }
      </section>
    </div>
  `;
}

export function bindCategoryView(container, store, classId, subjectId, categoryId) {
  const cls = store.getClassById(classId);
  const subj = store.getSubjectById(subjectId);
  const cat = store.getCategoryById(categoryId);
  if (cls && subj && cat) {
    bindBreadcrumbShare(container, {
      title: `Daraji — ${cat.name} · ${subj.name} (${cls.name})`,
      text: `Liste des documents ${cat.name} en ${subj.name}`
    });
  }
}
