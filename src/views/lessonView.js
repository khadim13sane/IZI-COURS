import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderCalloutBox } from '../components/calloutBox.js';
import { renderQuizWidget, bindQuizWidget } from '../components/quizWidget.js';
import { renderFlashcardsSection, bindFlashcardsWidget } from '../components/flashcardsWidget.js';
import { renderLessonAudioPlayer, bindLessonAudioPlayer } from '../components/lessonAudioPlayer.js';
import { renderDiagram } from '../components/diagrams.js';
import { renderIcon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { escapeHtml, nl2br, shareCurrentPage } from '../utils/dom.js';
import { formatMathInline, formatExerciseContent, formatFormulaBox } from '../utils/mathFormat.js';

const DEFAULT_EXERCISES_PER_PAGE = 10;
const exerciseUiStateByLesson = new Map();

function getExerciseUiState(lesson) {
  const key = lesson.id;
  if (!exerciseUiStateByLesson.has(key)) {
    exerciseUiStateByLesson.set(key, {
      page: 1,
      expanded: new Set()
    });
  }
  return exerciseUiStateByLesson.get(key);
}

function getExercisesPerPage(lesson) {
  const configured = Number(lesson.exercisesPerPage);
  return configured > 0 ? configured : DEFAULT_EXERCISES_PER_PAGE;
}

function formatExerciseHeading(ex, globalIdx) {
  const title = String(ex.title || '').trim();
  const num = globalIdx + 1;
  if (!title) return `Exercice ${num}`;
  if (/^Exercice\s+\d+/i.test(title)) return title;
  return `Exercice ${num} : ${title}`;
}

function renderExerciseCardsHtml(exercises, startIdx, expandedSet) {
  return exercises
    .map((ex, offset) => {
      const globalIdx = startIdx + offset;
      const isExpanded = expandedSet.has(globalIdx);
      return `
        <article class="exercise-card" data-exercise-index="${globalIdx}">
          <h3>${escapeHtml(formatExerciseHeading(ex, globalIdx))}</h3>
          <div class="exercise-statement" style="margin-top:0.45rem;">${formatExerciseContent(ex.statement)}</div>
          <button
            type="button"
            class="btn btn-outline btn-sm toggle-solution-btn"
            data-target="solution-${globalIdx}"
            data-exercise-index="${globalIdx}"
            aria-expanded="${isExpanded ? 'true' : 'false'}"
            style="margin-top:0.75rem;"
          >
            ${isExpanded ? 'Masquer la correction' : 'Afficher la correction détaillée'}
          </button>
          <div id="solution-${globalIdx}" class="solution-box" ${isExpanded ? '' : 'hidden'}>
            <strong>Correction pas à pas :</strong>
            <div class="exercise-solution" style="margin-top:0.35rem;">${formatExerciseContent(ex.solution)}</div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderPaginationBar(position, currentPage, totalPages, totalItems, pageSize) {
  if (totalPages <= 1) return '';
  const startNum = (currentPage - 1) * pageSize + 1;
  const endNum = Math.min(currentPage * pageSize, totalItems);
  return `
    <nav class="exercise-pagination" data-pagination-pos="${position}" aria-label="Pagination des exercices (${position === 'top' ? 'haut' : 'bas'})">
      <span class="exercise-pagination-info" aria-live="polite">
        Page ${currentPage} sur ${totalPages} · Exercices ${startNum} à ${endNum} sur ${totalItems}
      </span>
      <div class="exercise-pagination-controls">
        <button
          type="button"
          class="btn btn-outline btn-sm exercise-page-prev"
          ${currentPage <= 1 ? 'disabled' : ''}
          aria-label="Page précédente d’exercices"
        >
          Précédent
        </button>
        <button
          type="button"
          class="btn btn-outline btn-sm exercise-page-next"
          ${currentPage >= totalPages ? 'disabled' : ''}
          aria-label="Page suivante d’exercices"
        >
          Suivant
        </button>
      </div>
    </nav>
  `;
}

export function renderLessonView(store, lessonId) {
  const lesson = store.getLessonById(lessonId);
  if (!lesson) {
    return `
      <div class="container section">
        <div class="card">
          <h1>Leçon introuvable</h1>
          <p class="muted">Ce contenu n’existe pas ou a été supprimé.</p>
          <a href="#/" class="btn btn-primary" style="align-self:flex-start;">Retour à l’accueil</a>
        </div>
      </div>
    `;
  }

  const state = store.getState();
  const cls = store.getClassById(lesson.classId);
  const subj = store.getSubjectById(lesson.subjectId);
  const cat = store.getCategoryById(lesson.categoryId);

  const isDone = state.completedLessons.includes(lesson.id);
  const isFav = state.favorites.includes(lesson.id);
  const isOffline = state.offlineIds.includes(lesson.id);
  const lessonKb = store.estimateLessonKb(lesson);
  const savedScore = state.quizScores[lesson.id];

  const subjectLessons = store.getLessonsByFilter({ classId: lesson.classId, subjectId: lesson.subjectId });
  const chapterPos = subjectLessons.findIndex((l) => l.id === lesson.id);
  const chapterNum = chapterPos >= 0 ? chapterPos + 1 : 1;
  const totalSubjectChapters = subjectLessons.length || 1;
  const nextLesson = chapterPos >= 0 && chapterPos + 1 < subjectLessons.length ? subjectLessons[chapterPos + 1] : null;

  const tocItems = [
    { id: 'bloc-objectifs', label: 'Objectifs & prérequis' },
    ...(lesson.sections || []).map((sec) => ({ id: sec.id, label: sec.title })),
    ...(lesson.quiz?.length ? [{ id: 'bloc-quiz', label: 'Quiz d’auto-évaluation' }] : []),
    ...(lesson.exercises?.length ? [{ id: 'bloc-exercices', label: 'Exercices corrigés' }] : []),
    { id: 'bloc-memo', label: 'Fiche mémo & lexique' },
    { id: 'bloc-flashcards', label: 'Flashcards · Révision Express' }
  ];

  return `
    <div class="container" id="lesson-reader-root">
      ${renderBreadcrumb(
        [
          { label: 'Accueil', href: '#/' },
          { label: cls?.name || lesson.classId, href: `#/classe/${encodeURIComponent(lesson.classId)}` },
          {
            label: subj?.name || lesson.subjectId,
            href: `#/classe/${encodeURIComponent(lesson.classId)}/${encodeURIComponent(lesson.subjectId)}`
          },
          {
            label: cat?.name || lesson.categoryId,
            href: `#/classe/${encodeURIComponent(lesson.classId)}/${encodeURIComponent(lesson.subjectId)}/${encodeURIComponent(lesson.categoryId)}`
          },
          { label: lesson.title }
        ],
        {
          title: `Daraji — ${lesson.title}`,
          text: `${lesson.title} (${cls?.name || ''} · ${subj?.name || ''})`
        }
      )}

      <div class="lesson-shell" id="lesson-shell" style="margin-top:0.5rem;">
        <aside class="lesson-toc" aria-label="Sommaire de la leçon">
          <div class="cluster" style="justify-content:space-between;">
            <strong class="cluster" style="font-size:0.95rem;gap:0.4rem;">
              ${renderIcon('list', { size: 17 })}
              <span>Sommaire</span>
            </strong>
          </div>
          <ul class="toc-list">
            ${tocItems
              .map(
                (item) => `
                <li>
                  <a href="#${escapeHtml(item.id)}" class="toc-link" data-toc-target="${escapeHtml(item.id)}">${escapeHtml(item.label)}</a>
                </li>
              `
              )
              .join('')}
          </ul>
        </aside>

        <div>
          <div class="lesson-toolbar" role="region" aria-label="Outils du manuel numérique">
            <div class="cluster">
              <button type="button" class="btn btn-outline btn-sm" id="zoom-out-btn" aria-label="Réduire la taille du texte">A−</button>
              <span id="zoom-level-label" class="badge badge-indigo" aria-live="polite">100%</span>
              <button type="button" class="btn btn-outline btn-sm" id="zoom-in-btn" aria-label="Agrandir la taille du texte">A+</button>
              <button type="button" class="btn btn-outline btn-sm" id="fullscreen-btn" aria-pressed="false">
                ${renderIcon('maximize', { size: 15 })}
                <span>Plein écran</span>
              </button>
            </div>

            <div class="cluster">
              <button type="button" class="btn ${isOffline ? 'btn-soft' : 'btn-outline'} btn-sm" id="offline-toggle-btn" aria-pressed="${isOffline}">
                ${renderIcon(isOffline ? 'check' : 'download', { size: 15 })}
                <span>${isOffline ? 'Disponible hors ligne' : `Enregistrer hors ligne (~${lessonKb} Ko)`}</span>
              </button>
              <button type="button" class="btn ${isFav ? 'btn-coral' : 'btn-outline'} btn-sm" id="favorite-toggle-btn" aria-pressed="${isFav}">
                ${renderIcon('star', { size: 15, filled: isFav })}
                <span>Favori</span>
              </button>
              <button type="button" class="btn ${isDone ? 'btn-soft' : 'btn-indigo'} btn-sm" id="complete-toggle-btn" aria-pressed="${isDone}">
                ${renderIcon('check', { size: 15 })}
                <span>${isDone ? 'Terminé' : 'Marquer terminé'}</span>
              </button>
              <button type="button" class="btn btn-outline btn-sm" id="lesson-share-btn" aria-label="Partager la leçon">
                ${renderIcon('share', { size: 15 })}
              </button>
            </div>
          </div>

          <article class="lesson-paper" id="lesson-paper">
            <header class="stack-sm" id="lesson-paper-header">
              <div class="cluster">
                <span class="badge badge-violet">${escapeHtml(cls?.name || lesson.classId)}</span>
                <span class="badge badge-indigo">${escapeHtml(subj?.name || lesson.subjectId)}</span>
                <span class="badge badge-coral">${escapeHtml(cat?.name || lesson.categoryId)}</span>
                <span class="badge badge-demo">Contenu fictif de démonstration</span>
              </div>
              <p class="muted" style="font-weight:700;font-size:0.9rem;">
                Chapitre ${chapterNum} / ${totalSubjectChapters} · Programme officiel ${escapeHtml(cls?.name || lesson.classId)} · ${escapeHtml(lesson.duration || '25 min')}
              </p>
              <h1>${escapeHtml(lesson.title)}</h1>
              <p style="font-size:1.05em;color:var(--indigo-700);">${escapeHtml(lesson.description)}</p>
              <div class="cluster" style="margin-top:0.4rem;" role="navigation" aria-label="Ressources liées à cette leçon">
                <a href="#bloc-objectifs" class="btn btn-soft btn-sm" data-toc-target="bloc-objectifs">Cours</a>
                ${lesson.exercises?.length ? `<a href="#bloc-exercices" class="btn btn-outline btn-sm" data-toc-target="bloc-exercices">Exercices (${lesson.exercises.length})</a>` : ''}
                ${lesson.quiz?.length ? `<a href="#bloc-quiz" class="btn btn-outline btn-sm" data-toc-target="bloc-quiz">Quiz (${lesson.quiz.length})</a>` : ''}
                <a href="#bloc-memo" class="btn btn-outline btn-sm" data-toc-target="bloc-memo">Fiche mémo &amp; lexique</a>
                <a href="#/td/${encodeURIComponent(lesson.id)}" class="btn btn-outline btn-sm" id="lesson-open-td-btn">TD imprimable</a>
                <a href="#/assistant?lecon=${encodeURIComponent(lesson.id)}" class="btn btn-outline btn-sm" id="lesson-ask-assistant-btn">Demander à l’assistant</a>
                <a href="#bloc-flashcards" class="btn btn-soft btn-sm" data-toc-target="bloc-flashcards">Flashcards · Révision Express</a>
              </div>
            </header>

            ${renderLessonAudioPlayer(lesson)}

            ${
              lesson.videoSummary
                ? `<div class="callout callout-exemple" style="margin-top:1.25rem;">
                    <div class="callout-header">${renderIcon('video', { size: 18 })} Lecteur capsule vidéo (Simulation démo)</div>
                    <p>${escapeHtml(lesson.videoSummary)}</p>
                  </div>`
                : ''
            }

            <section class="lesson-section" id="bloc-objectifs">
              <h2 class="cluster" style="gap:0.5rem;">${renderIcon('target', { size: 22 })} <span>Objectifs &amp; Prérequis</span></h2>
              <div class="grid grid-2" style="margin-top:0.85rem;">
                <div class="card card-lavender">
                  <h3>À la fin de cette leçon, je sais :</h3>
                  <ul style="margin:0;padding-left:1.2rem;">
                    ${(lesson.objectives || ['Comprendre les notions clés du chapitre.'])
                      .map((o) => `<li>${escapeHtml(o)}</li>`)
                      .join('')}
                  </ul>
                </div>
                <div class="card card-lavender">
                  <h3>Prérequis conseillés :</h3>
                  <ul style="margin:0;padding-left:1.2rem;">
                    ${(lesson.prerequisites || ['Notions du niveau précédent.'])
                      .map((p) => `<li>${escapeHtml(p)}</li>`)
                      .join('')}
                  </ul>
                </div>
              </div>
            </section>

            ${(lesson.sections || [])
              .map(
                (sec) => `
              <section class="lesson-section" id="${escapeHtml(sec.id)}">
                <h2>${escapeHtml(sec.title)}</h2>
                ${
                  sec.video?.url
                    ? `<div class="section-video-wrap">
                        <div class="cluster" style="justify-content:space-between;margin-bottom:0.45rem;">
                          <strong class="cluster" style="font-size:0.88rem;gap:0.4rem;">${renderIcon('video', { size: 16 })} <span>${escapeHtml(sec.video.title || 'Capsule vidéo du chapitre')}</span></strong>
                          ${sec.video.duration ? `<span class="badge badge-violet">${escapeHtml(sec.video.duration)}</span>` : ''}
                        </div>
                        ${
                          /youtube\.com|youtu\.be/i.test(sec.video.url)
                            ? `<div class="video-frame-16x9"><iframe src="${escapeHtml(sec.video.url)}" title="${escapeHtml(sec.video.title || sec.title)}" loading="lazy" allowfullscreen></iframe></div>`
                            : `<video class="section-video-player" controls preload="metadata" src="${escapeHtml(sec.video.url)}"></video>`
                        }
                      </div>`
                    : ''
                }
                ${
                  sec.image?.src
                    ? `<figure class="section-figure">
                        <img src="${escapeHtml(sec.image.src)}" alt="${escapeHtml(sec.image.alt || sec.title)}" loading="lazy" />
                        ${sec.image.caption ? `<figcaption class="muted">${escapeHtml(sec.image.caption)}</figcaption>` : ''}
                      </figure>`
                    : ''
                }
                <div class="stack-sm" style="margin-top:0.75rem;">
                  ${(sec.paragraphs || []).map((p) => `<p>${nl2br(p)}</p>`).join('')}
                </div>
                ${sec.formula ? `<div class="formula-box" role="region" aria-label="Formules clés">${formatFormulaBox(sec.formula)}</div>` : ''}
                ${sec.diagram ? renderDiagram(sec.diagram) : ''}
                ${
                  sec.table
                    ? `<div class="table-wrap">
                        <table class="data-table">
                          <thead>
                            <tr>${sec.table.headers.map((h) => `<th scope="col">${escapeHtml(h)}</th>`).join('')}</tr>
                          </thead>
                          <tbody>
                            ${sec.table.rows
                              .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
                              .join('')}
                          </tbody>
                        </table>
                      </div>`
                    : ''
                }
                ${(sec.callouts || []).map((c) => renderCalloutBox(c)).join('')}
              </section>
            `
              )
              .join('')}

            ${
              lesson.quiz?.length
                ? `<section class="lesson-section" id="bloc-quiz">
                    <h2 class="cluster" style="gap:0.5rem;">${renderIcon('quiz', { size: 22 })} <span>Quiz d’auto-évaluation</span></h2>
                    <p class="muted" style="margin-bottom:0.9rem;">Vérifie ta compréhension immédiatement avec le corrigé commenté.</p>
                    ${renderQuizWidget(lesson, savedScore, store)}
                  </section>`
                : ''
            }

            ${(() => {
              const allExercises = lesson.exercises || [];
              if (!allExercises.length) return '';
              const pageSize = getExercisesPerPage(lesson);
              const totalPages = Math.max(1, Math.ceil(allExercises.length / pageSize));
              const exUi = getExerciseUiState(lesson);
              if (exUi.page > totalPages) exUi.page = totalPages;
              const startIdx = (exUi.page - 1) * pageSize;
              const visibleExercises = allExercises.slice(startIdx, startIdx + pageSize);
              return `<section class="lesson-section" id="bloc-exercices">
                    <h2 class="cluster" style="gap:0.5rem;">${renderIcon('exercises', { size: 22 })} <span>Exercices avec corrections détaillées</span></h2>
                    <div id="exercises-section-body" style="margin-top:0.85rem;">
                      ${renderPaginationBar('top', exUi.page, totalPages, allExercises.length, pageSize)}
                      <div id="exercises-list">
                        ${renderExerciseCardsHtml(visibleExercises, startIdx, exUi.expanded)}
                      </div>
                      ${renderPaginationBar('bottom', exUi.page, totalPages, allExercises.length, pageSize)}
                    </div>
                  </section>`;
            })()}

            <section class="lesson-section" id="bloc-memo">
              <h2 class="cluster" style="gap:0.5rem;">${renderIcon('fiches', { size: 22 })} <span>Fiche mémo &amp; Lexique</span></h2>
              <div class="grid grid-2" style="margin-top:0.85rem;">
                <div class="callout callout-retenir" style="margin-block:0;">
                  <div class="callout-header">${renderIcon('star', { size: 18 })} Fiche mémo</div>
                  <ul style="margin:0;padding-left:1.2rem;">
                    ${(lesson.memo?.length ? lesson.memo : ['Relis les encadrés Définition et À retenir avant ton devoir.'])
                      .map((m) => `<li>${escapeHtml(m)}</li>`)
                      .join('')}
                  </ul>
                  <a href="#bloc-flashcards" class="btn btn-primary btn-sm" data-toc-target="bloc-flashcards" style="margin-top:0.85rem;align-self:flex-start;">
                    Lancer la révision express
                  </a>
                </div>

                <div class="card card-lavender">
                  <h3 class="cluster" style="gap:0.45rem;">${renderIcon('books', { size: 18 })} <span>Lexique du chapitre</span></h3>
                  ${
                    lesson.lexicon?.length
                      ? `<dl style="margin:0;display:grid;gap:0.55rem;">
                          ${lesson.lexicon
                            .map(
                              (entry) => `
                            <div>
                              <dt style="font-weight:800;color:var(--indigo-900);">${escapeHtml(entry.term)}</dt>
                              <dd style="margin:0.1rem 0 0;color:var(--indigo-700);font-size:0.92rem;">${escapeHtml(entry.def)}</dd>
                            </div>
                          `
                            )
                            .join('')}
                        </dl>`
                      : `<p class="muted">Aucun mot de lexique supplémentaire pour cette fiche.</p>`
                  }
                </div>
              </div>
            </section>

            ${renderFlashcardsSection(lesson)}

            <section class="lesson-footer-nav" aria-label="Validation et leçon suivante">
              <div class="lesson-complete-bar">
                <div>
                  <strong>Tu as fini ce chapitre ?</strong>
                  <p class="muted" style="font-size:0.88rem;">Enregistre ta progression pour suivre ton avancement dans le programme.</p>
                </div>
                <button type="button" class="btn ${isDone ? 'btn-soft' : 'btn-primary'}" id="complete-bottom-btn" aria-pressed="${isDone}">
                  ${renderIcon('check', { size: 16 })}
                  <span>${isDone ? 'Leçon terminée' : 'Marquer comme terminé'}</span>
                </button>
              </div>
              ${
                nextLesson
                  ? `<a href="#/lecon/${encodeURIComponent(nextLesson.id)}" class="card card-interactive next-lesson-card">
                      <span class="muted" style="font-size:0.8rem;font-weight:700;">Chapitre suivant (${chapterNum + 1} / ${totalSubjectChapters})</span>
                      <strong style="font-size:1.05rem;color:var(--indigo-900);">Leçon suivante → ${escapeHtml(nextLesson.title)}</strong>
                    </a>`
                  : ''
              }
            </section>
          </article>
        </div>
      </div>
    </div>
  `;
}

export function bindLessonView(container, store, lessonId) {
  const lesson = store.getLessonById(lessonId);
  if (!lesson) return;

  bindBreadcrumbShare(container, {
    title: `Daraji — ${lesson.title}`,
    text: `Réviser « ${lesson.title} » sur Daraji`
  });

  bindQuizWidget(container, lesson, store);
  bindFlashcardsWidget(container, lesson, store);
  bindLessonAudioPlayer(container, lesson);

  container.querySelectorAll('[data-toc-target]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.dataset.tocTarget);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  let scale = 1;
  const paper = container.querySelector('#lesson-paper');
  const zoomLabel = container.querySelector('#zoom-level-label');
  const applyZoom = () => {
    if (paper) paper.style.setProperty('--reader-scale', String(scale));
    if (zoomLabel) zoomLabel.textContent = `${Math.round(scale * 100)}%`;
  };

  container.querySelector('#zoom-in-btn')?.addEventListener('click', () => {
    scale = Math.min(1.4, +(scale + 0.1).toFixed(1));
    applyZoom();
  });
  container.querySelector('#zoom-out-btn')?.addEventListener('click', () => {
    scale = Math.max(0.8, +(scale - 0.1).toFixed(1));
    applyZoom();
  });

  const shell = container.querySelector('#lesson-shell');
  const fsBtn = container.querySelector('#fullscreen-btn');
  fsBtn?.addEventListener('click', () => {
    const active = shell.classList.toggle('is-fullscreen');
    fsBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    fsBtn.innerHTML = active
      ? `${renderIcon('minimize', { size: 15 })} <span>Quitter plein écran</span>`
      : `${renderIcon('maximize', { size: 15 })} <span>Plein écran</span>`;
  });

  const offlineBtn = container.querySelector('#offline-toggle-btn');
  const lessonKb = store.estimateLessonKb(lesson);
  offlineBtn?.addEventListener('click', () => {
    const added = store.toggleOffline(lesson.id);
    offlineBtn.className = `btn ${added ? 'btn-soft' : 'btn-outline'} btn-sm`;
    offlineBtn.innerHTML = `${renderIcon(added ? 'check' : 'download', { size: 15 })} <span>${added ? 'Disponible hors ligne' : `Enregistrer hors ligne (~${lessonKb} Ko)`}</span>`;
    offlineBtn.setAttribute('aria-pressed', String(added));
    showToast(added ? `Leçon disponible hors ligne (~${lessonKb} Ko).` : 'Leçon retirée du stockage hors ligne.');
  });

  const favBtn = container.querySelector('#favorite-toggle-btn');
  favBtn?.addEventListener('click', () => {
    const added = store.toggleFavorite(lesson.id);
    favBtn.className = `btn ${added ? 'btn-coral' : 'btn-outline'} btn-sm`;
    favBtn.innerHTML = `${renderIcon('star', { size: 15, filled: added })} <span>Favori</span>`;
    favBtn.setAttribute('aria-pressed', String(added));
    showToast(added ? 'Ajouté à tes favoris.' : 'Retiré de tes favoris.');
  });

  const completeBtn = container.querySelector('#complete-toggle-btn');
  const completeBottomBtn = container.querySelector('#complete-bottom-btn');
  const syncCompleteButtons = (added) => {
    if (completeBtn) {
      completeBtn.className = `btn ${added ? 'btn-soft' : 'btn-indigo'} btn-sm`;
      completeBtn.innerHTML = `${renderIcon('check', { size: 15 })} <span>${added ? 'Terminé' : 'Marquer terminé'}</span>`;
      completeBtn.setAttribute('aria-pressed', String(added));
    }
    if (completeBottomBtn) {
      completeBottomBtn.className = `btn ${added ? 'btn-soft' : 'btn-primary'}`;
      completeBottomBtn.innerHTML = `${renderIcon('check', { size: 16 })} <span>${added ? 'Leçon terminée' : 'Marquer comme terminé'}</span>`;
      completeBottomBtn.setAttribute('aria-pressed', String(added));
    }
  };
  const handleToggleComplete = () => {
    const added = store.toggleCompleted(lesson.id);
    syncCompleteButtons(added);
    showToast(added ? 'Bravo ! Leçon marquée comme terminée.' : 'Statut « terminé » retiré.');
  };
  completeBtn?.addEventListener('click', handleToggleComplete);
  completeBottomBtn?.addEventListener('click', handleToggleComplete);

  container.querySelector('#lesson-share-btn')?.addEventListener('click', () => {
    shareCurrentPage({
      title: `Daraji — ${lesson.title}`,
      text: `Découvre cette leçon sur Daraji : ${lesson.title}`,
      onSuccess: (msg) => showToast(msg)
    });
  });

  const exercisesSection = container.querySelector('#bloc-exercices');
  const exercisesBody = container.querySelector('#exercises-section-body');
  if (exercisesSection && exercisesBody && lesson.exercises?.length) {
    const allExercises = lesson.exercises;
    const pageSize = getExercisesPerPage(lesson);
    const totalPages = Math.max(1, Math.ceil(allExercises.length / pageSize));
    const exUi = getExerciseUiState(lesson);

    const renderExercisesPage = (scrollToList = false) => {
      const startIdx = (exUi.page - 1) * pageSize;
      const visible = allExercises.slice(startIdx, startIdx + pageSize);
      exercisesBody.innerHTML = `
        ${renderPaginationBar('top', exUi.page, totalPages, allExercises.length, pageSize)}
        <div id="exercises-list">
          ${renderExerciseCardsHtml(visible, startIdx, exUi.expanded)}
        </div>
        ${renderPaginationBar('bottom', exUi.page, totalPages, allExercises.length, pageSize)}
      `;
      if (scrollToList) {
        exercisesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    exercisesBody.addEventListener('click', (e) => {
      const solBtn = e.target.closest('.toggle-solution-btn');
      if (solBtn) {
        const box = exercisesBody.querySelector(`#${solBtn.dataset.target}`);
        if (!box) return;
        const hidden = box.hidden;
        box.hidden = !hidden;
        const idx = Number(solBtn.dataset.exerciseIndex);
        if (Number.isFinite(idx)) {
          if (hidden) exUi.expanded.add(idx);
          else exUi.expanded.delete(idx);
        }
        solBtn.setAttribute('aria-expanded', hidden ? 'true' : 'false');
        solBtn.textContent = hidden ? 'Masquer la correction' : 'Afficher la correction détaillée';
        return;
      }

      const prevBtn = e.target.closest('.exercise-page-prev');
      if (prevBtn && exUi.page > 1) {
        exUi.page -= 1;
        renderExercisesPage(true);
        return;
      }

      const nextBtn = e.target.closest('.exercise-page-next');
      if (nextBtn && exUi.page < totalPages) {
        exUi.page += 1;
        renderExercisesPage(true);
      }
    });
  }

  // Fin de bindLessonView
}
