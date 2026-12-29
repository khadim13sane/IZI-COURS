import { bindBreadcrumbShare } from '../components/breadcrumb.js';
import { escapeHtml } from '../utils/dom.js';
import { formatMathInline } from '../utils/mathFormat.js';
import { isAdminMode } from './adminView.js';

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

  const docs = store.getLessonsByFilter({ classId, subjectId, categoryId });
  const done = new Set(store.getState().completedLessons || []);
  const doneCount = docs.filter((d) => done.has(d.id)).length;
  const pct = docs.length ? Math.round((doneCount / docs.length) * 100) : 0;
  // « Continuer » : premier chapitre non terminé, une fois la révision commencée.
  const nextIdx = doneCount > 0 ? docs.findIndex((d) => !done.has(d.id)) : -1;

  const heading =
    categoryId === 'cours'
      ? { title: 'Tes cours', intro: 'Définitions, propriétés et exemples entièrement résolus.', unit: (n) => `${n} chapitre${n > 1 ? 's' : ''}` }
      : categoryId === 'td'
        ? { title: 'Travaux dirigés', intro: 'Fiches d’application guidées pour travailler seul ou en groupe.', unit: (n) => `${n} TD` }
        : { title: cat.name, intro: cat.description || '', unit: (n) => `${n} document${n > 1 ? 's' : ''}` };

  const rows = docs
    .map((doc, idx) => {
      const chapter = String(doc.chapter || '').trim();
      const marker = chapter.match(/^(chapitre|leçon|lecon|séquence|sequence|partie|unité|unite|thème|theme)\s*(\d+)/i);
      const num = marker ? marker[2] : String(idx + 1);
      const numLabel = marker ? marker[0].replace(/\s+/g, ' ') : `Chapitre ${idx + 1}`;
      const duration = String(doc.duration || '').trim();
      const href =
        categoryId === 'td'
          ? `#/td/${encodeURIComponent(doc.id)}`
          : `#/lecon/${encodeURIComponent(doc.id)}${categoryId !== 'cours' ? `?vue=${encodeURIComponent(categoryId)}` : ''}`;
      const status = done.has(doc.id)
        ? '<span class="cl-ok"> · Terminé</span>'
        : idx === nextIdx
          ? '<span class="cl-go"> · Continuer</span>'
          : '';
      return `
        <a class="cl-row" href="${href}">
          <span class="cl-num">${escapeHtml(num)}</span>
          <span class="cl-body">
            <span class="cl-title">${formatMathInline(doc.title)}</span>
            <span class="cl-meta">${escapeHtml(numLabel)}${duration ? ` · ${escapeHtml(duration)}` : ''}${status}</span>
          </span>
          <span class="cl-chev" aria-hidden="true">›</span>
        </a>`;
    })
    .join('');

  return `
    <div class="cl-page">
      <header class="cl-head">
        <a class="cl-eyebrow" href="#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}">${escapeHtml(cls.name)} · ${escapeHtml(subj.name)}</a>
        <h1 class="cl-h1">${escapeHtml(heading.title)}</h1>
        ${heading.intro ? `<p class="cl-intro">${escapeHtml(heading.intro)}</p>` : ''}
        ${
          docs.length && doneCount
            ? `<div class="cl-prog">
                <div class="cl-prog-top"><span>Ta progression</span><span class="cl-prog-n">${doneCount} sur ${docs.length}</span></div>
                <div class="cl-bar"><div style="width:${pct}%"></div></div>
              </div>`
            : ''
        }
      </header>

      <div class="cl-wrap">
        ${isAdminMode() ? '<a href="#/admin" class="btn btn-outline btn-sm" style="align-self:flex-start;">+ Ajouter un contenu (Admin)</a>' : ''}
        ${
          docs.length
            ? `<section>
                <div class="cl-sec-head">
                  <h2 class="cl-h2">Chapitres</h2>
                  <span class="cl-count">${heading.unit(docs.length)}</span>
                </div>
                <div class="cl-list">${rows}</div>
              </section>`
            : `<div class="card card-lavender">
                <h2>Aucun document dans cette catégorie pour l’instant</h2>
                <p style="color:var(--indigo-700);">Le contenu arrive bientôt. En attendant, explore les autres catégories de cette matière.</p>
                <div class="cluster">
                  <a href="#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}" class="btn btn-primary">Retour à ${escapeHtml(subj.name)}</a>
                  ${isAdminMode() ? '<a href="#/admin" class="btn btn-coral">Créer une leçon dans Admin</a>' : ''}
                </div>
              </div>`
        }
      </div>
    </div>
  `;
}

export function bindCategoryView(container, store, classId, subjectId, categoryId) {
  const cls = store.getClassById(classId);
  const subj = store.getSubjectById(subjectId);
  const cat = store.getCategoryById(categoryId);
  if (cls && subj && cat) {
    bindBreadcrumbShare(container, {
      title: `DaradjiSN — ${cat.name} · ${subj.name} (${cls.name})`,
      text: `Liste des documents ${cat.name} en ${subj.name}`
    });
  }
}
