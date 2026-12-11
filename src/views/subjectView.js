import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon, hasIcon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { SERIES_BY_CLASS_SUBJECT } from '../data/curriculum.js';
import { METHODO_CLASSES } from '../data/methodoData.js';
import {
  CURRICULUM_SOURCES_CATALOG,
  LESSONS_6EME_MATHS_PLAN,
  LESSONS_6EME_FRANCAIS_PLAN,
  LESSONS_6EME_SVT_PLAN,
  LESSONS_6EME_ANGLAIS_PLAN,
  LESSONS_6EME_HISTOIRE_PLAN,
  LESSONS_6EME_GEO_PLAN,
  LESSONS_5EME_MATHS_PLAN,
  LESSONS_5EME_FRANCAIS_PLAN,
  LESSONS_5EME_ANGLAIS_PLAN,
  LESSONS_5EME_SVT_PLAN,
  LESSONS_5EME_HISTOIRE_PLAN,
  LESSONS_5EME_GEO_PLAN,
  LESSONS_4EME_MATHS_PLAN,
  LESSONS_4EME_FRANCAIS_PLAN,
  LESSONS_4EME_PC_PLAN,
  LESSONS_4EME_ANGLAIS_PLAN,
  LESSONS_4EME_SVT_PLAN,
  LESSONS_4EME_HISTOIRE_PLAN,
  LESSONS_4EME_GEO_PLAN,
  LESSONS_3EME_MATHS_PLAN,
  LESSONS_3EME_FRANCAIS_PLAN,
  LESSONS_3EME_PC_PLAN,
  LESSONS_3EME_SVT_PLAN,
  LESSONS_3EME_ANGLAIS_PLAN,
  LESSONS_3EME_HISTOIRE_PLAN,
  LESSONS_3EME_GEO_PLAN,
  LESSONS_2NDE_MATHS_PLAN,
  LESSONS_2NDE_FRANCAIS_PLAN,
  LESSONS_2NDE_ANGLAIS_PLAN,
  LESSONS_2NDE_HISTOIRE_PLAN,
  LESSONS_2NDE_GEO_PLAN,
  LESSONS_2NDE_PC_PLAN,
  LESSONS_2NDE_SVT_PLAN,
  LESSONS_2NDE_ECONOMIE_PLAN,
  LESSONS_1ERE_PHILO_PLAN,
  LESSONS_1ERE_FRANCAIS_PLAN,
  LESSONS_1ERE_ANGLAIS_PLAN,
  LESSONS_1ERE_ECONOMIE_PLAN,
  LESSONS_1ERE_HISTOIRE_PLAN,
  LESSONS_1ERE_GEO_PLAN,
  LESSONS_1ERE_MATHS_PLAN,
  LESSONS_1ERE_SVT_PLAN,
  LESSONS_1ERE_PC_PLAN,
  LESSONS_TLE_PHILO_PLAN,
  LESSONS_TLE_FRANCAIS_PLAN,
  LESSONS_TLE_ANGLAIS_PLAN,
  LESSONS_TLE_HISTOIRE_PLAN,
  LESSONS_TLE_GEO_PLAN,
  LESSONS_TLE_MATHS_PLAN,
  LESSONS_TLE_SVT_PLAN,
  LESSONS_TLE_PC_PLAN
} from '../data/curriculumTracker.js';
import { escapeHtml } from '../utils/dom.js';
import { formatMathInline } from '../utils/mathFormat.js';

const WEEKLY_HOURS_BY_SUBJECT = {
  mathematiques: '5 h par semaine',
  francais: '4 h par semaine',
  'physique-chimie': '4 h par semaine',
  svt: '3 h par semaine',
  anglais: '3 h par semaine',
  histoire: '2 h par semaine',
  geographie: '2 h par semaine',
  philosophie: '4 h par semaine',
  economie: '4 h par semaine'
};

const RESOURCE_CARD_CONFIG = [
  { id: 'cours', label: 'Cours', tone: 'tone-blue' },
  { id: 'exercices', label: 'Exercices', tone: 'tone-green' },
  { id: 'td', label: 'TD', tone: 'tone-coral' },
  { id: 'fiches', label: 'Fiches mémo', tone: 'tone-gold' },
  { id: 'quiz', label: 'Quiz', tone: 'tone-violet' }
];

function renderResourceIllustrationSvg(id) {
  const svgs = {
    cours: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11a3 3 0 0 1 3 3v14.5a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 1 2 16V5.5Z" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13a3 3 0 0 0-3 3v14.5a2 2 0 0 1 2-2h7.5A2.5 2.5 0 0 0 22 16V5.5Z" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="1.8"/><path d="M6 8h3M15 8h3M15 11.5h3" stroke="#1E40AF" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    exercices: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="3" fill="#DCFCE7" stroke="#15803D" stroke-width="1.8"/><path d="M8 9h8M8 13h5" stroke="#166534" stroke-width="1.8" stroke-linecap="round"/><path d="m14.5 16.5 1.5 1.5 3-3.5" stroke="#15803D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    td: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="4" width="16" height="17" rx="3" fill="#FFEDE9" stroke="#C2410C" stroke-width="1.8"/><path d="M8 2.5h8v3H8z" fill="#FDBA74" stroke="#C2410C" stroke-width="1.6"/><path d="M8 10h8M8 14h6" stroke="#9A3412" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    fiches: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4a2 2 0 0 1 2-2h7l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4Z" fill="#FEF3C7" stroke="#A16207" stroke-width="1.8"/><path d="M14 2v5h5" stroke="#A16207" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 12h6M9 16h4" stroke="#854D0E" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    quiz: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#EDE9FE" stroke="#6D28D9" stroke-width="1.8"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 .5c0 1.7-2.5 2.2-2.5 3.8" stroke="#5B21B6" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.1" fill="#5B21B6"/></svg>`
  };
  return svgs[id] || svgs.cours;
}

function renderSubjectLessonCard(item, { quizScores, completedLessons, store }) {
  const qStat = item.lessonId ? quizScores[item.lessonId] : null;
  const bestS = qStat?.bestScore ?? qStat?.score;
  const bestT = qStat?.bestTotal ?? qStat?.total;
  const isDone = item.lessonId ? completedLessons.includes(item.lessonId) : false;
  const isInProgress = !isDone && Boolean(qStat);
  const statusLabel = isDone ? `${renderIcon('check', { size: 13 })} Terminé` : isInProgress ? 'En cours' : 'À faire';
  const statusClass = isDone ? 'badge-success' : isInProgress ? 'badge-coral' : 'badge-indigo';
  const progressPct = isDone ? 100 : isInProgress ? 50 : 0;

  const lesson = item.lessonId ? store.getLessonById(item.lessonId) : null;
  const subtitle = lesson?.description || item.part || '';
  const quizCount = Array.isArray(lesson?.quiz) ? lesson.quiz.filter((q) => q && q.question).length : 0;

  return `
    <article class="subject-lesson-row" ${item.lessonId ? `data-lesson-href="#/lecon/${encodeURIComponent(item.lessonId)}"` : ''}>
      <div class="subject-lesson-top">
        <div class="subject-lesson-left">
          <span class="subject-lesson-num-badge" aria-hidden="true">${item.order}</span>
          <div class="subject-lesson-info">
            <div class="cluster" style="gap:0.45rem;">
              <strong class="subject-lesson-title">${escapeHtml(item.title)}</strong>
              <span class="badge badge-indigo" style="font-size:0.74rem;">${escapeHtml(item.duration)}</span>
            </div>
            ${subtitle ? `<p class="subject-lesson-sub">${formatMathInline(subtitle)}</p>` : ''}
          </div>
        </div>
        <div class="subject-lesson-actions">
          <span class="badge ${statusClass}">${statusLabel}</span>
          ${
            bestS !== undefined && bestT
              ? `<span class="badge badge-violet">Quiz : ${bestS}/${bestT}</span>`
              : ''
          }
        </div>
      </div>

      ${
        item.lessonId
          ? `<div class="subject-lesson-pills">
              <a href="#/lecon/${encodeURIComponent(item.lessonId)}" class="btn btn-primary btn-sm">Lire le cours</a>
              <a href="#/lecon/${encodeURIComponent(item.lessonId)}?vue=exercices" class="btn btn-outline btn-sm">Exercices</a>
              <a href="#/td/${encodeURIComponent(item.lessonId)}" class="btn btn-outline btn-sm">TD</a>
              <a href="#/lecon/${encodeURIComponent(item.lessonId)}?vue=fiches" class="btn btn-outline btn-sm">Fiche</a>
              <a href="#/lecon/${encodeURIComponent(item.lessonId)}?vue=quiz" class="btn btn-soft btn-sm">Quiz${quizCount ? ` (${quizCount})` : ''}</a>
            </div>`
          : `<div class="subject-lesson-pills"><span class="badge badge-demo">${escapeHtml(item.status || 'À venir')}</span></div>`
      }

      <div class="lesson-mini-progress" aria-label="Progression : ${progressPct}%">
        <div class="lesson-mini-progress-fill" style="width:${progressPct}%;"></div>
      </div>
    </article>
  `;
}

function groupLessonsByPart(planItems, fallbackLessons) {
  const source = planItems && planItems.length
    ? planItems
    : fallbackLessons.map((l, idx) => ({
        order: idx + 1,
        part: l.part || l.chapter || 'Programme officiel',
        title: l.title,
        duration: l.duration || '45 min',
        lessonId: l.id,
        status: 'terminée'
      }));

  const groups = new Map();
  source.forEach((item) => {
    const partName = item.part || 'Programme officiel';
    if (!groups.has(partName)) {
      groups.set(partName, []);
    }
    groups.get(partName).push(item);
  });
  return [...groups.entries()];
}

const OFFICIAL_SKILLS_BY_CLASS_SUBJECT = {
  '3eme:mathematiques': [
    'Calculer avec les racines carrées et résoudre x² = a.',
    'Étudier les applications affines et résoudre équations, inéquations et systèmes.',
    'Exploiter une série statistique (effectifs cumulés, moyenne, médiane).',
    'Appliquer le théorème de Thalès, la trigonométrie et les angles inscrits.',
    'Utiliser les vecteurs, les transformations et le repérage dans le plan.',
    'Calculer sections, aires et volumes en géométrie dans l’espace.'
  ]
};

function collectSubjectSkills(store, classId, subjectId, subj) {
  const curated = OFFICIAL_SKILLS_BY_CLASS_SUBJECT[`${classId}:${subjectId}`];
  if (curated && curated.length) {
    return curated;
  }
  const lessons = store.getLessonsByFilter({ classId, subjectId });
  const skills = [];
  lessons.forEach((l) => {
    (l.objectives || []).forEach((obj) => {
      if (skills.length < 6 && !skills.includes(obj)) {
        skills.push(obj);
      }
    });
  });
  if (!skills.length) {
    skills.push(
      `Maîtriser les notions fondamentales de ${subj.name}.`,
      'Appliquer les méthodes vues en cours sur des exercices guidés.',
      'Réussir les évaluations et devoirs chronométrés de l’année.'
    );
  }
  return skills;
}

export function renderSubjectView(store, classId, subjectId) {
  const cls = store.getClassById(classId);
  const subj = store.getSubjectById(subjectId);

  if (!cls || !subj) {
    return `
      <div class="container section">
        <div class="card">
          <h1>Matière introuvable</h1>
          <a href="#/" class="btn btn-primary" style="align-self:flex-start;">Retour à l’accueil</a>
        </div>
      </div>
    `;
  }

  const categories = store.getCategories();
  const state = store.getState();
  const quizScores = state.quizScores || {};
  const completedLessons = state.completedLessons || [];
  const visibleCategories = categories.filter((cat) => {
    if (cat.id !== 'videos') return true;
    const count = store.countResources(cls.id, subj.id, 'videos');
    const hasVideoLesson = store
      .getLessonsByFilter({ classId: cls.id, subjectId: subj.id })
      .some((l) => l.hasVideo);
    return count > 0 || hasVideoLesson;
  });

  const totalSubjectDocs = store.countResources(cls.id, subj.id);
  const subjIconKey = hasIcon(subj.iconKey) ? subj.iconKey : 'book';
  const seriesList = SERIES_BY_CLASS_SUBJECT[`${cls.id}:${subj.id}`] || [];
  const sourceMeta = CURRICULUM_SOURCES_CATALOG.find(
    (s) => s.classId === cls.id && s.subjectId === subj.id
  );
  const is6emeMaths = cls.id === '6eme' && subj.id === 'mathematiques';
  const is6emeFrancais = cls.id === '6eme' && subj.id === 'francais';
  const is6emeSvt = cls.id === '6eme' && subj.id === 'svt';
  const is6emeAnglais = cls.id === '6eme' && subj.id === 'anglais';
  const is6emeHistoire = cls.id === '6eme' && subj.id === 'histoire';
  const is6emeGeo = cls.id === '6eme' && subj.id === 'geographie';
  const is5emeMaths = cls.id === '5eme' && subj.id === 'mathematiques';
  const is5emeFrancais = cls.id === '5eme' && subj.id === 'francais';
  const is5emeAnglais = cls.id === '5eme' && subj.id === 'anglais';
  const is5emeSvt = cls.id === '5eme' && subj.id === 'svt';
  const is5emeHistoire = cls.id === '5eme' && subj.id === 'histoire';
  const is5emeGeo = cls.id === '5eme' && subj.id === 'geographie';
  const is4emeMaths = cls.id === '4eme' && subj.id === 'mathematiques';
  const is4emeFrancais = cls.id === '4eme' && subj.id === 'francais';
  const is4emePc = cls.id === '4eme' && subj.id === 'physique-chimie';
  const is4emeAnglais = cls.id === '4eme' && subj.id === 'anglais';
  const is4emeSvt = cls.id === '4eme' && subj.id === 'svt';
  const is4emeHistoire = cls.id === '4eme' && subj.id === 'histoire';
  const is4emeGeo = cls.id === '4eme' && subj.id === 'geographie';
  const is3emeMaths = cls.id === '3eme' && subj.id === 'mathematiques';
  const is3emeFrancais = cls.id === '3eme' && subj.id === 'francais';
  const is3emePc = cls.id === '3eme' && subj.id === 'physique-chimie';
  const is3emeSvt = cls.id === '3eme' && subj.id === 'svt';
  const is3emeAnglais = cls.id === '3eme' && subj.id === 'anglais';
  const is3emeHistoire = cls.id === '3eme' && subj.id === 'histoire';
  const is3emeGeo = cls.id === '3eme' && subj.id === 'geographie';
  const is2ndeMaths = cls.id === 'seconde' && subj.id === 'mathematiques';
  const is2ndeFrancais = cls.id === 'seconde' && subj.id === 'francais';
  const is2ndeAnglais = cls.id === 'seconde' && subj.id === 'anglais';
  const is2ndeHistoire = cls.id === 'seconde' && subj.id === 'histoire';
  const is2ndeGeo = cls.id === 'seconde' && subj.id === 'geographie';
  const is2ndePc = cls.id === 'seconde' && subj.id === 'physique-chimie';
  const is2ndeSvt = cls.id === 'seconde' && subj.id === 'svt';
  const is2ndeEconomie = cls.id === 'seconde' && subj.id === 'economie';
  const is1erePhilo = cls.id === 'premiere' && subj.id === 'philosophie';
  const is1ereFrancais = cls.id === 'premiere' && subj.id === 'francais';
  const is1ereAnglais = cls.id === 'premiere' && subj.id === 'anglais';
  const is1ereEconomie = cls.id === 'premiere' && subj.id === 'economie';
  const is1ereHistoire = cls.id === 'premiere' && subj.id === 'histoire';
  const is1ereGeo = cls.id === 'premiere' && subj.id === 'geographie';
  const is1ereMaths = cls.id === 'premiere' && subj.id === 'mathematiques';
  const is1ereSvt = cls.id === 'premiere' && subj.id === 'svt';
  const is1erePc = cls.id === 'premiere' && subj.id === 'physique-chimie';
  const isTlePhilo = cls.id === 'terminale' && subj.id === 'philosophie';
  const isTleFrancais = cls.id === 'terminale' && subj.id === 'francais';
  const isTleAnglais = cls.id === 'terminale' && subj.id === 'anglais';
  const isTleHistoire = cls.id === 'terminale' && subj.id === 'histoire';
  const isTleGeo = cls.id === 'terminale' && subj.id === 'geographie';
  const isTleMaths = cls.id === 'terminale' && subj.id === 'mathematiques';
  const isTleSvt = cls.id === 'terminale' && subj.id === 'svt';
  const isTlePc = cls.id === 'terminale' && subj.id === 'physique-chimie';
  const activePlan = is6emeMaths
    ? LESSONS_6EME_MATHS_PLAN
    : is6emeFrancais
    ? LESSONS_6EME_FRANCAIS_PLAN
    : is6emeSvt
    ? LESSONS_6EME_SVT_PLAN
    : is6emeAnglais
    ? LESSONS_6EME_ANGLAIS_PLAN
    : is6emeHistoire
    ? LESSONS_6EME_HISTOIRE_PLAN
    : is6emeGeo
    ? LESSONS_6EME_GEO_PLAN
    : is5emeMaths
    ? LESSONS_5EME_MATHS_PLAN
    : is5emeFrancais
    ? LESSONS_5EME_FRANCAIS_PLAN
    : is5emeAnglais
    ? LESSONS_5EME_ANGLAIS_PLAN
    : is5emeSvt
    ? LESSONS_5EME_SVT_PLAN
    : is5emeHistoire
    ? LESSONS_5EME_HISTOIRE_PLAN
    : is5emeGeo
    ? LESSONS_5EME_GEO_PLAN
    : is4emeMaths
    ? LESSONS_4EME_MATHS_PLAN
    : is4emeFrancais
    ? LESSONS_4EME_FRANCAIS_PLAN
    : is4emePc
    ? LESSONS_4EME_PC_PLAN
    : is4emeAnglais
    ? LESSONS_4EME_ANGLAIS_PLAN
    : is4emeSvt
    ? LESSONS_4EME_SVT_PLAN
    : is4emeHistoire
    ? LESSONS_4EME_HISTOIRE_PLAN
    : is4emeGeo
    ? LESSONS_4EME_GEO_PLAN
    : is3emeMaths
    ? LESSONS_3EME_MATHS_PLAN
    : is3emeFrancais
    ? LESSONS_3EME_FRANCAIS_PLAN
    : is3emePc
    ? LESSONS_3EME_PC_PLAN
    : is3emeSvt
    ? LESSONS_3EME_SVT_PLAN
    : is3emeAnglais
    ? LESSONS_3EME_ANGLAIS_PLAN
    : is3emeHistoire
    ? LESSONS_3EME_HISTOIRE_PLAN
    : is3emeGeo
    ? LESSONS_3EME_GEO_PLAN
    : is2ndeMaths
    ? LESSONS_2NDE_MATHS_PLAN
    : is2ndeFrancais
    ? LESSONS_2NDE_FRANCAIS_PLAN
    : is2ndeAnglais
    ? LESSONS_2NDE_ANGLAIS_PLAN
    : is2ndeHistoire
    ? LESSONS_2NDE_HISTOIRE_PLAN
    : is2ndeGeo
    ? LESSONS_2NDE_GEO_PLAN
    : is2ndePc
    ? LESSONS_2NDE_PC_PLAN
    : is2ndeSvt
    ? LESSONS_2NDE_SVT_PLAN
    : is2ndeEconomie
    ? LESSONS_2NDE_ECONOMIE_PLAN
    : is1erePhilo
    ? LESSONS_1ERE_PHILO_PLAN
    : is1ereFrancais
    ? LESSONS_1ERE_FRANCAIS_PLAN
    : is1ereAnglais
    ? LESSONS_1ERE_ANGLAIS_PLAN
    : is1ereEconomie
    ? LESSONS_1ERE_ECONOMIE_PLAN
    : is1ereHistoire
    ? LESSONS_1ERE_HISTOIRE_PLAN
    : is1ereGeo
    ? LESSONS_1ERE_GEO_PLAN
    : is1ereMaths
    ? LESSONS_1ERE_MATHS_PLAN
    : is1ereSvt
    ? LESSONS_1ERE_SVT_PLAN
    : is1erePc
    ? LESSONS_1ERE_PC_PLAN
    : isTlePhilo
    ? LESSONS_TLE_PHILO_PLAN
    : isTleFrancais
    ? LESSONS_TLE_FRANCAIS_PLAN
    : isTleAnglais
    ? LESSONS_TLE_ANGLAIS_PLAN
    : isTleHistoire
    ? LESSONS_TLE_HISTOIRE_PLAN
    : isTleGeo
    ? LESSONS_TLE_GEO_PLAN
    : isTleMaths
    ? LESSONS_TLE_MATHS_PLAN
    : isTleSvt
    ? LESSONS_TLE_SVT_PLAN
    : isTlePc
    ? LESSONS_TLE_PC_PLAN
    : null;

  const fallbackLessons = store.getLessonsByFilter({ classId: cls.id, subjectId: subj.id });
  const groupedParts = groupLessonsByPart(activePlan, fallbackLessons);
  const totalLessonCount = activePlan ? activePlan.length : fallbackLessons.length;
  const weeklyHours = WEEKLY_HOURS_BY_SUBJECT[subj.id] || '3 h par semaine';
  const skillsList = collectSubjectSkills(store, cls.id, subj.id, subj);

  return `
    <div class="container">
      ${renderBreadcrumb(
        [
          { label: 'Accueil', href: '#/' },
          { label: cls.name, href: `#/classe/${encodeURIComponent(cls.id)}` },
          { label: subj.name }
        ],
        {
          title: `Daraji — ${subj.name} (${cls.name})`,
          text: `Toutes les catégories de ressources en ${subj.name} (${cls.name})`
        }
      )}

      <section class="card card-lavender subject-hero-banner" style="margin-top:0.5rem;">
        <div class="cluster" style="justify-content:space-between;align-items:flex-start;">
          <div class="cluster">
            <span class="subject-icon-box" style="width:52px;height:52px;" aria-hidden="true">${renderIcon(subjIconKey, { size: 26 })}</span>
            <div class="stack-sm">
              <div class="cluster">
                <span class="badge badge-violet">${escapeHtml(cls.name)}</span>
                <span class="badge badge-indigo">${escapeHtml(weeklyHours)}</span>
                <span class="badge badge-indigo">${totalLessonCount} leçon${totalLessonCount > 1 ? 's' : ''}</span>
                ${
                  sourceMeta
                    ? `<span class="badge ${sourceMeta.verificationStatus === 'Vérifiée' ? 'badge-success' : 'badge-coral'}">Source : ${escapeHtml(sourceMeta.verificationStatus)}</span>`
                    : ''
                }
              </div>
              <h1>${escapeHtml(subj.name)} — ${escapeHtml(cls.name)}</h1>
              <p class="muted">${escapeHtml(subj.summary)}</p>
            </div>
          </div>

          <div class="cluster" id="subject-share-bar">
            ${
              cls.id === '3eme' || cls.id === 'terminale'
                ? `<a
                    href="#/annales?exam=${encodeURIComponent(cls.id === '3eme' ? 'BFEM' : 'Baccalauréat')}&matiere=${encodeURIComponent(subj.id)}"
                    class="btn btn-primary btn-sm"
                  >
                    ${renderIcon('books', { size: 15 })}
                    <span>Annales ${cls.id === '3eme' ? 'BFEM' : 'BAC'}</span>
                  </a>`
                : ''
            }
            <button type="button" id="subject-share-wa-btn" class="btn btn-whatsapp btn-sm">
              ${renderIcon('share', { size: 15 })}
              <span>WhatsApp</span>
            </button>
            <button type="button" id="subject-copy-link-btn" class="btn btn-outline btn-sm">
              Copier le lien
            </button>
          </div>
        </div>

        ${
          seriesList.length
            ? `<div class="cluster" style="margin-top:0.4rem;">
                <strong style="font-size:0.88rem;">Séries concernées :</strong>
                ${seriesList.map((sr) => `<span class="badge badge-coral">Série ${escapeHtml(sr)}</span>`).join('')}
              </div>`
            : ''
        }

        <p class="muted" style="font-size:0.85rem;margin-top:0.4rem;">
          Conforme au programme officiel du Sénégal.
        </p>
      </section>

      ${(() => {
        const methodoMeta = subj.id === 'francais' ? METHODO_CLASSES.find((m) => m.id === cls.id) : null;
        if (!methodoMeta) return '';
        return `<section class="card" id="subject-methodo-banner" style="margin-top:0.9rem;border:1.5px solid rgba(109, 40, 217, 0.25);">
          <div class="cluster" style="justify-content:space-between;align-items:center;">
            <div class="stack-sm" style="gap:0.25rem;">
              <div class="cluster">
                <span class="badge badge-violet">${escapeHtml(methodoMeta.label)}</span>
                <span class="badge badge-coral">${escapeHtml(methodoMeta.examBadge)}</span>
              </div>
              <strong style="font-size:1.05rem;">Méthodo &amp; Dissertations (${escapeHtml(methodoMeta.label)})</strong>
              <p class="muted" style="font-size:0.88rem;margin:0;">
                ${escapeHtml(methodoMeta.subtitle)}
              </p>
            </div>
            <a href="#/methodo?classe=${encodeURIComponent(methodoMeta.id)}" class="btn btn-primary btn-sm" id="subject-open-methodo-btn">Ouvrir Méthodo &amp; Dissertations</a>
          </div>
        </section>`;
      })()}

      <section class="section" style="padding-bottom:0.5rem;">
        <div class="subject-resource-grid" id="subject-resource-grid">
          ${RESOURCE_CARD_CONFIG.map((cfg) => {
            const count = store.countResources(cls.id, subj.id, cfg.id);
            return `
              <a
                href="#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}/${encodeURIComponent(cfg.id)}"
                class="subject-resource-card ${cfg.tone}"
                data-resource-card="${cfg.id}"
              >
                <div class="cluster" style="justify-content:space-between;width:100%;">
                  <span class="subject-resource-icon subject-resource-icon--${cfg.id}" aria-hidden="true">${renderResourceIllustrationSvg(cfg.id)}</span>
                  <span class="badge badge-indigo">${count}</span>
                </div>
                <strong>${escapeHtml(cfg.label)}</strong>
              </a>
            `;
          }).join('')}
        </div>
      </section>

      <section class="section" style="padding-top:0.75rem;">
        <div class="subject-main-layout">
          <div class="stack-md">
            <h2 style="font-size:1.1rem;margin:0;color:var(--indigo-700);">Progression officielle — ${escapeHtml(cls.name)} ${escapeHtml(subj.name)} (${totalLessonCount} leçons)</h2>
            ${groupedParts
              .map(
                ([partName, items], partIdx) => `
              <section class="card subject-part-group" data-part-index="${partIdx}">
                <div class="cluster" style="justify-content:space-between;margin-bottom:0.75rem;">
                  <h2 style="font-size:1.18rem;margin:0;">${escapeHtml(partName)}</h2>
                  <span class="badge badge-violet">${items.length} chapitre${items.length > 1 ? 's' : ''}</span>
                </div>
                <div class="stack-sm">
                  ${items
                    .map((item) => renderSubjectLessonCard(item, { quizScores, completedLessons, store }))
                    .join('')}
                </div>
              </section>
            `
              )
              .join('')}
          </div>

          <aside class="subject-skills-aside" id="subject-skills-aside" aria-label="Compétences officielles de l’année">
            <div class="card card-lavender stack-sm">
              <div class="cluster">
                ${renderIcon('target', { size: 20 })}
                <h2 style="font-size:1.05rem;margin:0;">Ce que tu dois savoir faire</h2>
              </div>
              <p class="muted" style="font-size:0.86rem;">
                Compétences clés du programme officiel de ${escapeHtml(cls.name)} en ${escapeHtml(subj.name)} :
              </p>
              <ul class="subject-skills-list">
                ${skillsList.map((sk) => `<li>${escapeHtml(sk)}</li>`).join('')}
              </ul>
              <a href="#/suivi" class="btn btn-outline btn-sm" style="margin-top:0.4rem;">Voir le tableau de suivi</a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  `;
}

export function bindSubjectView(container, store, classId, subjectId) {
  const cls = store.getClassById(classId);
  const subj = store.getSubjectById(subjectId);
  if (cls && subj) {
    bindBreadcrumbShare(container, {
      title: `Daraji — ${subj.name} (${cls.name})`,
      text: `Catégories de ressources en ${subj.name} pour la ${cls.name}`
    });

    container.querySelector('#subject-share-wa-btn')?.addEventListener('click', () => {
      const url = typeof window !== 'undefined' ? window.location.href : '';
      const msg = `Programme de ${subj.name} (${cls.name}) sur Daraji : cours, exercices, TD et quiz gratuits. ${url}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });

    container.querySelector('#subject-copy-link-btn')?.addEventListener('click', () => {
      const url = typeof window !== 'undefined' ? window.location.href : '';
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url).then(
          () => showToast('Lien de la matière copié !'),
          () => showToast('Lien prêt à être copié.')
        );
      } else {
        showToast('Lien prêt à être copié.');
      }
    });
  }

  container.querySelectorAll('.subject-lesson-row[data-lesson-href]').forEach((row) => {
    row.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      const href = row.dataset.lessonHref;
      if (href) window.location.hash = href;
    });
  });
}
