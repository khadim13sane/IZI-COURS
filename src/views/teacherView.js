import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { buildQuestionPool } from '../components/quizWidget.js';
import { renderIcon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { escapeHtml } from '../utils/dom.js';
import { formatMathInline } from '../utils/mathFormat.js';
import {
  createCloudAssignment,
  submitCloudAssignment,
  fetchCloudSubmissionsByCodes
} from '../lib/cloud.js';

function encodeQuery(params) {
  return Object.entries(params)
    .filter(([, val]) => val !== undefined && val !== null && val !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
    .join('&');
}

export function buildAssignmentUrl(assignment) {
  const base =
    typeof window !== 'undefined' && window.location
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://daraji.sn/';
  const query = encodeQuery({
    id: assignment.id,
    prof: assignment.teacherName,
    classe: assignment.className,
    niveau: assignment.classId,
    matiere: assignment.subjectId,
    lecons: (assignment.lessonIds || []).join(','),
    nb: assignment.questionCount || 5,
    limite: assignment.deadline || ''
  });
  return `${base}#/devoir?${query}`;
}

function buildAssignmentQuestions(store, lessonIds, count) {
  const targetCount = Number(count) === 10 ? 10 : 5;
  const lessons = (lessonIds || [])
    .map((id) => store.getLessonById(id))
    .filter((l) => l && l.quiz?.length);

  if (!lessons.length) return [];

  if (lessons.length === 1) {
    return buildQuestionPool(lessons[0], store, targetCount);
  }

  const perLesson = Math.ceil(targetCount / lessons.length);
  const combined = [];
  const seen = new Set();

  lessons.forEach((lesson) => {
    const pool = buildQuestionPool(lesson, store, perLesson);
    pool.forEach((q) => {
      if (combined.length < targetCount && !seen.has(q.question)) {
        seen.add(q.question);
        combined.push(q);
      }
    });
  });

  if (combined.length < targetCount) {
    const extra = buildQuestionPool(lessons[0], store, targetCount);
    extra.forEach((q) => {
      if (combined.length < targetCount && !seen.has(q.question)) {
        seen.add(q.question);
        combined.push(q);
      }
    });
  }

  return combined.slice(0, targetCount);
}

function computeAssignmentStats(assignment) {
  const subs = Array.isArray(assignment.submissions) ? assignment.submissions : [];
  const count = subs.length;
  if (!count) {
    return { count: 0, avgOutOf20: null, topMissed: [] };
  }
  const sum20 = subs.reduce((acc, s) => {
    const ratio = s.total > 0 ? (s.score / s.total) * 20 : 0;
    return acc + ratio;
  }, 0);
  const avgOutOf20 = Math.round((sum20 / count) * 10) / 10;

  const missMap = new Map();
  subs.forEach((s) => {
    (s.wrongQuestions || []).forEach((qText) => {
      missMap.set(qText, (missMap.get(qText) || 0) + 1);
    });
  });
  const topMissed = [...missMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([question, misses]) => ({ question, misses }));

  return { count, avgOutOf20, topMissed };
}

let draftTeacherState = null;

function initDraftTeacherState(store, params = {}) {
  const preLesson = params.lecon ? store.getLessonById(params.lecon) : null;
  const { classes, subjects } = store.getState();
  const classId = preLesson?.classId || classes[3]?.id || '3eme';
  const subjectId = preLesson?.subjectId || subjects[0]?.id || 'maths';
  const available = store
    .getLessonsByFilter({ classId, subjectId })
    .filter((l) => l.quiz?.length);

  return {
    teacherName: '',
    className: store.getClassById(classId)?.name ? `${store.getClassById(classId).name} A` : '3ème A',
    classId,
    subjectId,
    lessonIds: preLesson ? [preLesson.id] : available[0] ? [available[0].id] : [],
    questionCount: 5,
    deadline: '',
    lastCreated: null
  };
}

export function renderTeacherView(store, params = {}) {
  if (!draftTeacherState || (params.lecon && !draftTeacherState.lessonIds.includes(params.lecon))) {
    draftTeacherState = initDraftTeacherState(store, params);
  }

  const { classes, subjects, teacherAssignments = [] } = store.getState();
  const quizLessons = store
    .getLessonsByFilter({ classId: draftTeacherState.classId, subjectId: draftTeacherState.subjectId })
    .filter((l) => l.quiz?.length);

  return `
    <div class="container">
      ${renderBreadcrumb(
        [{ label: 'Accueil', href: '#/' }, { label: 'Espace Prof · Donner un devoir' }],
        {
          title: 'DaradjiSN — Espace Professeur',
          text: 'Créez un devoir chronométré en 1 clic et envoyez-le sur WhatsApp.'
        }
      )}

      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div>
            <div class="cluster" style="margin-bottom:0.4rem;">
              <span class="badge badge-violet">100% Gratuit</span>
              <span class="badge badge-indigo">Sans inscription complexe</span>
            </div>
            <h1>Espace Prof · Donner un devoir en 1 clic</h1>
            <p class="muted">
              Préparez un devoir de 5 ou 10 questions en 30 secondes à partir du programme officiel, puis partagez le lien unique sur le groupe WhatsApp de votre classe.
            </p>
          </div>
          <a href="#/recherche" class="btn btn-outline btn-sm">Explorer les ressources</a>
        </div>

        <article class="card stack-md" id="prof-create-card" style="margin-bottom:1.5rem;">
          <h2>1. Créer un devoir en 30 secondes</h2>
          <form id="prof-create-form" class="stack-md">
            <div class="grid grid-2">
              <div class="form-field">
                <label for="prof-name">Nom du professeur</label>
                <input
                  id="prof-name"
                  type="text"
                  class="input"
                  required
                  placeholder="Ex. M. Diallo, Mme Ndiaye..."
                  value="${escapeHtml(draftTeacherState.teacherName)}"
                />
              </div>
              <div class="form-field">
                <label for="prof-class-label">Nom de la classe</label>
                <input
                  id="prof-class-label"
                  type="text"
                  class="input"
                  required
                  placeholder="Ex. 3ème A, Tle S2..."
                  value="${escapeHtml(draftTeacherState.className)}"
                />
              </div>
            </div>

            <div class="grid grid-3">
              <div class="form-field">
                <label for="prof-class-id">Niveau</label>
                <select id="prof-class-id" class="select">
                  ${classes
                    .map(
                      (c) =>
                        `<option value="${escapeHtml(c.id)}" ${c.id === draftTeacherState.classId ? 'selected' : ''}>${escapeHtml(c.name)}</option>`
                    )
                    .join('')}
                </select>
              </div>
              <div class="form-field">
                <label for="prof-subject-id">Matière</label>
                <select id="prof-subject-id" class="select">
                  ${subjects
                    .map(
                      (s) =>
                        `<option value="${escapeHtml(s.id)}" ${s.id === draftTeacherState.subjectId ? 'selected' : ''}>${escapeHtml(s.name)}</option>`
                    )
                    .join('')}
                </select>
              </div>
              <div class="form-field">
                <label for="prof-question-count">Format du quiz</label>
                <select id="prof-question-count" class="select">
                  <option value="5" ${Number(draftTeacherState.questionCount) === 5 ? 'selected' : ''}>5 questions (Rapide)</option>
                  <option value="10" ${Number(draftTeacherState.questionCount) === 10 ? 'selected' : ''}>10 questions (Complet)</option>
                </select>
              </div>
            </div>

            <div class="form-field">
              <label>Leçons à inclure (1 à 2 leçons)</label>
              <div id="prof-lessons-picker" class="grid grid-2" style="gap:0.5rem;">
                ${
                  quizLessons.length
                    ? quizLessons
                        .map((l) => {
                          const checked = draftTeacherState.lessonIds.includes(l.id);
                          return `
                            <label class="card" style="padding:0.65rem 0.85rem;cursor:pointer;display:flex;flex-direction:row;align-items:center;justify-content:flex-start;text-align:left;gap:0.75rem;min-height:52px;border-color:${checked ? 'var(--violet-600)' : 'var(--border)'};">
                              <input type="checkbox" name="prof-lesson" value="${escapeHtml(l.id)}" ${checked ? 'checked' : ''} style="flex:0 0 auto;width:22px;height:22px;margin:0;" />
                              <span style="font-size:0.9rem;font-weight:600;">${escapeHtml(l.title)}</span>
                            </label>
                          `;
                        })
                        .join('')
                    : `<p class="muted" style="font-size:0.9rem;">Aucune leçon avec quiz disponible pour cette combinaison. Essayez une autre matière ou classe.</p>`
                }
              </div>
            </div>

            <div class="form-field" style="max-width:260px;">
              <label for="prof-deadline">Date limite (optionnelle)</label>
              <input
                id="prof-deadline"
                type="date"
                class="input"
                value="${escapeHtml(draftTeacherState.deadline)}"
              />
            </div>

            <div class="cluster">
              <button type="submit" id="prof-generate-btn" class="btn btn-primary">
                ${renderIcon('quiz', { size: 17 })}
                <span>Générer le lien du devoir</span>
              </button>
            </div>
          </form>

          ${
            draftTeacherState.lastCreated
              ? (() => {
                  const link = buildAssignmentUrl(draftTeacherState.lastCreated);
                  return `
                    <div class="callout callout-info" id="prof-generated-link" style="margin-top:0.5rem;">
                      <strong>Lien unique du devoir prêt pour ${escapeHtml(draftTeacherState.lastCreated.className)} :</strong>
                      <div style="margin:0.45rem 0;word-break:break-all;font-size:0.86rem;">
                        <a href="#/devoir?${escapeHtml(link.split('#/devoir?')[1] || '')}">${escapeHtml(link)}</a>
                      </div>
                      <div class="cluster">
                        <button type="button" id="prof-send-wa-btn" class="btn btn-whatsapp btn-sm" data-wa-link="${escapeHtml(link)}">
                          ${renderIcon('share', { size: 15 })}
                          <span>Envoyer le devoir sur le groupe WhatsApp de la classe</span>
                        </button>
                        <button type="button" id="prof-copy-link-btn" class="btn btn-outline btn-sm" data-copy-link="${escapeHtml(link)}">
                          Copier le lien
                        </button>
                      </div>
                    </div>
                  `;
                })()
              : ''
          }
        </article>

        <article class="card stack-md" id="prof-dashboard">
          <div class="cluster" style="justify-content:space-between;">
            <div>
              <h2>2. Tableau de bord professeur</h2>
              <p class="muted" style="font-size:0.9rem;">
                Suivez les devoirs créés, la participation des élèves, la moyenne de la classe et les questions à retravailler au tableau.
              </p>
            </div>
            <span class="badge badge-violet">${teacherAssignments.length} devoir${teacherAssignments.length > 1 ? 's' : ''}</span>
          </div>

          ${
            teacherAssignments.length
              ? `<div class="stack-md">
                  ${teacherAssignments
                    .map((a) => {
                      const stats = computeAssignmentStats(a);
                      const subjName = store.getSubjectById(a.subjectId)?.name || a.subjectId;
                      const link = buildAssignmentUrl(a);
                      return `
                        <div class="card" style="padding:1rem;background:var(--bg-lavender-soft);">
                          <div class="cluster" style="justify-content:space-between;">
                            <div class="cluster">
                              <span class="badge badge-violet">${escapeHtml(a.className)}</span>
                              <span class="badge badge-indigo">${escapeHtml(subjName)}</span>
                              ${a.deadline ? `<span class="badge badge-coral">Limite : ${escapeHtml(a.deadline)}</span>` : ''}
                            </div>
                            <span class="muted" style="font-size:0.82rem;">Prof : ${escapeHtml(a.teacherName)} · ${a.questionCount} questions</span>
                          </div>

                          <div class="grid grid-3" style="margin-top:0.75rem;">
                            <div>
                              <div class="muted" style="font-size:0.78rem;">Participation</div>
                              <strong style="font-size:1.15rem;">${stats.count} élève${stats.count > 1 ? 's' : ''}</strong>
                            </div>
                            <div>
                              <div class="muted" style="font-size:0.78rem;">Moyenne de la classe</div>
                              <strong style="font-size:1.15rem;">${stats.avgOutOf20 !== null ? `${String(stats.avgOutOf20).replace('.', ',')} / 20` : 'En attente'}</strong>
                            </div>
                            <div style="display:flex;align-items:center;justify-content:flex-end;">
                              <a href="#/devoir?${escapeHtml(link.split('#/devoir?')[1] || '')}" class="btn btn-outline btn-sm">Aperçu élève</a>
                            </div>
                          </div>

                          ${
                            stats.topMissed.length
                              ? `<div style="margin-top:0.75rem;padding-top:0.65rem;border-top:1px solid var(--border);font-size:0.86rem;">
                                  <strong>Questions les plus ratées (à retravailler au tableau) :</strong>
                                  <ul style="margin:0.35rem 0 0 1.2rem;padding:0;">
                                    ${stats.topMissed
                                      .map(
                                        (m) =>
                                          `<li>${formatMathInline(m.question)} <span class="badge badge-coral">${m.misses} erreur${m.misses > 1 ? 's' : ''}</span></li>`
                                      )
                                      .join('')}
                                  </ul>
                                </div>`
                              : ''
                          }
                        </div>
                      `;
                    })
                    .join('')}
                </div>`
              : `<p class="muted" style="font-size:0.9rem;">Aucun devoir créé pour le moment. Remplissez le formulaire ci-dessus pour générer votre premier lien en 30 secondes.</p>`
          }
        </article>
      </section>
    </div>
  `;
}

export function bindTeacherView(container, store, params = {}, rerender = () => {}) {
  bindBreadcrumbShare(container, {
    title: 'DaradjiSN — Espace Professeur',
    text: 'Donnez un devoir chronométré en 1 clic sur DaradjiSN'
  });

  if (!draftTeacherState) {
    draftTeacherState = initDraftTeacherState(store, params);
  }

  container.querySelector('#prof-name')?.addEventListener('input', (e) => {
    draftTeacherState.teacherName = e.target.value;
  });
  container.querySelector('#prof-class-label')?.addEventListener('input', (e) => {
    draftTeacherState.className = e.target.value;
  });
  container.querySelector('#prof-deadline')?.addEventListener('change', (e) => {
    draftTeacherState.deadline = e.target.value;
  });
  container.querySelector('#prof-question-count')?.addEventListener('change', (e) => {
    draftTeacherState.questionCount = Number(e.target.value) === 10 ? 10 : 5;
  });

  container.querySelector('#prof-class-id')?.addEventListener('change', (e) => {
    draftTeacherState.classId = e.target.value;
    const cls = store.getClassById(draftTeacherState.classId);
    if (cls) draftTeacherState.className = `${cls.name} A`;
    const available = store
      .getLessonsByFilter({ classId: draftTeacherState.classId, subjectId: draftTeacherState.subjectId })
      .filter((l) => l.quiz?.length);
    draftTeacherState.lessonIds = available[0] ? [available[0].id] : [];
    rerender();
  });

  container.querySelector('#prof-subject-id')?.addEventListener('change', (e) => {
    draftTeacherState.subjectId = e.target.value;
    const available = store
      .getLessonsByFilter({ classId: draftTeacherState.classId, subjectId: draftTeacherState.subjectId })
      .filter((l) => l.quiz?.length);
    draftTeacherState.lessonIds = available[0] ? [available[0].id] : [];
    rerender();
  });

  container.querySelectorAll('input[name="prof-lesson"]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const checked = [...container.querySelectorAll('input[name="prof-lesson"]:checked')].map((el) => el.value);
      if (checked.length > 2) {
        cb.checked = false;
        showToast('Sélectionnez au maximum 2 leçons pour un devoir.');
        return;
      }
      draftTeacherState.lessonIds = checked;
    });
  });

  container.querySelector('#prof-create-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const teacherName = (draftTeacherState.teacherName || '').trim() || 'Professeur';
    const className = (draftTeacherState.className || '').trim() || 'Classe';
    if (!draftTeacherState.lessonIds.length) {
      showToast('Veuillez sélectionner au moins 1 leçon.');
      return;
    }

    const record = store.saveTeacherAssignment({
      teacherName,
      className,
      classId: draftTeacherState.classId,
      subjectId: draftTeacherState.subjectId,
      lessonIds: [...draftTeacherState.lessonIds],
      questionCount: draftTeacherState.questionCount,
      deadline: draftTeacherState.deadline
    });
    createCloudAssignment({
      code: record.id,
      teacherName,
      className,
      classId: draftTeacherState.classId,
      subjectId: draftTeacherState.subjectId,
      lessonIds: [...draftTeacherState.lessonIds],
      questionCount: draftTeacherState.questionCount,
      dueDate: draftTeacherState.deadline
    })
      .then((res) => {
        if (res?.ok && res.assignment?.teacherKey) store.setTeacherAssignmentKey(record.id, res.assignment.teacherKey);
      })
      .catch(() => null);
    draftTeacherState.lastCreated = record;
    showToast('Devoir créé et synchronisé ! Partagez le lien sur le groupe WhatsApp.');
    rerender();
  });

  container.querySelector('#prof-send-wa-btn')?.addEventListener('click', (e) => {
    const link = e.currentTarget.dataset.waLink;
    const a = draftTeacherState.lastCreated;
    if (!a || !link) return;
    const subjName = store.getSubjectById(a.subjectId)?.name || a.subjectId;
    const deadlineMsg = a.deadline ? ` (à rendre avant le ${a.deadline})` : '';
    const msg = `Devoir de ${subjName} donné par ${a.teacherName} pour la ${a.className}${deadlineMsg} : ${a.questionCount} questions en ligne sans inscription. Cliquez ici pour faire le devoir : ${link}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });

  container.querySelector('#prof-copy-link-btn')?.addEventListener('click', (e) => {
    const link = e.currentTarget.dataset.copyLink;
    if (!link) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(link).then(
        () => showToast('Lien du devoir copié.'),
        () => showToast('Lien prêt à être copié.')
      );
    } else {
      showToast('Lien prêt à être copié.');
    }
  });
  // Charger en arrière-plan les copies élèves synchronisées en ligne
  const existingAssignments = store.getTeacherAssignments();
  // Seul le prof lit les copies : chaque devoir part avec sa clé secrète.
  const ownedAssignments = existingAssignments
    .filter((a) => a.id)
    .map((a) => ({ code: a.id, key: a.teacherKey || '' }));
  if (ownedAssignments.length > 0 && !container.dataset.cloudSubsLoaded) {
    container.dataset.cloudSubsLoaded = '1';
    fetchCloudSubmissionsByCodes(ownedAssignments)
      .then((byCode) => {
        let added = 0;
        for (const a of existingAssignments) {
          const cloudSubs = byCode[a.id] || [];
          const existingKeys = new Set(
            (a.submissions || []).map((s) => `${s.studentName}|${s.score}|${s.total}`)
          );
          for (const cs of cloudSubs) {
            const key = `${cs.studentName}|${cs.score}|${cs.total}`;
            if (!existingKeys.has(key)) {
              store.recordAssignmentSubmission(a, {
                studentName: cs.studentName,
                score: cs.score,
                total: cs.total,
                wrongQuestions: cs.missedQuestions || []
              });
              existingKeys.add(key);
              added += 1;
            }
          }
        }
        if (added > 0) rerender();
      })
      .catch(() => null);
  }
}

/* =========================================================
   Expérience côté élève (#/devoir)
   ========================================================= */

export function renderAssignmentView(store, params = {}) {
  const assignmentId = params.id || 'demo-devoir';
  const prof = params.prof || 'M. Diallo';
  const classe = params.classe || '3ème A';
  const subjectId = params.matiere || 'maths';
  const lessonIds = (params.lecons || '').split(',').filter(Boolean);
  const count = Number(params.nb) === 10 ? 10 : 5;
  const deadline = params.limite || '';

  const questions = buildAssignmentQuestions(store, lessonIds, count);
  const subjName = store.getSubjectById(subjectId)?.name || subjectId;

  let existingAttempt = null;
  try {
    const raw = localStorage.getItem(`daraji_devoir_done_${assignmentId}`);
    if (raw) existingAttempt = JSON.parse(raw);
  } catch {
    existingAttempt = null;
  }

  return `
    <div class="container">
      ${renderBreadcrumb(
        [{ label: 'Accueil', href: '#/' }, { label: `Devoir · ${classe}` }],
        {
          title: `DaradjiSN — Devoir de ${prof}`,
          text: `Devoir donné par ${prof} (${classe})`
        }
      )}

      <section class="section" style="padding-top:0.75rem;">
        <article class="card challenge-hero-card" id="devoir-banner" style="margin-bottom:1.25rem;">
          <div class="cluster">
            <span class="badge badge-violet">Devoir en ligne</span>
            <span class="badge badge-indigo">${escapeHtml(subjName)}</span>
            ${deadline ? `<span class="badge badge-coral">Date limite : ${escapeHtml(deadline)}</span>` : ''}
          </div>
          <h1>Devoir donné par ${escapeHtml(prof)} · ${escapeHtml(classe)}</h1>
          <p class="muted" style="font-size:0.95rem;">
            ${questions.length} question${questions.length > 1 ? 's' : ''} · Une seule tentative enregistrée pour ce devoir.
          </p>
        </article>

        ${
          !questions.length
            ? `<div class="card">
                <p class="muted">Les questions de ce devoir sont introuvables. Vérifiez le lien envoyé par votre professeur.</p>
                <a href="#/" class="btn btn-primary" style="align-self:flex-start;">Retour à l’accueil</a>
              </div>`
            : existingAttempt
            ? `<article class="card stack-md" id="devoir-already-done">
                <div class="cluster">
                  <span class="badge badge-success">Tentative déjà enregistrée</span>
                </div>
                <h2>Bravo ${escapeHtml(existingAttempt.studentName)} !</h2>
                <p style="font-size:1.1rem;">
                  Ton résultat : <strong>${existingAttempt.score} / ${existingAttempt.total}</strong> (${Math.round((existingAttempt.score / existingAttempt.total) * 20)} / 20)
                </p>
                <div class="cluster">
                  <button type="button" id="devoir-send-wa-btn" class="btn btn-whatsapp">
                    ${renderIcon('share', { size: 16 })}
                    <span>Envoyer mon résultat au professeur sur WhatsApp</span>
                  </button>
                  <a href="#/" class="btn btn-outline btn-sm">Retour à DaradjiSN</a>
                </div>
              </article>`
            : `<article class="card stack-md" id="devoir-intro-card">
                <div class="form-field" style="max-width:360px;">
                  <label for="devoir-student-name">Nom &amp; Prénom de l’élève</label>
                  <input
                    id="devoir-student-name"
                    type="text"
                    class="input"
                    required
                    placeholder="Ex. Ndiaye Awa"
                  />
                </div>
                <div class="cluster">
                  <button type="button" id="devoir-start-btn" class="btn btn-primary">
                    Commencer le devoir
                  </button>
                </div>
              </article>

              <div id="devoir-quiz-area" hidden>
                <div id="devoir-questions-list">
                  ${questions
                    .map(
                      (q, qIdx) => `
                    <div class="quiz-question-card" data-q-index="${qIdx}">
                      <div class="muted" style="font-size:0.78rem;font-weight:700;margin-bottom:0.35rem;">
                        Question ${qIdx + 1} / ${questions.length}
                      </div>
                      <p class="quiz-question-text">${formatMathInline(q.question)}</p>
                      <div class="quiz-options">
                        ${q.options
                          .map(
                            (opt, oIdx) => `
                            <button type="button" class="quiz-option" data-q-index="${qIdx}" data-opt-index="${oIdx}">
                              <span class="quiz-option-letter" aria-hidden="true">${String.fromCharCode(65 + oIdx)}</span>
                              <span class="quiz-option-text">${formatMathInline(opt)}</span>
                            </button>
                          `
                          )
                          .join('')}
                      </div>
                    </div>
                  `
                    )
                    .join('')}
                </div>
                <div id="devoir-result-card" class="card stack-md" hidden style="margin-top:1rem;"></div>
              </div>`
        }
      </section>
    </div>
  `;
}

export function bindAssignmentView(container, store, params = {}) {
  bindBreadcrumbShare(container, {
    title: 'DaradjiSN — Devoir en ligne',
    text: 'Réalise ton devoir donné par ton professeur sur DaradjiSN.'
  });

  const assignmentId = params.id || 'demo-devoir';
  const prof = params.prof || 'M. Diallo';
  const classe = params.classe || '3ème A';
  const classId = params.niveau || '3eme';
  const subjectId = params.matiere || 'maths';
  const lessonIds = (params.lecons || '').split(',').filter(Boolean);
  const count = Number(params.nb) === 10 ? 10 : 5;
  const deadline = params.limite || '';

  const bindWhatsAppResult = (btn, studentName, score, total) => {
    btn?.addEventListener('click', () => {
      const note20 = Math.round((score / total) * 20 * 10) / 10;
      const msg = `Résultat devoir Daradji (${classe}) — ${studentName} : ${score}/${total} (${note20}/20) pour le devoir de ${prof}.`;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  };

  const existingBtn = container.querySelector('#devoir-send-wa-btn');
  if (existingBtn) {
    try {
      const raw = localStorage.getItem(`daraji_devoir_done_${assignmentId}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        bindWhatsAppResult(existingBtn, parsed.studentName, parsed.score, parsed.total);
      }
    } catch {
      // ignore
    }
    return;
  }

  const questions = buildAssignmentQuestions(store, lessonIds, count);
  if (!questions.length) return;

  const introCard = container.querySelector('#devoir-intro-card');
  const nameInput = container.querySelector('#devoir-student-name');
  const startBtn = container.querySelector('#devoir-start-btn');
  const quizArea = container.querySelector('#devoir-quiz-area');
  const resultCard = container.querySelector('#devoir-result-card');

  let studentName = '';
  const answered = new Map();

  startBtn?.addEventListener('click', () => {
    const val = (nameInput?.value || '').trim();
    if (!val) {
      showToast('Entre ton Nom et Prénom pour commencer.');
      nameInput?.focus();
      return;
    }
    studentName = val;
    if (introCard) introCard.hidden = true;
    if (quizArea) quizArea.hidden = false;
  });

  quizArea?.querySelectorAll('.quiz-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qIdx = Number(btn.dataset.qIndex);
      const optIdx = Number(btn.dataset.optIndex);
      if (answered.has(qIdx)) return;

      const q = questions[qIdx];
      const isCorrect = optIdx === q.correctIndex;
      answered.set(qIdx, isCorrect);

      const card = quizArea.querySelector(`.quiz-question-card[data-q-index="${qIdx}"]`);
      card?.querySelectorAll('.quiz-option').forEach((b, idx) => {
        b.disabled = true;
        if (idx === q.correctIndex) b.classList.add('is-correct');
        if (idx === optIdx && !isCorrect) b.classList.add('is-wrong');
      });

      if (answered.size === questions.length) {
        const score = [...answered.values()].filter(Boolean).length;
        const wrongQuestions = questions
          .filter((_, idx) => !answered.get(idx))
          .map((item) => item.question);
        const note20 = Math.round((score / questions.length) * 20 * 10) / 10;

        try {
          localStorage.setItem(
            `daraji_devoir_done_${assignmentId}`,
            JSON.stringify({ studentName, score, total: questions.length, note20 })
          );
        } catch {
          // ignore
        }

        store.recordAssignmentSubmission(
          {
            id: assignmentId,
            teacherName: prof,
            className: classe,
            classId,
            subjectId,
            lessonIds,
            questionCount: questions.length,
            deadline
          },
          {
            studentName,
            score,
            total: questions.length,
            wrongQuestions
          }
        );

        submitCloudAssignment({
          code: assignmentId,
          studentName,
          score,
          total: questions.length,
          missedQuestions: wrongQuestions
        }).catch(() => null);

        if (resultCard) {
          resultCard.hidden = false;
          resultCard.innerHTML = `
            <div class="cluster">
              <span class="badge badge-success">Devoir terminé · Tentative enregistrée</span>
            </div>
            <h2>Résultat de ${escapeHtml(studentName)}</h2>
            <p style="font-size:1.15rem;">
              Score : <strong>${score} / ${questions.length}</strong> (${String(note20).replace('.', ',')} / 20)
            </p>
            <div class="cluster">
              <button type="button" id="devoir-send-wa-btn" class="btn btn-whatsapp">
                ${renderIcon('share', { size: 16 })}
                <span>Envoyer mon résultat au professeur sur WhatsApp</span>
              </button>
              <a href="#/" class="btn btn-outline btn-sm">Retour à DaradjiSN</a>
            </div>
          `;
          bindWhatsAppResult(
            resultCard.querySelector('#devoir-send-wa-btn'),
            studentName,
            score,
            questions.length
          );
        }
      }
    });
  });
}
