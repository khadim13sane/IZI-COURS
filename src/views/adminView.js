import { renderBreadcrumb } from '../components/breadcrumb.js';
import { showToast } from '../components/toast.js';
import { escapeHtml } from '../utils/dom.js';

let activeAdminTab = 'lessons';
let editingLessonId = '';

const SUBJECT_ICON_CHOICES = [
  { key: 'book', label: 'Livre (Général)' },
  { key: 'math', label: 'Mathématiques / Géométrie' },
  { key: 'french', label: 'Français / Rédaction' },
  { key: 'history', label: 'Histoire' },
  { key: 'geography', label: 'Géographie' },
  { key: 'english', label: 'Langues / Anglais' },
  { key: 'physics', label: 'Physique-Chimie' },
  { key: 'svt', label: 'SVT / Sciences' },
  { key: 'economy', label: 'Économie' },
  { key: 'philosophy', label: 'Philosophie' }
];

const ADMIN_STORAGE_KEY = 'daraji_is_admin';
let memoryAdminFlag = false;

export function getExpectedAdminPin() {
  if (typeof window !== 'undefined' && window.__DARAJI_ADMIN_PIN) {
    return String(window.__DARAJI_ADMIN_PIN);
  }
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_ADMIN_PIN) {
      return String(import.meta.env.VITE_ADMIN_PIN);
    }
  } catch {
    // ignore env lookup errors
  }
  return '2026';
}

export function isAdminMode() {
  if (memoryAdminFlag) return true;
  try {
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem(ADMIN_STORAGE_KEY) === '1') {
      return true;
    }
  } catch {
    // ignore
  }
  try {
    if (typeof localStorage !== 'undefined' && localStorage.getItem(ADMIN_STORAGE_KEY) === '1') {
      return true;
    }
  } catch {
    // ignore
  }
  return false;
}

export function setAdminMode(active) {
  memoryAdminFlag = Boolean(active);
  const val = active ? '1' : '';
  try {
    if (typeof sessionStorage !== 'undefined') {
      if (active) sessionStorage.setItem(ADMIN_STORAGE_KEY, val);
      else sessionStorage.removeItem(ADMIN_STORAGE_KEY);
    }
  } catch {
    // ignore
  }
  try {
    if (typeof localStorage !== 'undefined') {
      if (active) localStorage.setItem(ADMIN_STORAGE_KEY, val);
      else localStorage.removeItem(ADMIN_STORAGE_KEY);
    }
  } catch {
    // ignore
  }
}

export function renderAdminView(store) {
  if (!isAdminMode()) {
    return `
      <div class="container">
        ${renderBreadcrumb([{ label: 'Accueil', href: '#/' }, { label: 'Administration' }])}
        <section class="section" style="padding-top:1.5rem;">
          <article class="card stack-md" id="admin-pin-card" style="max-width:440px;margin:0 auto;">
            <div class="cluster">
              <span class="badge badge-violet">Accès réservé</span>
            </div>
            <h1>Espace Administration</h1>
            <p class="muted" style="font-size:0.92rem;">
              Entre le code PIN administrateur pour gérer les contenus et la section « À la une ».
            </p>
            <form id="admin-pin-form" class="stack-sm">
              <div class="form-field">
                <label for="admin-pin-input">Code PIN</label>
                <input
                  id="admin-pin-input"
                  type="password"
                  inputmode="numeric"
                  class="input"
                  required
                  placeholder="Code PIN..."
                  autocomplete="off"
                />
              </div>
              <div class="cluster">
                <button type="submit" id="admin-pin-submit" class="btn btn-primary">Déverrouiller</button>
                <a href="#/" class="btn btn-outline btn-sm">Retour à l’accueil</a>
              </div>
            </form>
          </article>
        </section>
      </div>
    `;
  }

  const state = store.getState();
  const categories = store.getCategories();
  const editingLesson = editingLessonId ? store.getLessonById(editingLessonId) : null;

  return `
    <div class="container">
      ${renderBreadcrumb([{ label: 'Accueil', href: '#/' }, { label: 'Administration' }])}

      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div>
            <h1>Interface d’administration (Démo locale)</h1>
            <p class="muted">Ajoute et modifie les classes, matières, leçons, documents, quiz et contenus « À la une ». Les modifications sont sauvegardées dans ton navigateur.</p>
          </div>
          <div class="cluster">
            <button type="button" id="admin-logout-btn" class="btn btn-outline btn-sm">Quitter mode Admin</button>
            <button type="button" id="admin-reset-btn" class="btn btn-danger btn-sm">Réinitialiser les données démo</button>
          </div>
        </div>

        <div class="tabs" role="tablist" aria-label="Sections d'administration">
          <button type="button" class="tab-btn ${activeAdminTab === 'lessons' ? 'is-active' : ''}" data-admin-tab="lessons">Leçons &amp; Documents</button>
          <button type="button" class="tab-btn ${activeAdminTab === 'quiz' ? 'is-active' : ''}" data-admin-tab="quiz">Quiz</button>
          <button type="button" class="tab-btn ${activeAdminTab === 'featured' ? 'is-active' : ''}" data-admin-tab="featured">À la une</button>
          <button type="button" class="tab-btn ${activeAdminTab === 'classes' ? 'is-active' : ''}" data-admin-tab="classes">Classes &amp; Matières</button>
        </div>

        ${
          activeAdminTab === 'lessons'
            ? `<div class="grid grid-2">
                <form id="admin-lesson-form" class="card">
                  <h2>${editingLesson ? 'Modifier une leçon' : 'Ajouter une leçon / un document'}</h2>
                  <input type="hidden" name="id" value="${escapeHtml(editingLesson?.id || '')}" />
                  <div class="form-grid">
                    <div class="form-field">
                      <label for="adm-title">Titre</label>
                      <input id="adm-title" name="title" class="input" required value="${escapeHtml(editingLesson?.title || '')}" placeholder="Ex : Les fractions et nombres rationnels" />
                    </div>
                    <div class="grid grid-3">
                      <div class="form-field">
                        <label for="adm-class">Classe</label>
                        <select id="adm-class" name="classId" class="select">
                          ${state.classes
                            .map((c) => `<option value="${escapeHtml(c.id)}" ${c.id === (editingLesson?.classId || '3eme') ? 'selected' : ''}>${escapeHtml(c.name)}</option>`)
                            .join('')}
                        </select>
                      </div>
                      <div class="form-field">
                        <label for="adm-subject">Matière</label>
                        <select id="adm-subject" name="subjectId" class="select">
                          ${state.subjects
                            .map((s) => `<option value="${escapeHtml(s.id)}" ${s.id === (editingLesson?.subjectId || 'mathematiques') ? 'selected' : ''}>${escapeHtml(s.name)}</option>`)
                            .join('')}
                        </select>
                      </div>
                      <div class="form-field">
                        <label for="adm-cat">Catégorie</label>
                        <select id="adm-cat" name="categoryId" class="select">
                          ${categories
                            .map((cat) => `<option value="${escapeHtml(cat.id)}" ${cat.id === (editingLesson?.categoryId || 'cours') ? 'selected' : ''}>${escapeHtml(cat.name)}</option>`)
                            .join('')}
                        </select>
                      </div>
                    </div>
                    <div class="grid grid-2">
                      <div class="form-field">
                        <label for="adm-chapter">Chapitre</label>
                        <input id="adm-chapter" name="chapter" class="input" value="${escapeHtml(editingLesson?.chapter || 'Chapitre 1 · Démonstration')}" />
                      </div>
                      <div class="form-field">
                        <label for="adm-duration">Durée estimée</label>
                        <input id="adm-duration" name="duration" class="input" value="${escapeHtml(editingLesson?.duration || '25 min')}" />
                      </div>
                    </div>
                    <div class="form-field">
                      <label for="adm-desc">Courte description</label>
                      <input id="adm-desc" name="description" class="input" required value="${escapeHtml(editingLesson?.description || '')}" placeholder="Résumé affiché dans la liste" />
                    </div>
                    <div class="form-field">
                      <label for="adm-body">Explication principale de la leçon</label>
                      <textarea id="adm-body" name="body" class="textarea" required>${escapeHtml(
                        editingLesson?.sections?.[0]?.paragraphs?.join('\n\n') || ''
                      )}</textarea>
                    </div>
                    <div class="form-field">
                      <label for="adm-callout">Encadré « À retenir » (optionnel)</label>
                      <textarea id="adm-callout" name="retenir" class="textarea" style="min-height:70px;">${escapeHtml(
                        editingLesson?.memo?.[0] || ''
                      )}</textarea>
                    </div>
                    <div class="cluster">
                      <button type="submit" class="btn btn-primary">${editingLesson ? 'Mettre à jour' : 'Publier la leçon'}</button>
                      ${editingLesson ? `<button type="button" id="cancel-edit-lesson" class="btn btn-outline">Annuler l’édition</button>` : ''}
                    </div>
                  </div>
                </form>

                <div class="card">
                  <h2>Documents existants (${state.lessons.length})</h2>
                  <div class="stack-sm" style="max-height:560px;overflow-y:auto;">
                    ${state.lessons
                      .map((l) => {
                        const cls = store.getClassById(l.classId)?.name || l.classId;
                        const subj = store.getSubjectById(l.subjectId)?.name || l.subjectId;
                        return `
                          <div style="border:1px solid var(--indigo-100);border-radius:var(--radius-sm);padding:0.75rem;display:flex;justify-content:space-between;gap:0.75rem;align-items:center;">
                            <div>
                              <strong style="display:block;">${escapeHtml(l.title)}</strong>
                              <span class="muted" style="font-size:0.82rem;">${escapeHtml(cls)} · ${escapeHtml(subj)} · ${escapeHtml(l.categoryId)}</span>
                            </div>
                            <div class="cluster" style="flex-shrink:0;">
                              <a href="#/lecon/${encodeURIComponent(l.id)}" class="btn btn-outline btn-sm">Voir</a>
                              <button type="button" class="btn btn-soft btn-sm edit-lesson-btn" data-id="${escapeHtml(l.id)}">Modifier</button>
                              <button type="button" class="btn btn-danger btn-sm delete-lesson-btn" data-id="${escapeHtml(l.id)}">Suppr.</button>
                            </div>
                          </div>
                        `;
                      })
                      .join('')}
                  </div>
                </div>
              </div>`
            : ''
        }

        ${
          activeAdminTab === 'quiz'
            ? `<form id="admin-quiz-form" class="card" style="max-width:720px;">
                <h2>Ajouter une question de quiz à une leçon</h2>
                <div class="form-grid">
                  <div class="form-field">
                    <label for="quiz-lesson">Leçon cible</label>
                    <select id="quiz-lesson" name="lessonId" class="select">
                      ${state.lessons.map((l) => `<option value="${escapeHtml(l.id)}">${escapeHtml(l.title)}</option>`).join('')}
                    </select>
                  </div>
                  <div class="form-field">
                    <label for="quiz-q">Question</label>
                    <input id="quiz-q" name="question" class="input" required placeholder="Ex : Combien vaut 5² ?" />
                  </div>
                  <div class="grid grid-3">
                    <div class="form-field">
                      <label for="quiz-a">Option A</label>
                      <input id="quiz-a" name="opt0" class="input" required />
                    </div>
                    <div class="form-field">
                      <label for="quiz-b">Option B</label>
                      <input id="quiz-b" name="opt1" class="input" required />
                    </div>
                    <div class="form-field">
                      <label for="quiz-c">Option C</label>
                      <input id="quiz-c" name="opt2" class="input" required />
                    </div>
                  </div>
                  <div class="grid grid-2">
                    <div class="form-field">
                      <label for="quiz-correct">Bonne réponse</label>
                      <select id="quiz-correct" name="correctIndex" class="select">
                        <option value="0">Option A</option>
                        <option value="1">Option B</option>
                        <option value="2">Option C</option>
                      </select>
                    </div>
                    <div class="form-field">
                      <label for="quiz-exp">Explication du corrigé</label>
                      <input id="quiz-exp" name="explanation" class="input" required placeholder="Pourquoi cette réponse est juste" />
                    </div>
                  </div>
                  <button type="submit" class="btn btn-primary" style="justify-self:start;">Ajouter la question au quiz</button>
                </div>
              </form>`
            : ''
        }

        ${
          activeAdminTab === 'featured'
            ? `<div class="grid grid-2">
                <form id="admin-featured-form" class="card">
                  <h2>Ajouter un contenu « À la une »</h2>
                  <div class="form-grid">
                    <div class="form-field">
                      <label for="feat-tag">Étiquette</label>
                      <input id="feat-tag" name="tag" class="input" required placeholder="Ex : Fiche révision · Terminale" />
                    </div>
                    <div class="form-field">
                      <label for="feat-title">Titre</label>
                      <input id="feat-title" name="title" class="input" required />
                    </div>
                    <div class="form-field">
                      <label for="feat-desc">Description</label>
                      <textarea id="feat-desc" name="description" class="textarea" required style="min-height:70px;"></textarea>
                    </div>
                    <div class="form-field">
                      <label for="feat-lesson">Leçon liée</label>
                      <select id="feat-lesson" name="lessonId" class="select">
                        ${state.lessons.map((l) => `<option value="${escapeHtml(l.id)}">${escapeHtml(l.title)}</option>`).join('')}
                      </select>
                    </div>
                    <button type="submit" class="btn btn-primary">Ajouter à « À la une »</button>
                  </div>
                </form>

                <div class="card">
                  <h2>Éléments « À la une » (${state.featured.length})</h2>
                  <div class="stack-sm">
                    ${state.featured
                      .map(
                        (f) => `
                        <div style="border:1px solid var(--indigo-100);border-radius:var(--radius-sm);padding:0.75rem;display:flex;justify-content:space-between;gap:0.75rem;align-items:center;">
                          <div>
                            <strong>${escapeHtml(f.title)}</strong>
                            <div class="muted" style="font-size:0.82rem;">${escapeHtml(f.tag)}</div>
                          </div>
                          <button type="button" class="btn btn-danger btn-sm delete-feat-btn" data-id="${escapeHtml(f.id)}">Retirer</button>
                        </div>
                      `
                      )
                      .join('')}
                  </div>
                </div>
              </div>`
            : ''
        }

        ${
          activeAdminTab === 'classes'
            ? `<div class="grid grid-2">
                <form id="admin-class-form" class="card">
                  <h2>Modifier une classe</h2>
                  <div class="form-grid">
                    <div class="form-field">
                      <label for="cls-select">Classe</label>
                      <select id="cls-select" name="id" class="select">
                        ${state.classes.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('')}
                      </select>
                    </div>
                    <div class="form-field">
                      <label for="cls-badge">Sous-titre / badge</label>
                      <input id="cls-badge" name="badge" class="input" value="${escapeHtml(state.classes[0]?.badge || '')}" required />
                    </div>
                    <div class="form-field">
                      <label for="cls-desc">Description</label>
                      <textarea id="cls-desc" name="description" class="textarea" style="min-height:70px;" required>${escapeHtml(state.classes[0]?.description || '')}</textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Mettre à jour la classe</button>
                  </div>
                </form>

                <form id="admin-subject-form" class="card">
                  <h2>Ajouter ou modifier une matière</h2>
                  <div class="form-grid">
                    <div class="grid grid-2">
                      <div class="form-field">
                        <label for="subj-name">Nom de la matière</label>
                        <input id="subj-name" name="name" class="input" required placeholder="Ex : Informatique" />
                      </div>
                      <div class="form-field">
                        <label for="subj-icon">Icône vectorielle</label>
                        <select id="subj-icon" name="iconKey" class="select">
                          ${SUBJECT_ICON_CHOICES.map((opt) => `<option value="${opt.key}">${escapeHtml(opt.label)}</option>`).join('')}
                        </select>
                      </div>
                    </div>
                    <div class="form-field">
                      <label for="subj-summary">Description</label>
                      <input id="subj-summary" name="summary" class="input" required placeholder="Algorithmique, tableur et culture numérique." />
                    </div>
                    <button type="submit" class="btn btn-primary">Enregistrer la matière</button>
                  </div>
                </form>
              </div>`
            : ''
        }
      </section>
    </div>
  `;
}

export function bindAdminView(container, store, rerender) {
  const pinForm = container.querySelector('#admin-pin-form');
  if (pinForm) {
    pinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = container.querySelector('#admin-pin-input');
      const val = (input?.value || '').trim();
      if (val && val === getExpectedAdminPin()) {
        setAdminMode(true);
        showToast('Mode Admin activé sur ce navigateur.');
        rerender();
      } else {
        showToast('Code PIN incorrect.');
        input?.focus();
      }
    });
    return;
  }

  container.querySelector('#admin-logout-btn')?.addEventListener('click', () => {
    setAdminMode(false);
    showToast('Mode Admin quitté.');
    rerender();
  });

  container.querySelectorAll('[data-admin-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAdminTab = btn.dataset.adminTab;
      rerender();
    });
  });

  container.querySelector('#admin-reset-btn')?.addEventListener('click', () => {
    store.resetDemoData();
    editingLessonId = '';
    showToast('Catalogue de démonstration réinitialisé.');
    rerender();
  });

  const lessonForm = container.querySelector('#admin-lesson-form');
  lessonForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(lessonForm);
    const existingId = String(fd.get('id') || '').trim();
    const existing = existingId ? store.getLessonById(existingId) : null;
    const title = String(fd.get('title') || '').trim();
    const body = String(fd.get('body') || '').trim();
    const retenir = String(fd.get('retenir') || '').trim();

    const newId = existingId || `demo-${Date.now().toString(36)}`;

    const lessonObj = {
      ...(existing || {}),
      id: newId,
      isDemo: true,
      classId: String(fd.get('classId')),
      subjectId: String(fd.get('subjectId')),
      categoryId: String(fd.get('categoryId')),
      chapter: String(fd.get('chapter') || 'Chapitre démo').trim(),
      duration: String(fd.get('duration') || '25 min').trim(),
      title,
      description: String(fd.get('description') || '').trim(),
      offlineReady: true,
      objectives: existing?.objectives || [`Comprendre les points clés de « ${title} ».`],
      prerequisites: existing?.prerequisites || ['Notions de base du chapitre précédent.'],
      sections: [
        {
          id: 'sec-admin-1',
          title: '1. Explication de la leçon',
          paragraphs: body.split(/\n\s*\n/).filter(Boolean),
          callouts: retenir
            ? [{ type: 'retenir', title: 'À retenir', body: retenir }]
            : existing?.sections?.[0]?.callouts || []
        },
        ...(existing?.sections?.slice(1) || [])
      ],
      quiz: existing?.quiz || [],
      exercises: existing?.exercises || [],
      memo: retenir ? [retenir] : existing?.memo || [],
      lexicon: existing?.lexicon || []
    };

    store.upsertLesson(lessonObj);
    editingLessonId = '';
    showToast(existing ? 'Leçon mise à jour.' : 'Nouvelle leçon ajoutée au catalogue !');
    rerender();
  });

  container.querySelector('#cancel-edit-lesson')?.addEventListener('click', () => {
    editingLessonId = '';
    rerender();
  });

  container.querySelectorAll('.edit-lesson-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      editingLessonId = btn.dataset.id;
      rerender();
    });
  });

  container.querySelectorAll('.delete-lesson-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.deleteLesson(btn.dataset.id);
      if (editingLessonId === btn.dataset.id) editingLessonId = '';
      showToast('Document supprimé.');
      rerender();
    });
  });

  const quizForm = container.querySelector('#admin-quiz-form');
  quizForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(quizForm);
    const lesson = store.getLessonById(String(fd.get('lessonId')));
    if (!lesson) return;
    const updatedQuiz = [
      ...(lesson.quiz || []),
      {
        id: `q-${Date.now().toString(36)}`,
        question: String(fd.get('question')).trim(),
        options: [
          String(fd.get('opt0')).trim(),
          String(fd.get('opt1')).trim(),
          String(fd.get('opt2')).trim()
        ],
        correctIndex: Number(fd.get('correctIndex')),
        explanation: String(fd.get('explanation')).trim()
      }
    ];
    store.upsertLesson({ ...lesson, quiz: updatedQuiz });
    showToast('Question ajoutée au quiz de la leçon !');
    quizForm.reset();
  });

  const featForm = container.querySelector('#admin-featured-form');
  featForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(featForm);
    store.upsertFeatured({
      id: `feat-${Date.now().toString(36)}`,
      tag: String(fd.get('tag')).trim(),
      title: String(fd.get('title')).trim(),
      description: String(fd.get('description')).trim(),
      image: './assets/images/exam-prep.jpg',
      imageAlt: 'Illustration de révision scolaire Daraji',
      lessonId: String(fd.get('lessonId'))
    });
    showToast('Ajouté à « À la une » !');
    rerender();
  });

  container.querySelectorAll('.delete-feat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.deleteFeatured(btn.dataset.id);
      showToast('Retiré de « À la une ».');
      rerender();
    });
  });

  const clsSelect = container.querySelector('#cls-select');
  clsSelect?.addEventListener('change', () => {
    const cls = store.getClassById(clsSelect.value);
    if (!cls) return;
    container.querySelector('#cls-badge').value = cls.badge;
    container.querySelector('#cls-desc').value = cls.description;
  });

  const clsForm = container.querySelector('#admin-class-form');
  clsForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(clsForm);
    store.upsertClass({
      id: String(fd.get('id')),
      badge: String(fd.get('badge')).trim(),
      description: String(fd.get('description')).trim()
    });
    showToast('Classe mise à jour.');
  });

  const subjForm = container.querySelector('#admin-subject-form');
  subjForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(subjForm);
    const name = String(fd.get('name')).trim();
    const id = name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-');

    store.upsertSubject({
      id,
      name,
      iconKey: String(fd.get('iconKey') || 'book'),
      color: 'violet',
      summary: String(fd.get('summary')).trim()
    });
    ['3eme', 'terminale'].forEach((cid) => {
      const cls = store.getClassById(cid);
      if (cls && !cls.subjects.includes(id)) {
        store.upsertClass({ id: cid, subjects: [...cls.subjects, id] });
      }
    });
    showToast(`Matière « ${name} » enregistrée !`);
    subjForm.reset();
  });
}
