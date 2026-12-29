import { ANNALES_PAPERS } from '../data/annales.js';
import { BAC_SERIES_LIST, normalizeSubjectKey } from '../data/annales/index.js';
import {
  renderAnnalesReader,
  bindAnnalesReader,
  clearAnnaleExamTimer
} from '../components/annalesReader.js';
import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon } from '../components/icons.js';
import { escapeHtml } from '../utils/dom.js';

const EXAM_BY_CLASS = { '3eme': 'BFEM', terminale: 'Baccalauréat' };
const SUBJECT_TONES = ['mathematiques', 'francais', 'physique-chimie', 'svt', 'histoire', 'geographie', 'anglais', 'philosophie', 'economie'];

let seriesFilter = '';
let lastSubjectKey = '';

function examShort(exam) {
  return exam === 'Baccalauréat' ? 'BAC' : exam;
}

function papersFor(classId, subjectId) {
  const exam = EXAM_BY_CLASS[classId];
  if (!exam) return [];
  const key = normalizeSubjectKey(subjectId);
  return ANNALES_PAPERS.filter(
    (p) => p.exam === exam && (!subjectId || normalizeSubjectKey(p.subjectSlug || p.subjectId) === key)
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

function subjectTile(cls, subj) {
  const toneKey = SUBJECT_TONES.includes(subj.id) ? subj.id : 'default';
  const range = yearsRange(subj.papers);
  return `
    <article class="cv-card subj-ac--${toneKey}">
      <div class="cv-top">
        <span class="cv-num">${escapeHtml(examShort(EXAM_BY_CLASS[cls.id]))} · ${escapeHtml(cls.name)}</span>
        <span class="cv-badge">${subj.papers.length} sujet${subj.papers.length > 1 ? 's' : ''}</span>
      </div>
      <h2 class="cv-title">${escapeHtml(subj.name)}</h2>
      <p class="muted" style="margin:0;font-size:0.82rem;">Sessions ${escapeHtml(range)}</p>
      <div class="cv-foot">
        <a href="#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}/annales" class="cv-open">Ouvrir</a>
      </div>
    </article>`;
}

/** Accueil des annales : une classe (liste des matières) ou les deux classes d'examen. */
export function renderAnnalesHubView(store, classId = '') {
  clearAnnaleExamTimer();
  const classes = (classId ? [classId] : Object.keys(EXAM_BY_CLASS))
    .map((id) => store.getClassById(id))
    .filter(Boolean);
  const single = classId ? classes[0] : null;
  const title = single
    ? `Annales du ${EXAM_BY_CLASS[single.id] === 'BFEM' ? 'BFEM' : 'Baccalauréat'} — ${single.name}`
    : 'Annales BFEM & Baccalauréat';
  const crumbs = single
    ? [{ label: 'Accueil', href: '#/' }, { label: single.name, href: `#/classe/${encodeURIComponent(single.id)}` }, { label: 'Annales' }]
    : [{ label: 'Accueil', href: '#/' }, { label: 'Annales' }];

  const blocks = classes
    .map((cls) => {
      const subjects = annaleSubjectsOf(store, cls.id);
      return `
        <div class="stack-md" style="margin-bottom:1.5rem;">
          ${single ? '' : `<h2 style="margin:0;">${escapeHtml(cls.name)} · ${escapeHtml(EXAM_BY_CLASS[cls.id])}</h2>`}
          <div class="cv-grid">${subjects.map((s) => subjectTile(cls, s)).join('')}</div>
        </div>`;
    })
    .join('');

  return `
    <div class="container">
      ${renderBreadcrumb(crumbs, { title: `DaradjiSN — ${title}`, text: `${title} avec corrigés sur DaradjiSN` })}
      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div class="stack-sm">
            <h1>${escapeHtml(title)}</h1>
            <p class="muted">Choisis ta matière : chaque sujet est rangé par classe et par matière, avec chronomètre et corrigé détaillé.</p>
          </div>
          <a href="#/examen-blanc" class="btn btn-primary btn-sm">${renderIcon('play', { size: 16 })}<span>Examen blanc</span></a>
        </div>
        ${blocks}
      </section>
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
  const toneKey = SUBJECT_TONES.includes(subjectId) ? subjectId : 'default';

  const cards = shown
    .map((paper) => {
      const pdf = paper.format === 'official-pdf';
      const badge = paper.exam === 'Baccalauréat' ? (paper.seriesCodes || []).join(' · ') : '';
      return `
        <article class="cv-card subj-ac--${toneKey}">
          <div class="cv-top">
            <span class="cv-num">${escapeHtml(examShort(paper.exam))} ${escapeHtml(String(paper.year))}</span>
            ${badge ? `<span class="cv-badge">${escapeHtml(badge)}</span>` : ''}
          </div>
          <h2 class="cv-title">${escapeHtml(paper.title)}</h2>
          <div class="cv-status">
            <span class="cv-chip cv-chip--ok">${pdf ? (paper.correctionPdfUrl ? 'Sujet + corrigé' : 'Sujet') : 'Corrigé détaillé'}</span>
          </div>
          <div class="cv-foot">
            <a href="#/annales/${encodeURIComponent(paper.id)}" class="cv-open">Ouvrir</a>
          </div>
        </article>`;
    })
    .join('');

  return `
    <div class="container">
      ${renderBreadcrumb(
        [
          { label: 'Accueil', href: '#/' },
          { label: cls.name, href: `#/classe/${encodeURIComponent(cls.id)}` },
          { label: subjectName, href: `#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subjectId)}` },
          { label: 'Annales' }
        ],
        { title: `DaradjiSN — ${title}`, text: `${title} avec corrigés sur DaradjiSN` }
      )}
      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div class="stack-sm">
            <div class="cluster">
              <span class="badge badge-violet">${escapeHtml(cls.name)}</span>
              <span class="badge badge-indigo">${escapeHtml(subjectName)}</span>
            </div>
            <h1>${escapeHtml(title)}</h1>
            <p class="muted">${all.length} sujet${all.length > 1 ? 's' : ''} · sessions ${escapeHtml(yearsRange(all))}</p>
          </div>
          <a href="#/examen-blanc" class="btn btn-outline btn-sm">${renderIcon('play', { size: 16 })}<span>Examen blanc</span></a>
        </div>

        ${
          showSeries
            ? `<div class="ar-filter-row" style="margin-bottom:1rem;">
                <span class="ar-filter-label">Série :</span>
                <div class="ar-filter-pills" role="group" aria-label="Filtrer par série du Baccalauréat">
                  <button type="button" class="ar-filter-pill ${!seriesFilter ? 'is-active' : ''}" data-annale-series="">Toutes</button>
                  ${seriesList
                    .map(
                      (s) =>
                        `<button type="button" class="ar-filter-pill ${seriesFilter === s ? 'is-active' : ''}" data-annale-series="${s}">${s}</button>`
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }

        ${
          shown.length
            ? `<div class="cv-grid">${cards}</div>`
            : `<div class="card"><p class="muted">Aucune annale de ${escapeHtml(subjectName)} pour le moment.</p>
                <a href="#/classe/${encodeURIComponent(cls.id)}/annales" class="btn btn-outline btn-sm" style="align-self:flex-start;">Toutes les matières</a></div>`
        }
      </section>
    </div>`;
}

export function renderAnnaleDetailView(paperId) {
  return renderAnnalesReader(paperId);
}

export function bindAnnalesView(container, renderApp, paperId = null) {
  if (!paperId) {
    bindBreadcrumbShare(container, {
      title: 'DaradjiSN — Annales BFEM & Baccalauréat',
      text: 'Annales BFEM et Baccalauréat avec corrigés détaillés sur DaradjiSN'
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
