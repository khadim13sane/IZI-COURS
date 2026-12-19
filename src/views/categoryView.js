import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon } from '../components/icons.js';
import { escapeHtml } from '../utils/dom.js';
import { formatMathInline } from '../utils/mathFormat.js';

const SUBJECT_TONES = ['mathematiques','francais','physique-chimie','svt','histoire','geographie','anglais','philosophie','economie'];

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
            ? `<div class="cv-grid">
                ${docs
                  .map((doc, idx) => {
                    const isDone = state.completedLessons.includes(doc.id);
                    const isFav = state.favorites.includes(doc.id);
                    const isOffline = state.offlineIds.includes(doc.id);
                    const qStat = state.quizScores?.[doc.id];
                    const bestS = qStat?.bestScore ?? qStat?.score;
                    const bestT = qStat?.bestTotal ?? qStat?.total;
                    const chapter = String(doc.chapter || '').trim();
                    const marker = chapter.match(/^(chapitre|leçon|lecon|séquence|sequence|partie|unité|unite|thème|theme)\s*\d+/i);
                    const numLabel = marker ? marker[0].replace(/\s+/g, ' ') : `Leçon ${idx + 1}`;
                    const numWatermark = String(idx + 1).padStart(2, '0');
                    const progressPct = isDone ? 100 : qStat ? 50 : 0;
                    const duration = String(doc.duration || '').trim();
                    const toneKey = SUBJECT_TONES.includes(subj.id) ? subj.id : 'default';
                    const href = categoryId === 'td' ? `#/td/${encodeURIComponent(doc.id)}` : `#/lecon/${encodeURIComponent(doc.id)}${categoryId !== 'cours' ? `?vue=${encodeURIComponent(categoryId)}` : ''}`;
                    const statuses = [
                      bestS !== undefined && bestT ? `<span class="cv-chip">Quiz ${bestS}/${bestT}</span>` : '',
                      isDone ? `<span class="cv-chip cv-chip--ok">${renderIcon('check', { size: 12 })} Terminé</span>` : '',
                      isOffline ? `<span class="cv-chip">${renderIcon('download', { size: 12 })} Hors ligne</span>` : '',
                      isFav ? `<span class="cv-chip cv-chip--fav">${renderIcon('star', { size: 12, filled: true })} Favori</span>` : ''
                    ].join('');
                    return `
                      <article class="cv-card subj-ac--${toneKey}">
                        <div class="cv-top">
                          <span class="cv-brand">DaradjiSN · ${escapeHtml(subj.name)}</span>
                          ${duration ? `<span class="cv-badge">${escapeHtml(duration)}</span>` : ''}
                        </div>
                        <span class="cv-num">${escapeHtml(numLabel)}</span>
                        <h2 class="cv-title">${formatMathInline(doc.title)}</h2>
                        <div class="cv-sep" aria-hidden="true"></div>
                        <div class="cv-visual" aria-hidden="true">
                          <span class="cv-watermark">${numWatermark}</span>
                          <span class="cv-book">${renderIcon('book', { size: 18 })}</span>
                        </div>
                        ${progressPct ? `<div class="cv-progress" aria-label="Progression : ${progressPct}%"><span style="width:${progressPct}%;"></span></div>` : ''}
                        ${statuses ? `<div class="cv-status">${statuses}</div>` : ''}
                        <div class="cv-foot">
                          <a href="${href}" class="cv-open">Ouvrir</a>
                          <a href="#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}" class="cv-other" title="Exercices, TD, fiches mémo, quiz">Autres</a>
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
