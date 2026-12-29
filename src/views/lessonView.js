import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderCalloutBox } from '../components/calloutBox.js';
import { renderPedagogicalBox } from '../components/pedagogicalBox.js';
import { renderQuizWidget, bindQuizWidget } from '../components/quizWidget.js';
import { renderFlashcardsSection, bindFlashcardsWidget } from '../components/flashcardsWidget.js';
import { renderDiagram } from '../components/diagrams.js';
import { isSvtManualLesson, renderSvtManualBody } from '../components/svtLessonTemplate.js';
import { bindSvtDiagrams, renderSvtDiagram } from '../components/svtDiagram.js';
import { renderIcon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { escapeHtml, nl2br, shareCurrentPage } from '../utils/dom.js';
import { formatMathInline, formatExerciseContent, formatFormulaBox, formatRichText, formatBulletList, renderAllMath } from '../utils/mathFormat.js';
import { hasActivePass } from '../lib/passAccess.js';
import { getCurrentUser } from '../lib/cloud.js';
import { getCachedTdSolutions, loadTdCorrections } from '../lib/corriges.js';
import { lessonExerciseKey } from '../data/tdBuild.js';
import { openPassPaywallModal } from '../components/passPaywallModal.js';
import { openAuthModal } from '../components/authModal.js';
import { renderReportButton, bindReportButtons } from '../components/reportButton.js';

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

const SOLUTION_MISSING_TEXT = 'Correction non disponible pour cet exercice.';

/**
 * Correction d'un exercice : texte local (leçon personnalisée) ou correction servie par izikit
 * (Pass exigé), déjà chargée. null = pas (encore) disponible ; undefined = rien à afficher.
 */
function exerciseSolutionText(lesson, ex, globalIdx) {
  if (typeof ex.solution === 'string') return ex.solution;
  if (lesson.corrigesServeur !== true) return undefined;
  const loaded = getCachedTdSolutions(lesson.id);
  if (!loaded) return null;
  return (
    loaded[`L${globalIdx + 1}`] ??
    loaded[lessonExerciseKey(lesson.exercises.length, globalIdx)] ??
    SOLUTION_MISSING_TEXT
  );
}

function solutionButtonHtml(expanded, locked) {
  if (expanded) return 'Masquer la correction';
  return `Afficher la correction détaillée${locked ? ` <span class="solution-lock" aria-label="réservé au Pass">${renderIcon('lock', { size: 14 })}</span>` : ''}`;
}

function renderExerciseCardsHtml(exercises, startIdx, expandedSet, lesson) {
  const locked = !hasActivePass();
  return exercises
    .map((ex, offset) => {
      const globalIdx = startIdx + offset;
      const text = exerciseSolutionText(lesson, ex, globalIdx);
      const hasSolutionUi = text !== undefined;
      const isExpanded = expandedSet.has(globalIdx) && typeof text === 'string';
      return `
        <article class="exercise-card" data-exercise-index="${globalIdx}">
          <h3>${formatMathInline(formatExerciseHeading(ex, globalIdx))}</h3>
          <div class="exercise-statement" style="margin-top:0.45rem;">${formatExerciseContent(ex.statement)}</div>
          ${
            hasSolutionUi
              ? `<button
            type="button"
            class="btn btn-outline btn-sm toggle-solution-btn"
            data-target="solution-${globalIdx}"
            data-exercise-index="${globalIdx}"
            aria-expanded="${isExpanded ? 'true' : 'false'}"
            style="margin-top:0.75rem;"
          >${solutionButtonHtml(isExpanded, text === null && locked)}</button>
          <div id="solution-${globalIdx}" class="solution-box" ${isExpanded ? '' : 'hidden'}>
            <strong>Correction pas à pas :</strong>
            <div class="exercise-solution" style="margin-top:0.35rem;">${typeof text === 'string' && isExpanded ? formatExerciseContent(text) : ''}</div>
          </div>`
              : ''
          }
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

function renderDiagnosticQuizBlock(lesson) {
  const questions = Array.isArray(lesson.diagnosticQuiz)
    ? lesson.diagnosticQuiz.filter((q) => q && q.question && Array.isArray(q.options) && q.options.length)
    : [];
  if (!questions.length) return '';

  return `
    <section class="lesson-section" id="bloc-diagnostic">
      <details class="diagnostic-card" id="diagnostic-quiz-details" open>
        <summary class="diagnostic-summary">
          <span class="diagnostic-summary-left">
            <span class="diagnostic-icon-badge" aria-hidden="true">${renderIcon('sparkles', { size: 17 })}</span>
            <span>
              <strong class="diagnostic-title">Petit test de départ (${questions.length} question${questions.length > 1 ? 's' : ''} · 1 min)</strong>
              <span class="diagnostic-subtitle">Vérifie tes bases avant de commencer le chapitre.</span>
            </span>
          </span>
          <span class="diagnostic-summary-right">
            <span class="badge badge-indigo" id="diagnostic-score-badge" aria-live="polite">0 / ${questions.length}</span>
          </span>
        </summary>

        <div class="diagnostic-body" id="diagnostic-quiz-body" data-total="${questions.length}">
          <div class="diagnostic-questions">
            ${questions
              .map(
                (q, qIdx) => `
              <div class="diagnostic-q-card" data-diag-index="${qIdx}" data-correct="${Number(q.correctIndex ?? 0)}">
                <p class="diagnostic-q-text">
                  <span class="diagnostic-q-num">Q${qIdx + 1}.</span> ${formatMathInline(q.question)}
                </p>
                <div class="diagnostic-options" role="group" aria-label="Choix pour la question ${qIdx + 1}">
                  ${q.options
                    .map(
                      (opt, oIdx) => `
                    <button
                      type="button"
                      class="diagnostic-opt-btn"
                      data-diag-q="${qIdx}"
                      data-diag-opt="${oIdx}"
                    >
                      <span class="diagnostic-opt-letter" aria-hidden="true">${String.fromCharCode(65 + oIdx)}</span>
                      <span>${formatMathInline(opt)}</span>
                    </button>
                  `
                    )
                    .join('')}
                </div>
                <div class="diagnostic-feedback" id="diag-fb-${qIdx}" hidden></div>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="diagnostic-footer" id="diagnostic-footer" hidden>
            <span id="diagnostic-result-msg"></span>
            <button type="button" class="btn btn-outline btn-sm" id="diagnostic-reset-btn">Recommencer</button>
          </div>
        </div>
      </details>
    </section>
  `;
}

function renderSubsectionFormula(formules) {
  if (!formules) return '';
  if (Array.isArray(formules)) {
    const clean = formules.filter(Boolean);
    if (!clean.length) return '';
    return renderPedagogicalBox({
      type: 'regle',
      label: 'PROPRIÉTÉ · FORMULES',
      bodyHtml: `<div class="textbook-formula-list">${clean.map((f) => `<div class="textbook-formula-item">${formatFormulaBox(String(f))}</div>`).join('')}</div>`
    });
  }
  return renderPedagogicalBox({
    type: 'regle',
    label: 'PROPRIÉTÉ · FORMULE',
    bodyHtml: `<div class="textbook-formula-item">${formatFormulaBox(String(formules))}</div>`
  });
}

function renderRegleOrDefinitionBox(value, label = 'RÈGLE') {
  if (!value) return '';
  const items = Array.isArray(value) ? value.filter(Boolean) : [String(value)];
  if (!items.length) return '';
  return renderPedagogicalBox({
    type: 'regle',
    label,
    bodyHtml: `<div class="stack-sm">${items.map((item) => formatRichText(item)).join('')}</div>`
  });
}

function renderSectionTitle(title) {
  const t = String(title || '').trim();
  const m = t.match(/^((?:[IVX]+|\d+))\.\s+(.*)$/);
  if (!m) return escapeHtml(t);
  return `<span class="lesson-section-num">${escapeHtml(m[1])}.</span> <span class="lesson-section-title-text">${escapeHtml(m[2])}</span>`;
}

function renderEquationsBox(eq) {
  if (!eq) return '';
  const items = Array.isArray(eq) ? eq : Array.isArray(eq.items) ? eq.items : [];
  if (!items.length) return '';
  return renderPedagogicalBox({
    type: 'equations',
    label: (eq.label || 'ÉQUATIONS').toUpperCase(),
    title: eq.titre || eq.title || '',
    bodyHtml: formatBulletList(items, 'ul')
  });
}

function renderSubsectionTable(tbl) {
  if (!tbl || !Array.isArray(tbl.headers) || !Array.isArray(tbl.rows)) return '';
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>${tbl.headers.map((h) => `<th scope="col">${formatMathInline(h)}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${tbl.rows
            .map((row) => `<tr>${row.map((cell) => `<td>${formatMathInline(cell)}</td>`).join('')}</tr>`)
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderExempleResolu(ex) {
  if (!ex) return '';
  if (typeof ex === 'string') {
    return renderPedagogicalBox({
      type: 'exemple',
      label: 'EXEMPLE RÉSOLU',
      bodyHtml: `<div>${formatExerciseContent(ex)}</div>`
    });
  }
  const title = ex.titre || ex.title || '';
  const steps = Array.isArray(ex.etapes) ? ex.etapes : Array.isArray(ex.steps) ? ex.steps : [];
  const verificationText = ex.verification || ex.conclusion || '';
  const bodyHtml = `
    <div class="stack-sm">
      ${ex.enonce ? `<div class="textbook-example-enonce"><strong>Énoncé :</strong> ${formatRichText(ex.enonce)}</div>` : ''}
      ${
        steps.length
          ? `<ol class="textbook-steps-list">${steps.map((st) => `<li>${formatMathInline(st)}</li>`).join('')}</ol>`
          : ''
      }
      ${ex.solution ? `<div><strong>Solution :</strong> ${formatExerciseContent(ex.solution)}</div>` : ''}
      ${
        verificationText
          ? `<p class="ped-box-verify"><strong>${ex.verification ? 'Vérification' : 'Conclusion'} :</strong> ${formatMathInline(verificationText)} <span class="ped-verify-check" aria-hidden="true">${renderIcon('check', { size: 14 })}</span></p>`
          : ''
      }
    </div>
  `;
  return renderPedagogicalBox({
    type: 'exemple',
    label: 'EXEMPLE RÉSOLU',
    title,
    bodyHtml
  });
}

function renderMethodeBox(methode) {
  if (!methode) return '';
  if (typeof methode === 'string') {
    return renderPedagogicalBox({
      type: 'methode',
      label: 'MÉTHODE',
      bodyHtml: `<p style="margin:0;">${formatMathInline(methode)}</p>`
    });
  }
  if (Array.isArray(methode)) {
    const clean = methode.filter(Boolean);
    if (!clean.length) return '';
    return renderPedagogicalBox({
      type: 'methode',
      label: 'MÉTHODE',
      title: 'Étapes à suivre',
      bodyHtml: `<ol class="textbook-steps-list">${clean.map((st) => `<li>${formatMathInline(st)}</li>`).join('')}</ol>`
    });
  }
  const title = methode.titre || methode.title || '';
  const steps = Array.isArray(methode.etapes) ? methode.etapes : Array.isArray(methode.steps) ? methode.steps : [];
  const blocsHtml = Array.isArray(methode.blocs)
    ? methode.blocs
        .map(
          (b) => `<div class="methode-bloc"><p class="methode-bloc-title"><strong>${formatMathInline(b.titre || '')}</strong></p>${formatBulletList(b.etapes || [], 'ol')}</div>`
        )
        .join('')
    : '';
  const bodyHtml = `
    <div class="stack-sm">
      ${blocsHtml}
      ${methode.texte ? `<p style="margin:0;">${formatMathInline(methode.texte)}</p>` : ''}
      ${steps.length ? `<ol class="textbook-steps-list">${steps.map((st) => `<li>${formatMathInline(st)}</li>`).join('')}</ol>` : ''}
    </div>
  `;
  return renderPedagogicalBox({
    type: 'methode',
    label: 'MÉTHODE',
    title,
    bodyHtml
  });
}

function renderDemonstrationBox(demo) {
  if (!demo) return '';
  if (typeof demo === 'string') {
    return renderPedagogicalBox({
      type: 'regle',
      label: 'DÉMONSTRATION',
      bodyHtml: `<p style="margin:0;">${formatMathInline(demo)}</p>`
    });
  }
  const title = demo.titre || demo.title || '';
  const steps = Array.isArray(demo.etapes) ? demo.etapes : Array.isArray(demo.steps) ? demo.steps : [];
  const bodyHtml = `
    <div class="stack-sm">
      ${demo.texte ? `<p style="margin:0;">${formatMathInline(demo.texte)}</p>` : ''}
      ${steps.length ? `<ol class="textbook-steps-list">${steps.map((st) => `<li>${formatMathInline(st)}</li>`).join('')}</ol>` : ''}
      ${demo.conclusion ? `<p class="ped-box-verify"><strong>CQFD :</strong> ${formatMathInline(demo.conclusion)} <span class="ped-verify-check" aria-hidden="true">${renderIcon('check', { size: 14 })}</span></p>` : ''}
    </div>
  `;
  return renderPedagogicalBox({
    type: 'regle',
    label: 'DÉMONSTRATION',
    title,
    bodyHtml
  });
}

function renderRemarqueBox(rem) {
  if (!rem) return '';
  const items = Array.isArray(rem) ? rem.filter(Boolean) : [String(rem)];
  if (!items.length) return '';
  return renderPedagogicalBox({
    type: 'regle',
    label: 'REMARQUE',
    bodyHtml: `<div class="stack-sm">${items.map((r) => formatRichText(r)).join('')}</div>`
  });
}

function renderErreursFrequentes(erreurs) {
  if (!erreurs) return '';
  const items = Array.isArray(erreurs) ? erreurs.filter(Boolean) : [String(erreurs)];
  if (!items.length) return '';
  return renderPedagogicalBox({
    type: 'attention',
    label: 'ATTENTION · PIÈGE',
    title: 'Erreurs fréquentes à éviter',
    bodyHtml: `<div class="stack-sm">${items.map((it) => formatRichText(it)).join('')}</div>`
  });
}

function renderChronologieBox(items) {
  if (!Array.isArray(items) || !items.length) return '';
  const bodyHtml = `
    <ul class="ped-timeline">
      ${items
        .map((it) => {
          const annee = it.annee || it.date || '';
          const ev = it.evenement || it.event || it.texte || '';
          return `<li><strong class="ped-timeline-year">${escapeHtml(annee)}</strong><span>${formatMathInline(ev)}</span></li>`;
        })
        .join('')}
    </ul>
  `;
  return renderPedagogicalBox({ type: 'chronologie', label: 'REPÈRES CHRONOLOGIQUES', bodyHtml });
}

function renderNotionsBox(items) {
  if (!Array.isArray(items) || !items.length) return '';
  const bodyHtml = `
    <dl class="ped-notions-list">
      ${items
        .map((n) => {
          const term = n.terme || n.mot || n.term || '';
          const def = n.definition || n.sens || n.def || '';
          return `<div class="ped-notion-item"><dt>${escapeHtml(term)}</dt><dd>${formatMathInline(def)}</dd></div>`;
        })
        .join('')}
    </dl>
  `;
  return renderPedagogicalBox({ type: 'notion', label: 'NOTIONS CLÉS', bodyHtml });
}

function renderComprendreBox(value) {
  if (!value) return '';
  const items = Array.isArray(value) ? value.filter(Boolean) : [String(value)];
  if (!items.length) return '';
  return renderPedagogicalBox({
    type: 'comprendre',
    label: 'À BIEN COMPRENDRE',
    title: 'Enjeu clé pour le BFEM / BAC',
    bodyHtml: `<div class="stack-sm">${items.map((p) => `<p style="margin:0;">${formatMathInline(p)}</p>`).join('')}</div>`
  });
}

function renderIntroductionAndProblematique(lesson) {
  const introItems = Array.isArray(lesson.introduction)
    ? lesson.introduction.filter(Boolean)
    : lesson.introduction
      ? [String(lesson.introduction)]
      : [];
  const prob = lesson.problematique ? String(lesson.problematique).trim() : '';
  if (!introItems.length && !prob) return '';

  return `
    ${
      introItems.length
        ? `<section class="lesson-section" id="bloc-introduction">
            <h2 class="cluster" style="gap:0.5rem;">${renderIcon('book', { size: 21 })} <span>Introduction</span></h2>
            <div class="stack-sm lesson-prose" style="margin-top:0.75rem;">
              ${introItems.map((p) => `<p>${formatMathInline(p)}</p>`).join('')}
            </div>
          </section>`
        : ''
    }
    ${
      prob
        ? `<section class="lesson-section" id="bloc-problematique" style="padding-top:0.4rem;">
            ${renderPedagogicalBox({
              type: 'problematique',
              label: 'PROBLÉMATIQUE',
              title: 'Question directrice de la leçon',
              bodyHtml: `<p class="ped-problematique-text">${formatMathInline(prob)}</p>`
            })}
          </section>`
        : ''
    }
  `;
}

function renderConclusionBlock(lesson) {
  if (!lesson.conclusion) return '';
  const isObj = typeof lesson.conclusion === 'object' && !Array.isArray(lesson.conclusion);
  const synthese = isObj
    ? Array.isArray(lesson.conclusion.synthese)
      ? lesson.conclusion.synthese
      : [lesson.conclusion.synthese].filter(Boolean)
    : Array.isArray(lesson.conclusion)
      ? lesson.conclusion
      : [String(lesson.conclusion)];
  const transition = isObj && lesson.conclusion.transition ? String(lesson.conclusion.transition) : '';
  if (!synthese.length && !transition) return '';

  return `
    <section class="lesson-section" id="bloc-conclusion">
      <h2 class="cluster" style="gap:0.5rem;">${renderIcon('compass', { size: 21 })} <span>Conclusion</span></h2>
      <div class="lesson-conclusion-card stack-sm" style="margin-top:0.75rem;">
        ${synthese.map((p) => `<p style="margin:0;">${formatMathInline(p)}</p>`).join('')}
        ${transition ? `<p class="lesson-transition-line"><strong>Transition :</strong> ${formatMathInline(transition)}</p>` : ''}
      </div>
    </section>
  `;
}

function renderVocabulaireTableBlock(lesson) {
  const rows = Array.isArray(lesson.vocabulaire) ? lesson.vocabulaire.filter((r) => r && (r.mot || r.term)) : [];
  if (!rows.length) return '';
  return `
    <section class="lesson-section" id="bloc-vocabulaire">
      <h2 class="cluster" style="gap:0.5rem;">${renderIcon('books', { size: 21 })} <span>Vocabulaire essentiel</span></h2>
      <div class="table-wrap" style="margin-top:0.8rem;">
        <table class="data-table vocab-table">
          <thead>
            <tr>
              <th scope="col" style="width:28%;">Mot / Notion</th>
              <th scope="col">Sens / Définition</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (r) => `
              <tr>
                <td><strong>${escapeHtml(r.mot || r.term)}</strong></td>
                <td>${formatMathInline(r.sens || r.def || r.definition || '')}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderSubsectionsHtml(sec) {
  const subs = Array.isArray(sec.subsections) ? sec.subsections : [];
  if (!subs.length) return '';
  return `
    <div class="lesson-subsections">
      ${subs
        .map((sub, idx) => {
          const subId = sub.id || `${sec.id}-sub-${idx + 1}`;
          const num = sub.numero ? String(sub.numero).trim() : '';
          const title = String(sub.titre || sub.title || '').trim();
          const rawContent = sub.contenu ?? sub.paragraphs ?? [];
          const paragraphs = Array.isArray(rawContent) ? rawContent : rawContent ? [rawContent] : [];
          return `
            <div class="lesson-subsection" id="${escapeHtml(subId)}">
              <h3 class="lesson-subsection-title">
                ${num ? `<span class="lesson-subsection-num">${escapeHtml(num)}</span>` : ''}
                <span class="lesson-subsection-title-text">${formatMathInline(title)}</span>
              </h3>
              ${
                paragraphs.length
                  ? `<div class="stack-sm lesson-subsection-content">
                      ${paragraphs.map((p) => formatRichText(p)).join('')}
                    </div>`
                  : ''
              }
              ${renderRegleOrDefinitionBox(sub.definition, 'DÉFINITION')}
              ${renderRegleOrDefinitionBox(sub.regle, 'RÈGLE')}
              ${renderRegleOrDefinitionBox(sub.propriete, 'PROPRIÉTÉ')}
              ${renderSubsectionFormula(sub.formules ?? sub.formula)}
              ${renderDemonstrationBox(sub.demonstration)}
              ${renderSubsectionTable(sub.tableau ?? sub.table)}
              ${renderEquationsBox(sub.equations)}
              ${renderExempleResolu(sub.exempleResolu)}
              ${(Array.isArray(sub.exemplesResolus) ? sub.exemplesResolus : []).map((ex) => renderExempleResolu(ex)).join('')}
              ${renderMethodeBox(sub.methode)}
              ${renderChronologieBox(sub.chronologie)}
              ${renderNotionsBox(sub.notions)}
              ${renderComprendreBox(sub.aBienComprendre)}
              ${renderRemarqueBox(sub.remarque)}
              ${renderErreursFrequentes(sub.erreursFrequentes ?? sub.attention)}
              ${(sub.callouts || []).map((c) => renderCalloutBox(c)).join('')}
            </div>
          `;
        })
        .join('')}
    </div>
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

  const isSvtManual = isSvtManualLesson(lesson);
  const isHumanitiesTemplate = !isSvtManual && Boolean(
    lesson.template === 'humanities' || lesson.introduction || lesson.problematique || lesson.conclusion || lesson.vocabulaire?.length
  );
  const hasDiagnostic = Array.isArray(lesson.diagnosticQuiz) && lesson.diagnosticQuiz.length > 0;
  const sectionTocItems = [];
  (lesson.sections || []).forEach((sec, secIdx) => {
    const secId = sec.id || `sec-${secIdx + 1}`;
    sectionTocItems.push({ id: secId, label: sec.title, level: 1 });
    (sec.subsections || []).forEach((sub, subIdx) => {
      const subId = sub.id || `${secId}-sub-${subIdx + 1}`;
      const num = sub.numero ? `${String(sub.numero).trim()} ` : '';
      const subTitle = String(sub.titre || sub.title || `Partie ${subIdx + 1}`).trim();
      sectionTocItems.push({ id: subId, label: `${num}${subTitle}`, level: 2 });
    });
  });

  const tocItems = [
    { id: 'bloc-objectifs', label: isHumanitiesTemplate ? 'Ce que tu vas apprendre' : 'Objectifs & prérequis', level: 1 },
    ...(lesson.introduction ? [{ id: 'bloc-introduction', label: 'Introduction', level: 1 }] : []),
    ...(lesson.problematique ? [{ id: 'bloc-problematique', label: 'Problématique', level: 1 }] : []),
    ...(hasDiagnostic ? [{ id: 'bloc-diagnostic', label: 'Petit test de départ', level: 1 }] : []),
    ...sectionTocItems,
    ...(lesson.conclusion ? [{ id: 'bloc-conclusion', label: 'Conclusion', level: 1 }] : []),
    ...(lesson.vocabulaire?.length ? [{ id: 'bloc-vocabulaire', label: 'Vocabulaire', level: 1 }] : []),
    ...(lesson.quiz?.length ? [{ id: 'bloc-quiz', label: 'Quiz d’auto-évaluation', level: 1 }] : []),
    ...(lesson.exercises?.length ? [{ id: 'bloc-exercices', label: 'Exercices corrigés', level: 1 }] : []),
    { id: 'bloc-memo', label: 'Fiche mémo & lexique', level: 1 },
    { id: 'bloc-flashcards', label: 'Flashcards · Révision Express', level: 1 }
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
          title: `DaradjiSN — ${lesson.title}`,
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
          <ul class="toc-list" id="lesson-toc-list">
            ${tocItems
              .map(
                (item, idx) => `
                <li class="${item.level === 2 ? 'toc-item--sub' : 'toc-item'}">
                  <a href="#${escapeHtml(item.id)}" class="toc-link ${item.level === 2 ? 'toc-link--sub' : ''} ${idx === 0 ? 'is-active' : ''}" data-toc-target="${escapeHtml(item.id)}">${escapeHtml(item.label)}</a>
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

          <article class="lesson-paper is-paper-mode ${isSvtManual ? 'is-svt-manual' : ''}" id="lesson-paper">
            ${
              isSvtManual
                ? renderSvtManualBody(lesson, { cls, chapterNum, nextLesson })
                : `<header class="stack-sm" id="lesson-paper-header">
              <div class="cluster">
                <span class="badge badge-violet">${escapeHtml(cls?.name || lesson.classId)}</span>
                <span class="badge badge-indigo">${escapeHtml(subj?.name || lesson.subjectId)}</span>
                <span class="badge badge-coral">${escapeHtml(cat?.name || lesson.categoryId)}</span>
              </div>
              <p class="muted" style="font-weight:700;font-size:0.9rem;">
                Chapitre ${chapterNum} / ${totalSubjectChapters} · Programme officiel ${escapeHtml(cls?.name || lesson.classId)} · <span style="white-space:nowrap;">${escapeHtml(lesson.duration || '25 min')}</span>
              </p>
              <h1>${escapeHtml(lesson.title)}</h1>
              <p style="font-size:1.05em;color:var(--indigo-700);">${formatMathInline(lesson.description)}</p>
              <div class="cluster lesson-quicklinks" style="margin-top:0.4rem;" role="navigation" aria-label="Ressources liées à cette leçon">
                <a href="#bloc-objectifs" class="btn btn-soft btn-sm" data-toc-target="bloc-objectifs">Cours</a>
                ${lesson.exercises?.length ? `<a href="#bloc-exercices" class="btn btn-outline btn-sm" data-toc-target="bloc-exercices">Exercices (${lesson.exercises.length})</a>` : ''}
                ${lesson.quiz?.length ? `<a href="#bloc-quiz" class="btn btn-outline btn-sm" data-toc-target="bloc-quiz">Quiz (${lesson.quiz.length})</a>` : ''}
                <a href="#bloc-memo" class="btn btn-outline btn-sm" data-toc-target="bloc-memo">Fiche mémo &amp; lexique</a>
                <a href="#/td/${encodeURIComponent(lesson.id)}" class="btn btn-outline btn-sm" id="lesson-open-td-btn">TD imprimable</a>
                <a href="#/assistant?lecon=${encodeURIComponent(lesson.id)}" class="btn btn-outline btn-sm" id="lesson-ask-assistant-btn">Demander à l’assistant</a>
                <a href="#bloc-flashcards" class="btn btn-soft btn-sm" data-toc-target="bloc-flashcards">Flashcards · Révision Express</a>
                ${nextLesson ? `<a href="#/lecon/${encodeURIComponent(nextLesson.id)}" class="btn btn-outline btn-sm">Leçon suivante →</a>` : ''}
              </div>
            </header>

            ${
              lesson.videoSummary
                ? `<div class="callout callout-exemple" style="margin-top:1.25rem;">
                    <div class="callout-header">${renderIcon('video', { size: 18 })} Résumé de la capsule vidéo</div>
                    <p>${escapeHtml(lesson.videoSummary)}</p>
                  </div>`
                : ''
            }

            <section class="lesson-section" id="bloc-objectifs">
              ${
                isHumanitiesTemplate
                  ? `<div class="card card-lavender">
                      <h2 class="cluster" style="gap:0.5rem;margin-top:0;">${renderIcon('target', { size: 21 })} <span>Ce que tu vas apprendre</span></h2>
                      <ul style="margin:0.5rem 0 0;padding-left:1.25rem;">
                        ${(lesson.objectives || ['Comprendre les enjeux clés de la leçon.'])
                          .map((o) => `<li>${formatMathInline(o)}</li>`)
                          .join('')}
                      </ul>
                    </div>`
                  : `<h2 class="cluster" style="gap:0.5rem;">${renderIcon('target', { size: 22 })} <span>Objectifs &amp; Prérequis</span></h2>
                    <div class="grid grid-2" style="margin-top:0.85rem;">
                      <div class="card card-lavender">
                        <h3>À la fin de cette leçon, je sais :</h3>
                        <ul style="margin:0;padding-left:1.2rem;">
                          ${(lesson.objectives || ['Comprendre les notions clés du chapitre.'])
                            .map((o) => `<li>${formatMathInline(o)}</li>`)
                            .join('')}
                        </ul>
                      </div>
                      <div class="card card-lavender">
                        <h3>Prérequis conseillés :</h3>
                        <ul style="margin:0;padding-left:1.2rem;">
                          ${(lesson.prerequisites || ['Notions du niveau précédent.'])
                            .map((p) => `<li>${formatMathInline(p)}</li>`)
                            .join('')}
                        </ul>
                      </div>
                    </div>`
              }
            </section>

            ${renderIntroductionAndProblematique(lesson)}

            ${renderDiagnosticQuizBlock(lesson)}

            ${(() => {
              const schemaMap = new Map();
              (Array.isArray(lesson.schemas) ? lesson.schemas : []).forEach((s) => {
                if (s && s.id) schemaMap.set(s.id, s);
              });
              const usedSchemaIds = new Set();
              let diagramCounter = 0;
              const resolveSectionSchemas = (sec) => {
                const out = [];
                if (Array.isArray(sec.schemas)) {
                  sec.schemas.forEach((s) => {
                    if (s && typeof s === 'object') {
                      if (s.id) usedSchemaIds.add(s.id);
                      out.push(s);
                    }
                  });
                }
                if (Array.isArray(sec.schemaIds)) {
                  sec.schemaIds.forEach((sid) => {
                    const found = schemaMap.get(sid);
                    if (found && !usedSchemaIds.has(sid)) {
                      usedSchemaIds.add(sid);
                      out.push(found);
                    }
                  });
                }
                return out;
              };
              const sectionsHtml = (lesson.sections || [])
                .map((sec, secIdx) => {
                  const secSchemas = resolveSectionSchemas(sec);
                  const secSchemasHtml = secSchemas.map((s) => renderSvtDiagram(s, diagramCounter++)).join('');
                  return `
              <section class="lesson-section" id="${escapeHtml(sec.id || `sec-${secIdx + 1}`)}">
                <h2 class="lesson-section-title">${renderSectionTitle(sec.title)}</h2>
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
                  ${(sec.paragraphs || sec.body || []).map((p) => formatRichText(p)).join('')}
                </div>
                ${sec.formula ? `<div class="formula-box" role="region" aria-label="Formules clés">${formatFormulaBox(sec.formula)}</div>` : ''}
                ${sec.diagram ? renderDiagram(sec.diagram) : ''}
                ${secSchemasHtml}
                ${
                  sec.table
                    ? `<div class="table-wrap">
                        <table class="data-table">
                          <thead>
                            <tr>${sec.table.headers.map((h) => `<th scope="col">${formatMathInline(h)}</th>`).join('')}</tr>
                          </thead>
                          <tbody>
                            ${sec.table.rows
                              .map((row) => `<tr>${row.map((cell) => `<td>${formatMathInline(cell)}</td>`).join('')}</tr>`)
                              .join('')}
                          </tbody>
                        </table>
                      </div>`
                    : ''
                }
                ${renderSubsectionsHtml({ ...sec, id: sec.id || `sec-${secIdx + 1}` })}
                ${renderChronologieBox(sec.chronologie)}
                ${renderNotionsBox(sec.notions)}
                ${renderComprendreBox(sec.aBienComprendre)}
                ${(sec.callouts || (sec.callout ? [sec.callout] : [])).map((c) => renderCalloutBox(c)).join('')}
              </section>
            `;
                })
                .join('');
              const remainingSchemas = (Array.isArray(lesson.schemas) ? lesson.schemas : []).filter(
                (s) => s && (!s.id || !usedSchemaIds.has(s.id))
              );
              const remainingHtml = remainingSchemas.length
                ? `<section class="lesson-section" id="bloc-schemas">${remainingSchemas.map((s) => renderSvtDiagram(s, diagramCounter++)).join('')}</section>`
                : '';
              return sectionsHtml + remainingHtml;
            })()}

            ${renderConclusionBlock(lesson)}

            ${renderVocabulaireTableBlock(lesson)}`
            }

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
                        ${renderExerciseCardsHtml(visibleExercises, startIdx, exUi.expanded, lesson)}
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
                      .map((m) => `<li>${formatMathInline(m)}</li>`)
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
                              <dt style="font-weight:800;color:var(--indigo-900);">${formatMathInline(entry.term)}</dt>
                              <dd style="margin:0.1rem 0 0;color:var(--indigo-700);font-size:0.92rem;">${formatMathInline(entry.def)}</dd>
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
            ${renderReportButton({ kind: 'lesson', targetId: lesson.id, targetLabel: `${lesson.title} (${lesson.classId || ''})` })}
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
    title: `DaradjiSN — ${lesson.title}`,
    text: `Réviser « ${lesson.title} » sur DaradjiSN`
  });

  bindQuizWidget(container, lesson, store);
  bindFlashcardsWidget(container, lesson, store);
  bindSvtDiagrams(container);

  container.querySelectorAll('[data-toc-target]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.dataset.tocTarget;
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveTocLink(targetId);
      }
    });
  });

  // Surbrillance dynamique de la section / sous-section active dans le Sommaire sticky
  const tocLinks = [...container.querySelectorAll('#lesson-toc-list .toc-link[data-toc-target]')];
  const setActiveTocLink = (activeId) => {
    tocLinks.forEach((lnk) => {
      const isMatch = lnk.dataset.tocTarget === activeId;
      lnk.classList.toggle('is-active', isMatch);
      if (isMatch) lnk.setAttribute('aria-current', 'location');
      else lnk.removeAttribute('aria-current');
    });
  };

  if (typeof IntersectionObserver !== 'undefined' && tocLinks.length) {
    const observedEls = tocLinks
      .map((lnk) => document.getElementById(lnk.dataset.tocTarget))
      .filter(Boolean);
    const tocListEl = container.querySelector('#lesson-toc-list');
    const observer = new IntersectionObserver(
      (entries) => {
        if (tocListEl && !document.body.contains(tocListEl)) {
          observer.disconnect();
          return;
        }
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          setActiveTocLink(visible[0].target.id);
        }
      },
      { rootMargin: '-12% 0px -68% 0px', threshold: 0.01 }
    );
    observedEls.forEach((el) => observer.observe(el));
  }

  // Interaction du Petit test de départ (diagnosticQuiz)
  const diagBody = container.querySelector('#diagnostic-quiz-body');
  if (diagBody && Array.isArray(lesson.diagnosticQuiz) && lesson.diagnosticQuiz.length) {
    const diagQuestions = lesson.diagnosticQuiz.filter((q) => q && q.question && Array.isArray(q.options) && q.options.length);
    const diagAnswers = new Map();
    const scoreBadge = container.querySelector('#diagnostic-score-badge');
    const diagFooter = container.querySelector('#diagnostic-footer');
    const diagResultMsg = container.querySelector('#diagnostic-result-msg');
    const diagResetBtn = container.querySelector('#diagnostic-reset-btn');

    const syncDiagScore = () => {
      let ok = 0;
      diagAnswers.forEach((isOk) => {
        if (isOk) ok += 1;
      });
      if (scoreBadge) {
        scoreBadge.textContent = `${ok} / ${diagQuestions.length}`;
        scoreBadge.className = `badge ${diagAnswers.size === diagQuestions.length ? (ok === diagQuestions.length ? 'badge-success' : 'badge-coral') : 'badge-indigo'}`;
      }
      if (diagFooter && diagResultMsg) {
        if (diagAnswers.size === diagQuestions.length) {
          diagFooter.hidden = false;
          diagResultMsg.textContent =
            ok === diagQuestions.length
              ? `Parfait (${ok}/${diagQuestions.length}) ! Tu maîtrises les prérequis, tu peux attaquer le cours.`
              : `Score : ${ok}/${diagQuestions.length}. Relis les rappels ci-dessous avant d’avancer.`;
        } else {
          diagFooter.hidden = true;
        }
      }
    };

    diagBody.addEventListener('click', (e) => {
      const btn = e.target.closest('.diagnostic-opt-btn');
      if (!btn) return;
      const qIdx = Number(btn.dataset.diagQ);
      const optIdx = Number(btn.dataset.diagOpt);
      if (!Number.isFinite(qIdx) || diagAnswers.has(qIdx)) return;

      const q = diagQuestions[qIdx];
      const correctIdx = Number(q?.correctIndex ?? 0);
      const isRight = optIdx === correctIdx;
      diagAnswers.set(qIdx, isRight);

      const qCard = diagBody.querySelector(`.diagnostic-q-card[data-diag-index="${qIdx}"]`);
      qCard?.querySelectorAll('.diagnostic-opt-btn').forEach((b) => {
        const idx = Number(b.dataset.diagOpt);
        b.disabled = true;
        if (idx === correctIdx) b.classList.add('is-correct');
        else if (idx === optIdx && !isRight) b.classList.add('is-wrong');
      });

      const fb = diagBody.querySelector(`#diag-fb-${qIdx}`);
      if (fb) {
        fb.hidden = false;
        fb.className = `diagnostic-feedback ${isRight ? 'is-correct' : 'is-wrong'}`;
        const detail = q?.explanation || q?.feedback || '';
        fb.innerHTML = `<strong>${isRight ? 'Bien joué !' : 'À revoir :'}</strong> ${detail ? formatMathInline(detail) : isRight ? 'Tu as le bon réflexe.' : `La bonne réponse était ${String.fromCharCode(65 + correctIdx)}.`}`;
      }

      syncDiagScore();
    });

    diagResetBtn?.addEventListener('click', () => {
      diagAnswers.clear();
      diagBody.querySelectorAll('.diagnostic-opt-btn').forEach((b) => {
        b.disabled = false;
        b.classList.remove('is-correct', 'is-wrong');
      });
      diagBody.querySelectorAll('.diagnostic-feedback').forEach((fb) => {
        fb.hidden = true;
        fb.innerHTML = '';
      });
      syncDiagScore();
    });
  }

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
      title: `DaradjiSN — ${lesson.title}`,
      text: `Découvre cette leçon sur DaradjiSN : ${lesson.title}`,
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
          ${renderExerciseCardsHtml(visible, startIdx, exUi.expanded, lesson)}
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
        const idx = Number(solBtn.dataset.exerciseIndex);
        const setOpen = (open) => {
          box.hidden = !open;
          if (Number.isFinite(idx)) {
            if (open) exUi.expanded.add(idx);
            else exUi.expanded.delete(idx);
          }
          solBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
          solBtn.innerHTML = solutionButtonHtml(open, false);
        };
        const fill = (text) => {
          const body = box.querySelector('.exercise-solution');
          if (body) body.innerHTML = formatExerciseContent(text);
          renderAllMath(box);
        };
        if (!box.hidden) return setOpen(false);

        const text = Number.isFinite(idx) ? exerciseSolutionText(lesson, allExercises[idx], idx) : undefined;
        if (typeof text === 'string') {
          fill(text);
          return setOpen(true);
        }
        // Correction servie par izikit : compte et Pass exigés (le serveur vérifie aussi).
        if (!getCurrentUser()) return openAuthModal();
        if (!hasActivePass()) return openPassPaywallModal({ feature: 'les corrections détaillées des exercices' });
        solBtn.disabled = true;
        const body = box.querySelector('.exercise-solution');
        if (body) body.textContent = 'Chargement de la correction…';
        setOpen(true);
        loadTdCorrections(lesson.id).then((outcome) => {
          solBtn.disabled = false;
          if (!box.isConnected) return;
          if (outcome === 'ok') {
            fill(exerciseSolutionText(lesson, allExercises[idx], idx) || SOLUTION_MISSING_TEXT);
            return;
          }
          setOpen(false);
          if (outcome === 'login') openAuthModal();
          else if (outcome === 'pass') openPassPaywallModal({ feature: 'les corrections détaillées des exercices' });
          else if (outcome === 'missing') showToast(SOLUTION_MISSING_TEXT);
          else showToast('Impossible de charger la correction. Vérifie ta connexion et réessaie.');
        });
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

  bindReportButtons(container);
  // Fin de bindLessonView
}
