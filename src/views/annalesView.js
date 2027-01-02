import { ANNALES_PAPERS } from '../data/annales.js';
import { canAccessAnnale, filterClasses } from '../lib/classAccess.js';
import { BAC_SERIES_LIST, normalizeSubjectKey, isOfficialAnnale } from '../data/annales/helpers.js';
import {
  renderAnnalesReader,
  bindAnnalesReader,
  clearAnnaleExamTimer
} from '../components/annalesReader.js';
import { bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon } from '../components/icons.js';
import { escapeHtml } from '../utils/dom.js';

const EXAM_BY_CLASS = { '3eme': 'BFEM', terminale: 'Baccalauréat' };

let seriesFilter = '';
const seriesLabel = (code) => (code === 'G' ? 'STEG' : code);
let lastSubjectKey = '';

function examShort(exam) {
  return exam === 'Baccalauréat' ? 'BAC' : exam;
}

function papersFor(classId, subjectId) {
  const exam = EXAM_BY_CLASS[classId];
  if (!exam) return [];
  const key = normalizeSubjectKey(subjectId);
  return ANNALES_PAPERS.filter(
    (p) => canAccessAnnale(p) && p.exam === exam && (!subjectId || normalizeSubjectKey(p.subjectSlug || p.subjectId) === key)
  );
}

function yearsRange(papers) {
  const ys = papers.map((p) => Number(p.year)).filter(Number.isFinite);
  if (!ys.length) return '';
  const lo = Math.min(...ys);
  const hi = Math.max(...ys);
  return lo === hi ? String(lo) : `${lo}–${hi}`;
}

/** Matières d'une classe d'examen : celles du programme + celles qui n'ont que des annales. */
function annaleSubjectsOf(store, classId) {
  const cls = store.getClassById(classId);
  if (!cls) return [];
  const out = [];
  const seen = new Set();
  (cls.subjects || []).forEach((sid) => {
    const subj = store.getSubjectById(sid);
    if (!subj) return;
    seen.add(normalizeSubjectKey(sid));
    out.push({ id: subj.id, name: subj.name, papers: papersFor(classId, subj.id) });
  });
  papersFor(classId, '').forEach((p) => {
    const key = normalizeSubjectKey(p.subjectSlug || p.subjectId);
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ id: key, name: p.subjectLabel, papers: papersFor(classId, key) });
  });
  return out.filter((s) => s.papers.length);
}

/** Convertit ?exam= / ?classe= (anciens liens) en identifiant de classe. */
const CORRECTION_KEY = /solution|correction|corrig|finalresult|answer|justification/i;
const hasInlineCorrection = (value) =>
  Array.isArray(value)
    ? value.some(hasInlineCorrection)
    : value && typeof value === 'object'
      ? Object.entries(value).some(([k, v]) => (CORRECTION_KEY.test(k) && typeof v === 'string' ? v.trim() !== '' : CORRECTION_KEY.test(k) && v && typeof v === 'object' ? Object.keys(v).length > 0 : hasInlineCorrection(v)))
      : false;

/** Libellé « Corrigé disponible » : seulement si le sujet a vraiment un corrigé (PDF, serveur ou texte). */
function correctionNote(paper) {
  const has = paper.hasCorrectionPdf || paper.corrigesServeur === true || hasInlineCorrection(paper.exercises);
  if (!has) return '';
  return paper.correctionKind === 'grille' ? 'Grille de correction disponible' : 'Corrigé disponible';
}

export function classIdFromAnnalesParams(params = {}) {
  const v = String(params.classe || params.exam || '').toLowerCase();
  if (v === '3eme' || v === '3ème' || v === 'bfem') return '3eme';
  if (v === 'terminale' || v === 'tle' || v === 'bac' || v.startsWith('baccalaur')) return 'terminale';
  return '';
}

/** Identifiant de matière du programme correspondant à un paramètre ?matiere=. */
export function subjectIdForAnnales(store, classId, raw) {
  const key = normalizeSubjectKey(raw);
  const subjects = annaleSubjectsOf(store, classId);
  return (subjects.find((s) => s.id === raw) || subjects.find((s) => normalizeSubjectKey(s.id) === key))?.id || raw;
}

function subjectRow(cls, subj, idx) {
  const official = subj.papers.filter(isOfficialAnnale);
  const range = yearsRange(official.length ? official : subj.papers);
  const n = official.length;
  const nTrain = subj.papers.length - n;
  const trainTxt = nTrain ? ` · ${nTrain} d’entraînement` : '';
  return `
    <a class="cl-row" href="#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}/annales">
      <span class="cl-num">${idx + 1}</span>
      <span class="cl-body">
        <span class="cl-title">${escapeHtml(subj.name)}</span>
        <span class="cl-meta">${escapeHtml(examShort(EXAM_BY_CLASS[cls.id]))} · ${n} sujet${n > 1 ? 's' : ''} officiel${n > 1 ? 's' : ''} · Sessions ${escapeHtml(range)}${escapeHtml(trainTxt)}</span>
      </span>
      <span class="cl-chev" aria-hidden="true">›</span>
    </a>`;
}

export function renderAnnalesHubView(store, classId = '') {
  clearAnnaleExamTimer();
  const classes = filterClasses(
    (classId ? [classId] : Object.keys(EXAM_BY_CLASS)).map((id) => store.getClassById(id)).filter(Boolean)
  );
  const single = classId ? classes[0] : null;
  const title = single
    ? `Annales du ${EXAM_BY_CLASS[single.id] === 'BFEM' ? 'BFEM' : 'Baccalauréat'} — ${single.name}`
    : 'Annales BFEM & Baccalauréat';

  const total = classes.reduce((n, cls) => n + annaleSubjectsOf(store, cls.id).length, 0);
  const blocks = classes
    .map((cls) => {
      const subjects = annaleSubjectsOf(store, cls.id);
      const rows = subjects.map((s, i) => subjectRow(cls, s, i)).join('');
      return `
        <section>
          ${single ? '' : `<div class="cl-sec-head"><h2 class="cl-h2">${escapeHtml(cls.name)} · ${escapeHtml(EXAM_BY_CLASS[cls.id])}</h2></div>`}
          <div class="cl-list">${rows}</div>
        </section>`;
    })
    .join('');

  return `
    <div class="cl-page">
      <header class="cl-head">
        ${single ? `<a class="cl-eyebrow" href="#/classe/${encodeURIComponent(single.id)}">${escapeHtml(single.name)} · Annales</a>` : '<span class="cl-eyebrow">Annales</span>'}
        <h1 class="cl-h1">${escapeHtml(title)}</h1>
        <p class="cl-intro">Choisis ta matière : les sujets officiels sont les PDF publiés par l’Office du Bac et le MEN ; les sujets d’entraînement DaradjiSN sont signalés comme non officiels.</p>
        <a href="#/examen-blanc" class="cl-cta">${renderIcon('play', { size: 16 })}<span>Examen blanc</span></a>
      </header>
      <div class="cl-wrap">
        <div>
          <div class="cl-sec-head"><h2 class="cl-h2">Matières</h2><span class="cl-count">${total} matière${total > 1 ? 's' : ''}</span></div>
          ${blocks}
        </div>
      </div>
    </div>`;
}

/** Annales d'une matière dans une classe : « Annales du BFEM — Physique-Chimie 3ème ». */
export function renderSubjectAnnalesView(store, classId, subjectId) {
  clearAnnaleExamTimer();
  const cls = store.getClassById(classId);
  const exam = EXAM_BY_CLASS[classId];
  if (!cls || !exam) return renderAnnalesHubView(store, '');

  const subjectKey = `${classId}/${subjectId}`;
  if (subjectKey !== lastSubjectKey) {
    lastSubjectKey = subjectKey;
    seriesFilter = '';
  }

  const all = papersFor(classId, subjectId).sort(
    (a, b) => b.year - a.year || String(a.series || '').localeCompare(String(b.series || ''))
  );
  const subj = store.getSubjectById(subjectId);
  const subjectName = subj?.name || all[0]?.subjectLabel || subjectId;
  const examName = exam === 'BFEM' ? 'BFEM' : 'Baccalauréat';
  const title = `Annales du ${examName} — ${subjectName} ${cls.name}`;

  const seriesList = BAC_SERIES_LIST.filter((s) => all.some((p) => (p.seriesCodes || []).includes(s)));
  const showSeries = exam === 'Baccalauréat' && seriesList.length > 1;
  const shown = seriesFilter ? all.filter((p) => (p.seriesCodes || []).includes(seriesFilter)) : all;

  const renderCard = (paper, idx) => {
    const official = isOfficialAnnale(paper);
    const pdf = paper.format === 'official-pdf';
    const serie = paper.exam === 'Baccalauréat' && (paper.seriesCodes || []).length ? ` · Série ${(paper.seriesCodes || []).map(seriesLabel).join(' · ')}` : '';
    let status;
    if (!official) status = 'Entraînement · non officiel';
    else if (pdf || paper.hasSubjectPdf) {
      const hasCorr = paper.hasCorrectionPdf;
      const corr = paper.correctionKind === 'grille' ? 'grille de correction' : 'corrigé';
      status = !paper.hasSubjectPdf && hasCorr ? `PDF officiel · ${corr} seul` : hasCorr ? `PDF officiel · sujet + ${corr}` : 'PDF officiel · sujet';
    }
    else status = 'Sujet officiel';
    const corrNote = /corrigé|correction/.test(status) ? '' : correctionNote(paper);
    return `
        <a class="cl-row" href="#/annales/${encodeURIComponent(paper.id)}">
          <span class="cl-num">${idx + 1}</span>
          <span class="cl-body">
            <span class="cl-title">${escapeHtml(paper.title)}</span>
            <span class="cl-meta">${escapeHtml(examShort(paper.exam))} ${escapeHtml(String(paper.year))}${escapeHtml(serie)} · <span class="${official ? 'cl-ok' : 'cl-training'}">${status}</span>${corrNote ? ` · <span class="cl-corr">${corrNote}</span>` : ''}</span>
          </span>
          <span class="cl-chev" aria-hidden="true">›</span>
        </a>`;
  };
  const shownOfficial = shown.filter(isOfficialAnnale);
  const shownTraining = shown.filter((p) => !isOfficialAnnale(p));
  const section = (heading, count, rows, note = '') =>
    rows.length
      ? `<div class="cl-sec-head"><h2 class="cl-h2">${heading}</h2><span class="cl-count">${count} sujet${count > 1 ? 's' : ''}</span></div>
          ${note}
          <div class="cl-list">${rows.map(renderCard).join('')}</div>`
      : '';
  const officialAll = all.filter(isOfficialAnnale);

  return `
    <div class="cl-page">
      <header class="cl-head">
        <a class="cl-eyebrow" href="#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subjectId)}">${escapeHtml(cls.name)} · ${escapeHtml(subjectName)}</a>
        <h1 class="cl-h1">${escapeHtml(title)}</h1>
        <p class="cl-intro">${officialAll.length} sujet${officialAll.length > 1 ? 's' : ''} officiel${officialAll.length > 1 ? 's' : ''}${officialAll.length ? ` · sessions ${escapeHtml(yearsRange(officialAll))}` : ''}${all.length > officialAll.length ? ` · ${all.length - officialAll.length} sujet${all.length - officialAll.length > 1 ? 's' : ''} d’entraînement` : ''}</p>
        <a href="#/examen-blanc" class="cl-cta">${renderIcon('play', { size: 16 })}<span>Examen blanc</span></a>
      </header>
      <div class="cl-wrap">
        ${
          showSeries
            ? `<div class="ar-filter-row">
                <span class="ar-filter-label">Série :</span>
                <div class="ar-filter-pills" role="group" aria-label="Filtrer par série du Baccalauréat">
                  <button type="button" class="ar-filter-pill ${!seriesFilter ? 'is-active' : ''}" data-annale-series="">Toutes</button>
                  ${seriesList
                    .map(
                      (s) =>
                        `<button type="button" class="ar-filter-pill ${seriesFilter === s ? 'is-active' : ''}" data-annale-series="${s}">${seriesLabel(s)}</button>`
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }
        <div>
          ${
            shown.length
              ? `${section('Sujets officiels', shownOfficial.length, shownOfficial) || '<p class="cl-note">Aucun sujet officiel de cette matière pour le moment.</p>'}
                 ${section(
                   'Sujets d’entraînement DaradjiSN',
                   shownTraining.length,
                   shownTraining,
                   '<p class="cl-note">Ces sujets ne sont pas des épreuves officielles : ils ont été rédigés par DaradjiSN sur le modèle de l’examen pour t’entraîner.</p>'
                 )}`
              : `<div class="cl-empty"><p>Aucune annale de ${escapeHtml(subjectName)} pour le moment.</p>
                  <a href="#/classe/${encodeURIComponent(cls.id)}/annales" class="cl-cta cl-cta--dark">Toutes les matières</a></div>`
          }
        </div>
      </div>
    </div>`;
}

export function renderAnnaleDetailView(paperId) {
  return renderAnnalesReader(paperId);
}

export function bindAnnalesView(container, renderApp, paperId = null) {
  if (!paperId) {
    bindBreadcrumbShare(container, {
      title: 'DaradjiSN — Annales BFEM & Baccalauréat',
      text: "Annales BFEM et Baccalauréat : sujets officiels et d'entraînement, avec des corrigés, sur DaradjiSN"
    });
    container.querySelectorAll('[data-annale-series]').forEach((btn) => {
      btn.addEventListener('click', () => {
        seriesFilter = btn.dataset.annaleSeries || '';
        renderApp();
      });
    });
    return;
  }

  bindAnnalesReader(container, renderApp, paperId);
}
