import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon, hasIcon } from '../components/icons.js';
import { SERIES_BY_CLASS_SUBJECT } from '../data/curriculum.js';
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

      <section class="card card-lavender" style="margin-top:0.5rem;">
        <div class="cluster">
          <span class="subject-icon-box" style="width:52px;height:52px;" aria-hidden="true">${renderIcon(subjIconKey, { size: 26 })}</span>
          <div class="stack-sm">
            <div class="cluster">
              <span class="badge badge-violet">${escapeHtml(cls.name)}</span>
              <span class="badge badge-indigo">${totalSubjectDocs} ressource${totalSubjectDocs > 1 ? 's' : ''} rédigée${totalSubjectDocs > 1 ? 's' : ''}</span>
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

        ${
          seriesList.length
            ? `<div class="cluster" style="margin-top:0.4rem;">
                <strong style="font-size:0.88rem;">Séries concernées (chapitres séparés) :</strong>
                ${seriesList.map((sr) => `<span class="badge badge-coral">Série ${escapeHtml(sr)}</span>`).join('')}
              </div>`
            : ''
        }

        ${
          sourceMeta
            ? `<p class="muted" style="font-size:0.85rem;">
                Référentiel cité : <strong>${escapeHtml(sourceMeta.officialDocTitle)}</strong> ·
                <a href="${escapeHtml(sourceMeta.samacoursUrl)}" target="_blank" rel="noopener">Voir la progression Sama Cours</a>
                ${sourceMeta.discrepancyNote ? ` · <em>${escapeHtml(sourceMeta.discrepancyNote)}</em>` : ''}
              </p>`
            : ''
        }
      </section>

      ${
        activePlan
          ? `<section class="section" style="padding-bottom:0.5rem;">
              <div class="card">
                <div class="cluster" style="justify-content:space-between;">
                  <div>
                    <h2>Progression officielle — ${escapeHtml(cls.name)} ${escapeHtml(subj.name)} (${activePlan.length} leçons)</h2>
                    <p class="muted" style="font-size:0.9rem;">Toutes les ${activePlan.length} leçons sont rédigées de manière originale pour Daraji.</p>
                  </div>
                  <a href="#/suivi" class="btn btn-outline btn-sm">Voir le suivi complet</a>
                </div>
                <div class="grid grid-2">
                  ${activePlan
                    .map((item) => {
                      const qStat = item.lessonId ? quizScores[item.lessonId] : null;
                      const bestS = qStat?.bestScore ?? qStat?.score;
                      const bestT = qStat?.bestTotal ?? qStat?.total;
                      const isDone = item.lessonId ? completedLessons.includes(item.lessonId) : false;
                      const isInProgress = !isDone && Boolean(qStat);
                      const statusLabel = isDone ? `${renderIcon('check', { size: 13 })} Terminé` : isInProgress ? 'En cours' : 'À faire';
                      const statusClass = isDone ? 'badge-success' : isInProgress ? 'badge-coral' : 'badge-indigo';
                      const progressPct = isDone ? 100 : isInProgress ? 50 : 0;
                      return `
                    <div class="subject-lesson-row">
                      <div class="subject-lesson-top">
                        <div>
                          <div class="muted" style="font-size:0.8rem;font-weight:700;">Leçon ${item.order} · ${escapeHtml(item.duration)}</div>
                          <strong>${escapeHtml(item.title)}</strong>
                        </div>
                        <div class="cluster">
                          <span class="badge ${statusClass}">${statusLabel}</span>
                          ${
                            bestS !== undefined && bestT
                              ? `<span class="badge badge-violet">Quiz : ${bestS}/${bestT}</span>`
                              : ''
                          }
                          ${
                            item.lessonId
                              ? `<a href="#/lecon/${encodeURIComponent(item.lessonId)}" class="btn btn-primary btn-sm">Ouvrir</a>`
                              : `<span class="badge badge-demo">${escapeHtml(item.status)}</span>`
                          }
                        </div>
                      </div>
                      <div class="lesson-mini-progress" aria-label="Progression : ${progressPct}%">
                        <div class="lesson-mini-progress-fill" style="width:${progressPct}%;"></div>
                      </div>
                    </div>
                  `;
                    })
                    .join('')}
                </div>
              </div>
            </section>`
          : ''
      }

      <section class="section">
        <div class="section-header section-header-row">
          <div>
            <h2>Catégories de ressources</h2>
            <p class="muted">Choisis le type de support dont tu as besoin pour ce chapitre.</p>
          </div>
          <a href="#/recherche?class=${encodeURIComponent(cls.id)}&subject=${encodeURIComponent(subj.id)}" class="btn btn-outline btn-sm">
            Filtrer dans ${escapeHtml(subj.name)}
          </a>
        </div>

        <div class="grid grid-3">
          ${visibleCategories
            .map((cat) => {
              const count = store.countResources(cls.id, subj.id, cat.id);
              return `
                <article class="card card-interactive">
                  <div class="cluster" style="justify-content:space-between;">
                    <span class="subject-icon-box" aria-hidden="true">${renderIcon(cat.iconKey, { size: 20 })}</span>
                    <span class="badge ${count > 0 ? 'badge-coral' : 'badge-demo'}">
                      ${count} document${count > 1 ? 's' : ''}
                    </span>
                  </div>
                  <h3>${escapeHtml(cat.name)}</h3>
                  <p style="font-size:0.9rem;color:var(--indigo-700);flex:1;">${escapeHtml(cat.description)}</p>
                  <a
                    href="#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}/${encodeURIComponent(cat.id)}"
                    class="btn ${count > 0 ? 'btn-primary' : 'btn-outline'}"
                  >
                    Voir les documents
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

export function bindSubjectView(container, store, classId, subjectId) {
  const cls = store.getClassById(classId);
  const subj = store.getSubjectById(subjectId);
  if (cls && subj) {
    bindBreadcrumbShare(container, {
      title: `Daraji — ${subj.name} (${cls.name})`,
      text: `Catégories de ressources en ${subj.name} pour la ${cls.name}`
    });
  }
}
