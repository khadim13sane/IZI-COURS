/**
 * Composant réutilisable AnnalesReader — Lecteur d’Annales officielles (BFEM 3ème & BAC Terminale)
 * - Zone A : Barre sticky (Fil d’Ariane, ← Session-1 / Session+1 →, Mode Papier par défaut, Chrono Mode Examen, Zoom, Plein écran, Hors ligne, Partager)
 * - Zone B : Page de garde officielle DaradjiSN (métadonnées, Mode d’emploi, mini-sommaire 2 ancres)
 * - Zone C : Partie 1 — Sujet officiel intégral (QCM, tableaux stats, figures SVG, KaTeX, barèmes, mention DEXCO/Office du Bac)
 * - Zone D : Partie 2 — Corrigé détaillé avec verrouillage anti-spoil + passAccess.js + Mode Admin 100 % déverrouillé
 */
import { ANNALES_PAPERS } from '../data/annales.js';
import { getAdjacentAnnales, normalizeSubjectKey, isOfficialAnnale } from '../data/annales/helpers.js';
import { renderBreadcrumb, bindBreadcrumbShare } from './breadcrumb.js';
import { renderIcon } from './icons.js';
import { showToast } from './toast.js';
import { hasActivePass, isAdminBypassActive } from '../lib/passAccess.js';
import { openPassPaywallModal } from './passPaywallModal.js';
import { openAuthModal } from './authModal.js';
import { renderReportButton, bindReportButtons } from './reportButton.js';
import { loadAnnaleCorrections, needsServerCorrections, getCachedCorrections, withCorrections } from '../lib/corriges.js';
import { escapeHtml } from '../utils/dom.js';
import { setExamFocusLock, clearExamFocusLock, getExamFocusLock } from '../lib/examFocusLock.js';
import { formatMathInline, formatExerciseContent } from '../utils/mathFormat.js';

/** Anciens identifiants d'annales remplacés par la version officielle de l'Office du Bac. */
const ANNALE_ID_ALIASES = {
  'bac-s1-maths-2025-officiel': 'bac-s1-maths-2025-office-du-bac',
  'bac-s2-maths-2025-officiel': 'bac-s2-maths-2025-office-du-bac',
  'bac-s2-pc-2025-officiel': 'bac-s2-pc-2025-office-du-bac',
  'bac-s2-svt-2025-officiel': 'bac-s2-svt-2025-office-du-bac',
  'bac-anglais-2025-officiel': 'bac-l-anglais-2025-office-du-bac'
};

/** Liens vers le PDF officiel d'une épreuve transcrite (sujet et corrigé de l'Office du Bac). */
function renderOfficialPdfLinks(paper) {
  if (!paper.subjectPdfUrl) return '';
  const link = (url, label) =>
    `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${renderIcon('download', { size: 14 })}<span>${label}</span></a>`;
  return `<div class="ar-pdf-meta-bar ar-pdf-links">
    <span><strong>Document officiel</strong> · Office du Bac (UCAD)</span>
    ${link(paper.subjectPdfUrl, 'Sujet officiel (PDF)')}
    ${paper.correctionPdfUrl ? link(paper.correctionPdfUrl, `${correctionNoun(paper)} (PDF)`) : ''}
  </div>`;
}

/** Nom du document de correction : « Grille de correction officielle » quand l'Office ne publie qu'une grille (correctionKind: 'grille'). */
function correctionNoun(paper) {
  return paper.correctionKind === 'grille' ? 'Grille de correction officielle' : 'Corrigé officiel';
}

/** Corrigés PDF d'une annale officielle : liste `correctionPdfs` ([{ label, url }]) ou `correctionPdfUrl` seul. */
function correctionPdfList(paper) {
  if (Array.isArray(paper.correctionPdfs) && paper.correctionPdfs.length) return paper.correctionPdfs;
  return paper.correctionPdfUrl ? [{ label: '', url: paper.correctionPdfUrl }] : [];
}

export function resolveAnnaleId(paperId) {
  return ANNALE_ID_ALIASES[paperId] || paperId;
}

/** Classe à afficher dans la barre latérale pour une annale (Terminale pour le BAC, 3ème pour le BFEM). */
export function getAnnaleClassId(paperId) {
  const paper = ANNALES_PAPERS.find((p) => p.id === resolveAnnaleId(paperId));
  if (!paper) return null;
  return paper.classId || (paper.exam === 'BFEM' ? '3eme' : 'terminale');
}

let activeAnnaleTimerId = null;

export function clearAnnaleExamTimer() {
  if (activeAnnaleTimerId) {
    window.clearInterval(activeAnnaleTimerId);
    activeAnnaleTimerId = null;
  }
}

function formatChrono(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

function isAnnaleUnlocked(paperId) {
  try {
    return localStorage.getItem(`daraji:annaleUnlocked:${paperId}`) === '1';
  } catch {
    return false;
  }
}

function setAnnaleUnlocked(paperId) {
  try {
    localStorage.setItem(`daraji:annaleUnlocked:${paperId}`, '1');
  } catch {
    // ignore storage errors
  }
}

function isAnnaleOffline(paperId) {
  try {
    return localStorage.getItem(`daraji:annaleOffline:${paperId}`) === '1';
  } catch {
    return false;
  }
}

function toggleAnnaleOffline(paperId) {
  const next = !isAnnaleOffline(paperId);
  try {
    localStorage.setItem(`daraji:annaleOffline:${paperId}`, next ? '1' : '0');
  } catch {
    // ignore storage errors
  }
  return next;
}

function renderDataTableHtml(tbl) {
  if (!tbl || !Array.isArray(tbl.headers) || !Array.isArray(tbl.rows)) return '';
  return `
    <div class="ar-table-scroll">
      <table class="data-table ar-table">
        <thead>
          <tr>${tbl.headers.map((h) => `<th scope="col">${formatMathInline(h)}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${tbl.rows
            .map((row) => `<tr>${row.map((c) => `<td>${formatMathInline(c)}</td>`).join('')}</tr>`)
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function detectExamType(paper) {
  if (paper?.typeEpreuve) return paper.typeEpreuve;
  const slug = normalizeSubjectKey(paper?.subjectSlug || paper?.subjectId);
  if (slug === 'svt') return 'svt';
  if (slug === 'francais' || slug === 'histoire' || slug === 'geographie' || slug === 'histoire-geo' || slug === 'philosophie') {
    return 'lettres_sh';
  }
  if (slug === 'anglais' || slug === 'espagnol' || slug === 'arabe') return 'langues';
  return 'sciences';
}

function renderPaperSupportText(paper, typeEpreuve) {
  if (typeEpreuve === 'langues' && paper.readingText) {
    const rt = paper.readingText;
    return `
      <div class="ar-reading-box">
        <div class="ar-reading-head">
          <span class="ar-reading-kicker">TEXTE SUPPORT · READING PASSAGE</span>
          ${rt.title ? `<h3>${escapeHtml(rt.title)}</h3>` : ''}
        </div>
        <div class="ar-reading-paragraphs">
          ${(rt.paragraphs || [])
            .map(
              (p, i) => `
            <p class="ar-reading-para">
              <span class="ar-para-num">[${i + 1}]</span>
              <span>${escapeHtml(p)}</span>
            </p>
          `
            )
            .join('')}
        </div>
        ${rt.source ? `<p class="ar-reading-source">— ${escapeHtml(rt.source)}</p>` : ''}
      </div>
    `;
  }
  if (typeEpreuve === 'lettres_sh' && paper.supportText) {
    const st = paper.supportText;
    return `
      <blockquote class="ar-quote-box">
        ${st.kicker ? `<span class="ar-reading-kicker">${escapeHtml(st.kicker)}</span>` : ''}
        ${st.title ? `<h3>${escapeHtml(st.title)}</h3>` : ''}
        ${(st.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        ${st.author || st.source ? `<footer class="ar-quote-footer">— ${escapeHtml([st.author, st.source].filter(Boolean).join(', '))}</footer>` : ''}
      </blockquote>
    `;
  }
  return '';
}

function renderDocumentsListHtml(docs) {
  if (!Array.isArray(docs) || !docs.length) return '';
  return `
    <div class="ar-docs-stack">
      ${docs
        .map(
          (doc, i) => `
        <div class="ar-doc-card">
          <div class="ar-doc-head">
            <span class="ar-doc-badge">${escapeHtml(doc.label || `Document ${i + 1}`)}</span>
            ${doc.title ? `<strong>${escapeHtml(doc.title)}</strong>` : ''}
          </div>
          ${doc.text ? `<p class="ar-doc-text">${formatMathInline(doc.text)}</p>` : ''}
          ${renderDataTableHtml(doc.dataTable)}
          ${
            doc.figureSvg
              ? `<figure class="ar-figure">
                  <div class="ar-figure-canvas">${doc.figureSvg}</div>
                  ${doc.figureCaption ? `<figcaption class="ar-figure-caption">${formatMathInline(doc.figureCaption)}</figcaption>` : ''}
                </figure>`
              : ''
          }
          ${doc.source ? `<p class="ar-doc-source">Source : ${escapeHtml(doc.source)}</p>` : ''}
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

function renderDissertationCorrectionHtml(dc) {
  if (!dc) return '';
  return `
    <div class="ar-diss-blocks">
      ${
        dc.analyse
          ? `<div class="ar-diss-block ar-diss-block--analyse">
              <h4>1. Analyse du sujet &amp; définition des termes clés</h4>
              ${Array.isArray(dc.analyse.motsCles) && dc.analyse.motsCles.length ? `<ul class="ar-diss-list">${dc.analyse.motsCles.map((m) => `<li><strong>${escapeHtml(m.terme)} :</strong> ${escapeHtml(m.definition)}</li>`).join('')}</ul>` : ''}
              ${dc.analyse.reformulation ? `<p><strong>Reformulation :</strong> ${escapeHtml(dc.analyse.reformulation)}</p>` : ''}
              ${dc.analyse.horsSujet ? `<p class="ar-diss-warn"><strong>Hors-sujet à éviter :</strong> ${escapeHtml(dc.analyse.horsSujet)}</p>` : ''}
            </div>`
          : ''
      }
      ${
        dc.problematique
          ? `<div class="ar-diss-block ar-diss-block--prob">
              <h4>2. Problématique</h4>
              <p class="ar-diss-prob-text">${escapeHtml(dc.problematique)}</p>
            </div>`
          : ''
      }
      ${
        dc.introduction
          ? `<div class="ar-diss-block">
              <h4>3. Introduction entièrement rédigée</h4>
              <p class="ar-diss-prose">${escapeHtml(dc.introduction)}</p>
            </div>`
          : ''
      }
      ${
        Array.isArray(dc.plan) && dc.plan.length
          ? `<div class="ar-diss-block">
              <h4>4. Plan détaillé &amp; développement argumenté</h4>
              <div class="ar-diss-plan">
                ${dc.plan
                  .map(
                    (part) => `
                  <div class="ar-diss-part">
                    <h5>${escapeHtml(part.titre)}</h5>
                    ${(part.sousParties || [])
                      .map(
                        (sp) => `
                      <div class="ar-diss-subpart">
                        <p><strong>${escapeHtml(sp.titre)}</strong></p>
                        <p>${escapeHtml(sp.developpement)}</p>
                        ${sp.exemple ? `<p class="ar-diss-example"><em>Exemple / Référence :</em> ${escapeHtml(sp.exemple)}</p>` : ''}
                      </div>
                    `
                      )
                      .join('')}
                    ${part.transition ? `<div class="ar-diss-transition"><strong>Transition :</strong> ${escapeHtml(part.transition)}</div>` : ''}
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }
      ${
        dc.conclusion
          ? `<div class="ar-diss-block">
              <h4>5. Conclusion entièrement rédigée</h4>
              <p class="ar-diss-prose">${escapeHtml(dc.conclusion)}</p>
            </div>`
          : ''
      }
      ${
        dc.baremeCorrecteur
          ? `<div class="ar-diss-block ar-diss-block--bareme">
              <h4>6. Barème &amp; points clés attendus par le correcteur</h4>
              ${Array.isArray(dc.baremeCorrecteur) ? `<ul class="ar-diss-list">${dc.baremeCorrecteur.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : `<p>${escapeHtml(dc.baremeCorrecteur)}</p>`}
            </div>`
          : ''
      }
    </div>
  `;
}


/** Question numérotée (format officiel) : hiérarchie 3 niveaux (1. → a) → i.) et barème aligné à droite. */
function renderOfficialQuestion(q, depth = 1) {
  const level = Math.min(3, Math.max(1, depth));
  const nextLevel = Math.min(3, level + 1);
  const subs = Array.isArray(q.subs) && q.subs.length
    ? `<ul class="ar-oq-subs ar-oq-subs--lvl${nextLevel}">${q.subs.map((sq) => renderOfficialQuestion(sq, nextLevel)).join('')}</ul>`
    : '';
  return `
    <li class="ar-oq ar-oq--lvl${level}">
      <div class="ar-oq-row">
        <div class="ar-oq-main">
          ${q.num ? `<span class="ar-oq-num">${escapeHtml(q.num)}</span>` : ''}
          <span class="ar-oq-text">${formatMathInline(q.text || '')}</span>
        </div>
        ${q.bareme ? `<span class="ar-oq-pts">(${escapeHtml(q.bareme)})</span>` : ''}
      </div>
      ${q.note ? `<p class="ar-oq-note">${formatMathInline(q.note)}</p>` : ''}
      ${subs}
    </li>
  `;
}

function renderOfficialHeader(h, paper) {
  if (!h) return '';
  return `
    <header class="ar-official-header" aria-label="En-tête officiel de l’épreuve">
      <div class="ar-oh-grid">
        <div class="ar-oh-col ar-oh-col--left">
          <strong class="ar-oh-univ">${escapeHtml(h.institution)}</strong>
          <strong class="ar-oh-office">${escapeHtml(h.office)}</strong>
          <span class="ar-oh-contact">${escapeHtml(h.contact)}</span>
        </div>
        <div class="ar-oh-col ar-oh-col--center">
          <span class="ar-oh-session">${escapeHtml(h.session)}</span>
          <span class="ar-oh-group">${escapeHtml(h.groupe)}</span>
        </div>
        <div class="ar-oh-col ar-oh-col--right">
          <span class="ar-oh-code">${escapeHtml(h.code)}</span>
          <span>Durée : ${escapeHtml(h.duree)}</span>
          <span>Séries : ${escapeHtml(h.series)} – ${escapeHtml(h.coef)}</span>
        </div>
      </div>
      <h2 class="ar-oh-discipline">${escapeHtml(h.discipline)}</h2>
      ${h.notice ? `<p class="ar-oh-notice">${escapeHtml(h.notice)}</p>` : ''}
    </header>
  `;
}

function renderInkSolution(blocks) {
  if (!Array.isArray(blocks) || !blocks.length) return '';
  return `
    <div class="ar-ink">
      ${blocks
        .map(
          (blk) => `
        <section class="ar-ink-block">
          ${blk.label ? `<h4 class="ar-ink-label">${escapeHtml(blk.label)}${blk.points ? `<span class="ar-ink-label-pts">${escapeHtml(blk.points)}</span>` : ''}</h4>` : ''}
          ${(blk.items || [])
            .map(
              (it) => `
            <div class="ar-ink-item">
              <div class="ar-ink-body">
                ${it.ref ? `<span class="ar-ink-ref">${escapeHtml(it.ref)}</span>` : ''}
                <div class="ar-ink-content">${formatExerciseContent(it.body)}</div>
              </div>
              ${it.bareme ? `<span class="ar-ink-pts">${escapeHtml(it.bareme)}</span>` : ''}
            </div>
          `
            )
            .join('')}
          ${blk.table ? renderDataTableHtml(blk.table) : ''}
        </section>
      `
        )
        .join('')}
    </div>
  `;
}

function renderSubjectExerciseBlock(ex, idx) {
  return `
    <article class="ar-exercise-card" id="ar-exo-${idx + 1}">
      ${ex.partLabel ? `<span class="ar-part-tag">${escapeHtml(ex.partLabel)}</span>` : ''}
      <div class="ar-exercise-head">
        <h3>${escapeHtml(ex.title)}</h3>
        <div class="ar-exercise-badges">
          ${ex.wordCount ? `<span class="ar-meta-pill">${escapeHtml(ex.wordCount)}</span>` : ''}
          ${ex.pointsLabel ? `<span class="ar-points-badge">${escapeHtml(ex.pointsLabel)}</span>` : ex.points ? `<span class="ar-points-badge">${escapeHtml(String(ex.points))} point${Number(ex.points) > 1 ? 's' : ''}</span>` : ''}
        </div>
      </div>

      ${ex.intro ? `<p class="ar-exercise-intro">${formatMathInline(ex.intro)}</p>` : ''}
      ${ex.introBlock ? `<div class="ar-statement-body">${formatExerciseContent(ex.introBlock)}</div>` : ''}

      ${
        ex.quoteBox
          ? `<blockquote class="ar-quote-box ar-quote-box--inline">
              ${ex.quoteBox.title ? `<h4>${escapeHtml(ex.quoteBox.title)}</h4>` : ''}
              ${(ex.quoteBox.paragraphs || [ex.quoteBox.text]).filter(Boolean).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
              ${ex.quoteBox.author ? `<footer class="ar-quote-footer">— ${escapeHtml(ex.quoteBox.author)}</footer>` : ''}
            </blockquote>`
          : ''
      }

      ${renderDocumentsListHtml(ex.documents)}

      ${
        ex.figureSvg
          ? `<figure class="ar-figure">
              <div class="ar-figure-canvas">${ex.figureSvg}</div>
              ${ex.figureCaption ? `<figcaption class="ar-figure-caption">${formatMathInline(ex.figureCaption)}</figcaption>` : ''}
            </figure>`
          : ''
      }

      ${
        Array.isArray(ex.images) && ex.images.length
          ? `<div class="ar-images-grid">
              ${ex.images
                .map(
                  (img) => `<figure class="ar-figure ar-figure--img">
                    <img class="ar-figure-img" src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt || 'Schéma officiel')}" loading="lazy" />
                    ${img.alt ? `<figcaption class="ar-figure-caption">${escapeHtml(img.alt)}</figcaption>` : ''}
                  </figure>`
                )
                .join('')}
            </div>`
          : ''
      }

      ${
        Array.isArray(ex.qcmTable) && ex.qcmTable.length
          ? `<div class="ar-table-scroll">
              <table class="data-table ar-qcm-table">
                <thead>
                  <tr>
                    <th scope="col" style="width:48px;">N°</th>
                    <th scope="col">Question</th>
                    <th scope="col">Réponse A</th>
                    <th scope="col">Réponse B</th>
                    <th scope="col">Réponse C</th>
                  </tr>
                </thead>
                <tbody>
                  ${ex.qcmTable
                    .map(
                      (row) => `
                    <tr>
                      <td><strong>${escapeHtml(row.num)}</strong></td>
                      <td>${formatMathInline(row.question)}</td>
                      <td>${formatMathInline(row.a)}</td>
                      <td>${formatMathInline(row.b)}</td>
                      <td>${formatMathInline(row.c)}</td>
                    </tr>
                  `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>`
          : ''
      }

      ${renderDataTableHtml(ex.dataTable)}

      ${
        Array.isArray(ex.parts) && ex.parts.length
          ? `<div class="ar-subparts-stack">
              ${ex.parts
                .map(
                  (pt) => `
                <div class="ar-subpart-block">
                  ${pt.title ? `<h4 class="ar-subpart-title"><span>${escapeHtml(pt.title)}</span>${pt.points ? `<span class="ar-subpart-pts">${escapeHtml(pt.points)}</span>` : ''}</h4>` : ''}
                  ${pt.intro ? `<p class="ar-exercise-intro">${formatMathInline(pt.intro)}</p>` : ''}
                  ${pt.statement ? `<div class="ar-statement-body">${formatExerciseContent(pt.statement)}</div>` : ''}
                  ${renderDataTableHtml(pt.dataTable)}
                  ${
                    Array.isArray(pt.questions) && pt.questions.length && pt.questions[0] && pt.questions[0].num
                      ? `<ul class="ar-oq-list">${pt.questions.map((q) => renderOfficialQuestion(q)).join('')}</ul>`
                      : Array.isArray(pt.questions) && pt.questions.length
                      ? `<ol class="ar-question-list">
                          ${pt.questions
                            .map(
                              (q) => `
                            <li class="ar-question-item">
                              <span class="ar-question-text">${formatMathInline(q.text || q)}</span>
                              ${q.bareme ? `<span class="ar-q-bareme">(${escapeHtml(q.bareme)})</span>` : ''}
                            </li>
                          `
                            )
                            .join('')}
                        </ol>`
                      : ''
                  }
                </div>
              `
                )
                .join('')}
            </div>`
          : ''
      }

      ${
        Array.isArray(ex.questions) && ex.questions.length && ex.questions[0] && ex.questions[0].num
          ? `<ul class="ar-oq-list">${ex.questions.map((q) => renderOfficialQuestion(q)).join('')}</ul>`
          : Array.isArray(ex.questions) && ex.questions.length
          ? `<ol class="ar-question-list">
              ${ex.questions
                .map(
                  (q) => `
                <li class="ar-question-item">
                  <span class="ar-question-text">${formatMathInline(q.text || q)}</span>
                  ${q.bareme ? `<span class="ar-q-bareme">(${escapeHtml(q.bareme)})</span>` : ''}
                </li>
              `
                )
                .join('')}
            </ol>`
          : ''
      }

      ${ex.statement ? `<div class="ar-statement-body">${formatExerciseContent(ex.statement)}</div>` : ''}
    </article>
  `;
}

/** Sujet PDF officiel dont l'énoncé est transcrit : exercices lisibles sous le PDF (figures : voir le PDF). */
function renderTranscribedSubject(paper) {
  if (!paper.corrigesTranscritsPayants || !(paper.exercises || []).length) return '';
  const missing = (paper.notTranscribed || []).filter(Boolean);
  return `<div class="ar-transcribed">
    <p class="ar-transcribed-note muted">Énoncé transcrit par DaradjiSN pour une lecture facile sur téléphone. Les figures, courbes et tableaux restent dans le sujet officiel (PDF) ci-dessus, qui fait foi.</p>
    ${missing.length ? `<ul class="ar-transcribed-missing muted">${missing.map((m) => `<li>${formatMathInline(String(m))}</li>`).join('')}</ul>` : ''}
    <div class="ar-exercises-stack">
      ${paper.exercises.map((ex, idx) => renderSubjectExerciseBlock(ex, idx)).join('')}
    </div>
  </div>`;
}

/** Corrigé transcrit (Pass) sous les corrigés officiels : chargé au clic, jamais d'ouverture automatique de la modale. */
function renderTranscribedCorrection(paper) {
  if (!paper.corrigesTranscritsPayants || !(paper.exercises || []).length) return '';
  const loaded = getCachedCorrections(paper.id);
  const head = `<div class="ar-part-banner ar-part-banner--solution ar-transcribed-banner">
    <div><span class="ar-part-kicker">CORRIGÉ DÉTAILLÉ DARADJISN · PASS</span>
    <h3>Corrigé rédigé question par question</h3></div></div>`;
  if (loaded) {
    return `<div class="ar-transcribed-corr">${head}<div class="ar-solutions-stack">
      ${(withCorrections(paper).exercises || []).map((ex, idx) => renderCorrectionExerciseBlock(paper, ex, idx)).join('')}
    </div></div>`;
  }
  return `<div class="ar-transcribed-corr" id="ar-tcorr" data-ar-tcorr="${escapeHtml(paper.id)}">${head}
    <p class="muted">Le corrigé officiel est ci-dessus. Le corrigé détaillé DaradjiSN, question par question, est inclus dans le Pass.</p>
    <button type="button" class="btn btn-primary btn-sm" data-ar-tcorr-btn>Voir le corrigé détaillé</button>
    <div data-ar-tcorr-msg class="muted" role="status" aria-live="polite"></div>
  </div>`;
}

function renderCorrectionExerciseBlock(paper, ex, idx) {
  const assistantPrompt = encodeURIComponent(
    `Explique-moi étape par étape ${ex.title} du sujet ${paper.exam} ${paper.year} (${paper.subjectLabel}).`
  );
  const assistantHref = `#/assistant?classe=${encodeURIComponent(paper.classId || '3eme')}&matiere=${encodeURIComponent(normalizeSubjectKey(paper.subjectSlug || paper.subjectId))}&prompt=${assistantPrompt}`;

  return `
    <article class="ar-solution-card" id="ar-sol-${idx + 1}">
      <div class="ar-exercise-head">
        <h3>Corrigé — ${escapeHtml(ex.title)}</h3>
        ${ex.points ? `<span class="ar-points-badge ar-points-badge--sol">${escapeHtml(String(ex.points))} pts</span>` : ''}
      </div>

      ${
        Array.isArray(ex.qcmCorrection) && ex.qcmCorrection.length
          ? `<div class="ar-table-scroll">
              <table class="data-table ar-qcm-sol-table">
                <thead>
                  <tr>
                    <th scope="col" style="width:48px;">N°</th>
                    <th scope="col" style="width:150px;">Réponse</th>
                    <th scope="col">Justification détaillée</th>
                  </tr>
                </thead>
                <tbody>
                  ${ex.qcmCorrection
                    .map(
                      (row) => `
                    <tr>
                      <td><strong>${escapeHtml(row.num)}</strong></td>
                      <td><strong>${formatMathInline(row.answer)}</strong></td>
                      <td>${formatMathInline(row.justification)}</td>
                    </tr>
                  `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>`
          : ''
      }

      ${renderDataTableHtml(ex.solutionTable)}

      ${renderDissertationCorrectionHtml(ex.dissertationCorrection)}

      ${renderInkSolution(ex.inkSolution)}

      ${ex.erratum ? `<div class="ar-erratum"><strong>Vérification DaradjiSN :</strong> ${formatMathInline(ex.erratum)}</div>` : ''}

      ${
        ex.docInterpretation
          ? `<div class="ar-svt-box">
              <strong>Interprétation des documents :</strong>
              <p>${formatMathInline(ex.docInterpretation)}</p>
            </div>`
          : ''
      }

      ${
        Array.isArray(ex.solutionSteps) && ex.solutionSteps.length
          ? `<ol class="ar-solution-steps">
              ${ex.solutionSteps.map((st) => `<li>${formatMathInline(st)}</li>`).join('')}
            </ol>`
          : ''
      }

      ${
        Array.isArray(ex.grammarNotes) && ex.grammarNotes.length
          ? `<div class="ar-svt-box">
              <strong>Règles de grammaire rappelées :</strong>
              <ul class="ar-diss-list">${ex.grammarNotes.map((g) => `<li>${escapeHtml(g)}</li>`).join('')}</ul>
            </div>`
          : ''
      }

      ${
        Array.isArray(ex.modelEssays) && ex.modelEssays.length
          ? `<div class="ar-essays-stack">
              ${ex.modelEssays
                .map(
                  (me) => `
                <div class="ar-model-essay">
                  <h4>${escapeHtml(me.title)}</h4>
                  ${(me.paragraphs || [me.text]).filter(Boolean).map((p) => `<p class="ar-diss-prose">${escapeHtml(p)}</p>`).join('')}
                </div>
              `
                )
                .join('')}
            </div>`
          : ''
      }

      ${ex.solution ? `<div class="ar-statement-body">${formatExerciseContent(ex.solution)}</div>` : ''}

      ${
        ex.synthesisBox
          ? `<div class="ar-final-result-box">
              <strong>Synthèse / Schéma bilan :</strong> ${formatMathInline(ex.synthesisBox)}
            </div>`
          : ''
      }

      ${
        ex.finalResult
          ? `<div class="ar-final-result-box">
              <strong>Résultat final :</strong> ${formatMathInline(ex.finalResult)}
            </div>`
          : ''
      }

      <div class="ar-solution-footer">
        <a href="${assistantHref}" class="btn btn-outline btn-sm ar-ask-ai-btn" data-ar-ask-ai="1">
          ${renderIcon('sparkles', { size: 14 })}
          <span>Expliquer avec Assistant Daradji</span>
        </a>
      </div>
    </article>
  `;
}

export function renderAnnalesReader(rawPaperId) {
  clearAnnaleExamTimer();
  const paperId = resolveAnnaleId(rawPaperId);
  const rawPaper = ANNALES_PAPERS.find((p) => p.id === paperId);
  const paper = rawPaper ? withCorrections(rawPaper) : rawPaper;
  if (!paper) {
    return `
      <div class="container section">
        <div class="card">
          <h1>Annale introuvable</h1>
          <a href="#/annales" class="btn btn-primary" style="align-self:flex-start;">Retour au catalogue des annales</a>
        </div>
      </div>
    `;
  }

  const classId = paper.classId || (paper.exam === 'BFEM' ? '3eme' : 'terminale');
  const classLabel = classId === '3eme' ? '3ème' : 'Terminale';
  const subjectSlug = normalizeSubjectKey(paper.subjectSlug || paper.subjectId);
  const { prev, next } = getAdjacentAnnales(ANNALES_PAPERS, paper);
  const isOffline = isAnnaleOffline(paper.id);
  const adminBypass = isAdminBypassActive();
  const userHasPass = hasActivePass();
  const canUnlockFreely = adminBypass || userHasPass;
  const showCorrection = adminBypass || (canUnlockFreely && isAnnaleUnlocked(paper.id));

  const isOfficialPdf = paper.format === 'official-pdf';
  const isTraining = !isOfficialAnnale(paper);
  const typeEpreuve = detectExamType(paper);
  const sessionMeta = paper.sessionLabel || 'Session normale · 1er groupe';
  const coeffText = paper.coefficient ? `Coefficient ${paper.coefficient}` : paper.exam === 'BFEM' ? 'Coefficient 3' : 'Coefficient 5';
  const sourceText =
    paper.sourceLabel ||
    paper.sourceNotice ||
    (paper.exam === 'BFEM'
      ? 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN'
      : 'Sujet d’entraînement type BAC · Corrigé DaradjiSN');
  const annalesBackHref = `#/classe/${encodeURIComponent(classId)}/${encodeURIComponent(subjectSlug === 'histoire-geo' ? 'histoire' : subjectSlug)}/annales`;
  const durationBtnLabel = formatChrono((paper.durationMinutes || 120) * 60).slice(0, 5).replace(':', 'h');

  // Annales réservées au Pass : tant que le contenu n'est pas chargé depuis le serveur, on n'affiche que le catalogue.
  if (needsServerCorrections(rawPaper) && !getCachedCorrections(rawPaper.id)) {
    const entitled = hasActivePass();
    return `
      <div class="ar-root" id="ar-root" data-paper-id="${escapeHtml(paper.id)}">
        <div class="container">
          ${renderBreadcrumb([
            { label: 'Accueil', href: '#/' },
            { label: classLabel, href: `#/classe/${encodeURIComponent(classId)}` },
            { label: 'Annales', href: annalesBackHref },
            { label: `${paper.exam} ${paper.year}` }
          ])}
          <article class="ar-sheet" id="ar-sheet" data-ar-gate="${entitled ? 'load' : 'locked'}">
            <h1>${escapeHtml(paper.title)}</h1>
            <p class="muted">${escapeHtml(paper.exam)} ${escapeHtml(String(paper.year))} · ${escapeHtml(paper.subjectLabel)}</p>
            <div class="ar-locked-card" data-ar-gate-box role="status" aria-live="polite">
              ${
                entitled
                  ? '<p class="muted">Chargement de l’annale…</p>'
                  : `<div class="ar-locked-overlay">
                      <span class="ar-lock-icon" aria-hidden="true">${renderIcon('lock', { size: 22 })}</span>
                      <h3>Annale réservée au Pass Daradji</h3>
                      <p>Les sujets et leurs corrigés des annales BFEM et Bac sont inclus dans le Pass.</p>
                      <button type="button" class="btn btn-primary btn-sm" data-ar-gate-pass>Découvrir le Pass</button>
                    </div>`
              }
            </div>
            <a href="${annalesBackHref}" class="btn btn-outline btn-sm" style="align-self:flex-start;">Retour aux annales</a>
          </article>
        </div>
      </div>
    `;
  }

  return `
    <div class="ar-root" id="ar-root" data-paper-id="${escapeHtml(paper.id)}" data-duration-sec="${(paper.durationMinutes || 120) * 60}" data-paper-title="${escapeHtml(`${paper.exam || ''} ${paper.year || ''} · ${paper.subjectLabel || ''}`.replace(/\s+/g, ' ').trim())}">
      <div class="container">
        ${renderBreadcrumb(
          [
            { label: 'Accueil', href: '#/' },
            { label: classLabel, href: `#/classe/${encodeURIComponent(classId)}` },
            { label: paper.subjectLabel, href: `#/classe/${encodeURIComponent(classId)}/${encodeURIComponent(subjectSlug)}` },
            { label: 'Annales', href: annalesBackHref },
            { label: `${paper.exam} ${paper.year}` }
          ],
          {
            title: `DaradjiSN — ${paper.exam} ${paper.subjectLabel} ${paper.year}`,
            text: `Annales officielles ${paper.exam} ${paper.year} (${paper.subjectLabel}) sur DaradjiSN`
          }
        )}

        <!-- HUD flottant discret en haut à droite (chrono si Mode Examen actif + Quitter en Plein écran uniquement) -->
        <div class="ar-floating-hud" aria-label="Contrôles flottants discrets">
          <div class="ar-floating-chrono" id="ar-floating-chrono" hidden role="status" aria-live="off">
            <span class="ar-floating-chrono-icon">${renderIcon('clock', { size: 14 })}</span>
            <span class="ar-floating-chrono-time" id="ar-floating-chrono-time">${formatChrono((paper.durationMinutes || 120) * 60)}</span>
            <button type="button" class="ar-floating-chrono-btn" id="ar-floating-chrono-pause" aria-label="Mettre en pause ou reprendre le chrono">Pause</button>
          </div>
          <button type="button" class="ar-floating-fs-exit" id="ar-floating-fs-exit" aria-label="Quitter le mode plein écran">
            ${renderIcon('close', { size: 14 })}
            <span>Quitter</span>
          </button>
        </div>

        <!-- Zone A : Barre supérieure & outils de lecture (statique en haut du sujet) -->
        <div class="ar-sticky-bar" id="ar-sticky-bar">
          <div class="ar-session-nav">
            <a href="${annalesBackHref}" class="btn btn-outline btn-sm">
              ${renderIcon('arrowLeft', { size: 14 })}
              <span>Retour aux annales ${escapeHtml(paper.subjectLabel)}</span>
            </a>
            <div class="ar-session-arrows">
              ${
                prev
                  ? `<a href="#/annales/${encodeURIComponent(prev.id)}" class="btn btn-outline btn-sm">← ${escapeHtml(prev.exam)} ${prev.year}</a>`
                  : ''
              }
              ${
                next
                  ? `<a href="#/annales/${encodeURIComponent(next.id)}" class="btn btn-outline btn-sm">${escapeHtml(next.exam)} ${next.year} →</a>`
                  : ''
              }
            </div>
          </div>

          <div class="ar-toolbar" role="region" aria-label="Outils du lecteur d’annales">
            <div class="ar-chrono-group">
              <button type="button" class="btn btn-primary btn-sm" id="ar-chrono-toggle">
                ${renderIcon('clock', { size: 14 })}
                <span id="ar-chrono-label">Mode Examen (${durationBtnLabel})</span>
              </button>
              <button type="button" class="btn btn-outline btn-sm" id="ar-chrono-reset" hidden aria-label="Réinitialiser le chronomètre">Reset</button>
            </div>

            <div class="ar-zoom-group">
              <button type="button" class="btn btn-outline btn-sm" id="ar-zoom-out" aria-label="Réduire le texte">−</button>
              <span class="ar-zoom-val" id="ar-zoom-val">100 %</span>
              <button type="button" class="btn btn-outline btn-sm" id="ar-zoom-in" aria-label="Agrandir le texte">+</button>
            </div>

            <button type="button" class="btn btn-outline btn-sm" id="ar-fullscreen-btn" aria-pressed="false">
              ${renderIcon('maximize', { size: 14 })}
              <span>Plein écran</span>
            </button>

            <button type="button" class="btn ${isOffline ? 'btn-soft' : 'btn-outline'} btn-sm" id="ar-offline-btn" aria-pressed="${isOffline ? 'true' : 'false'}">
              ${renderIcon(isOffline ? 'check' : 'download', { size: 14 })}
              <span>${isOffline ? 'Hors ligne' : 'Hors ligne'}</span>
            </button>

            <button type="button" class="btn btn-whatsapp btn-sm" id="ar-share-wa-btn">
              ${renderIcon('share', { size: 14 })}
              <span>WhatsApp</span>
            </button>
          </div>
        </div>

        <!-- Feuille d'examen (Mode Papier permanent) -->
        <article class="ar-sheet is-paper-mode${paper.officialHeader ? ' ar-sheet--official' : ''}" id="ar-sheet">
          <!-- Zone B : Page de garde / En-tête officiel -->
          <header class="ar-cover">
            <p class="ar-overline">DaradjiSN · Annales officielles du Sénégal</p>
            <h1 class="ar-title">${escapeHtml(paper.title)}</h1>
            <div class="ar-meta-badges">
              <span class="ar-meta-pill ar-meta-pill--accent">${escapeHtml(sessionMeta)}</span>
              ${paper.series ? `<span class="ar-meta-pill">${escapeHtml(paper.series)}</span>` : ''}
              ${paper.sourceCode ? `<span class="ar-meta-pill">Code : ${escapeHtml(paper.sourceCode)}</span>` : ''}
              ${paper.durationLabel ? `<span class="ar-meta-pill">Durée : ${escapeHtml(paper.durationLabel)}</span>` : ''}
              <span class="ar-meta-pill">${escapeHtml(coeffText)}</span>
              <span class="ar-meta-pill">Noté sur ${paper.totalPoints || 20}</span>
              ${isOfficialPdf ? '<span class="ar-meta-pill">PDF officiel · Office du Bac</span>' : ''}
              ${isTraining ? '<span class="ar-meta-pill ar-meta-pill--training">Sujet d’entraînement · non officiel</span>' : ''}
              ${adminBypass ? '<span class="ar-meta-pill ar-meta-pill--admin">Mode Admin · Corrigé débloqué</span>' : ''}
            </div>

            ${
              isTraining
                ? `<div class="ar-training-notice" role="note">
                    <strong>Ce n’est pas une épreuve officielle.</strong>
                    <p>Ce sujet a été rédigé par DaradjiSN sur le modèle de l’examen, pour t’entraîner. Pour les vrais sujets, ouvre les annales officielles en PDF depuis la liste de la matière.</p>
                  </div>`
                : ''
            }
            <div class="ar-guide-box">
              <strong>Mode d’emploi · Avant de commencer</strong>
              <p>
                Installe-toi au calme avec une feuille de brouillon, active le chronomètre <em>Mode Examen</em> et traite l’ensemble du sujet dans les conditions réelles sans consulter le corrigé.
              </p>
            </div>

            <nav class="ar-mini-toc" aria-label="Accès rapide sujet et corrigé">
              <a href="#annale-sujet-complet" class="ar-mini-toc-link is-active" data-ar-scroll="annale-sujet-complet">1. Sujet complet</a>
              <a href="#annale-corrige-detaille" class="ar-mini-toc-link" data-ar-scroll="annale-corrige-detaille">2. Corrigé détaillé</a>
            </nav>
          </header>

          <!-- Zone C : Partie 1 — Sujet officiel intégral -->
          <section class="ar-section" id="annale-sujet-complet">
            <div class="ar-part-banner">
              <span class="ar-part-num">1</span>
              <div>
                <span class="ar-part-kicker">PARTIE 1 · ÉNONCÉ COMPLET</span>
                <h2>${isTraining ? 'Sujet d’entraînement' : 'Sujet officiel'} — ${escapeHtml(paper.exam)} ${paper.year} (${escapeHtml(paper.subjectLabel)})</h2>
              </div>
            </div>

            ${
              isOfficialPdf
                ? `<div class="ar-pdf-panel">
                    <div class="ar-pdf-meta-bar">
                      <span><strong>${escapeHtml(paper.series || 'Terminale')}</strong> · ${escapeHtml(paper.subjectLabel)} · Session juillet ${paper.year}${paper.sourceCode ? ` · Code ${escapeHtml(paper.sourceCode)}` : ''} · Épreuve du 1er groupe</span>
                      ${
                        paper.subjectPdfUrl
                          ? `<a href="${escapeHtml(paper.subjectPdfUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                              ${renderIcon('download', { size: 14 })}
                              <span>Ouvrir le sujet (PDF)</span>
                            </a>`
                          : ''
                      }
                    </div>
                    ${
                      paper.subjectPdfUrl
                        ? `<div class="ar-pdf-frame-wrap">
                            <iframe class="ar-pdf-iframe" src="${escapeHtml(paper.subjectPdfUrl)}#view=FitH" title="Sujet officiel PDF — ${escapeHtml(paper.title)}" loading="lazy"></iframe>
                          </div>`
                        : `<p class="muted">Lien PDF du sujet indisponible.</p>`
                    }
                  </div>
                  ${renderTranscribedSubject(paper)}`
                : `${renderOfficialPdfLinks(paper)}
                   ${renderOfficialHeader(paper.officialHeader, paper)}
                   ${renderPaperSupportText(paper, typeEpreuve)}
                   <div class="ar-exercises-stack">
                     ${(paper.exercises || []).map((ex, idx) => renderSubjectExerciseBlock(ex, idx)).join('')}
                   </div>`
            }

            <p class="ar-source-notice">${escapeHtml(sourceText)}</p>
          </section>

          <hr class="ar-divider" />

          <!-- Zone D : Partie 2 — Corrigé détaillé (Verrouillage pédagogique + Pass Daradji) -->
          <section class="ar-section" id="annale-corrige-detaille">
            <div class="ar-part-banner ar-part-banner--solution">
              <span class="ar-part-num">2</span>
              <div>
                <span class="ar-part-kicker">PARTIE 2 · ${isOfficialPdf ? (paper.correctionKind === 'grille' ? 'GRILLE DE CORRECTION (PDF)' : 'CORRIGÉ OFFICIEL (PDF)') : 'CORRECTION DÉTAILLÉE'}</span>
                <h2>${isOfficialPdf ? `${correctionNoun(paper)} (PDF)` : 'Corrigé détaillé'} — ${escapeHtml(paper.exam)} ${paper.year}</h2>
              </div>
            </div>

            ${
              isOfficialPdf && !paper.correctionPdfUrl
                ? `<div class="ar-pdf-unpublished">
                    <strong>Corrigé officiel non publié</strong>
                    <p class="muted">L’Office du Baccalauréat (UCAD) n’a pas publié de corrigé officiel PDF pour cette épreuve. DaradjiSN n’ajoute aucun corrigé reconstruit sur les annales officielles.</p>
                  </div>`
                : showCorrection
                  ? isOfficialPdf
                    ? correctionPdfList(paper)
                        .map(
                          (pdf) => `<div class="ar-pdf-panel ar-pdf-panel--correction">
                        <div class="ar-pdf-meta-bar">
                          <span>${correctionNoun(paper)}${pdf.label ? ` : ${escapeHtml(pdf.label)}` : ''} — ${escapeHtml(paper.sourceLabel || 'Source officielle : Office du Bac (UCAD)')}</span>
                          <a href="${escapeHtml(pdf.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                            ${renderIcon('download', { size: 14 })}
                            <span>Ouvrir le corrigé (PDF)</span>
                          </a>
                        </div>
                        <div class="ar-pdf-frame-wrap">
                          <iframe class="ar-pdf-iframe" src="${escapeHtml(pdf.url)}#view=FitH" title="${correctionNoun(paper)} PDF${pdf.label ? ` (${escapeHtml(pdf.label)})` : ''} — ${escapeHtml(paper.title)}" loading="lazy"></iframe>
                        </div>
                      </div>`
                        )
                        .join('') + renderTranscribedCorrection(paper)
                    : needsServerCorrections(paper) && !getCachedCorrections(paper.id)
                      ? `<div class="ar-corr-loading" id="ar-corr-loading" data-ar-corr-load="${escapeHtml(paper.id)}" role="status" aria-live="polite">
                          <p class="muted">Chargement du corrigé…</p>
                        </div>`
                      : `<div class="ar-solutions-stack">
                        ${(withCorrections(paper).exercises || []).map((ex, idx) => renderCorrectionExerciseBlock(paper, ex, idx)).join('')}
                      </div>`
                  : `<div class="ar-locked-card" id="ar-locked-card">
                    <div class="ar-locked-blur" aria-hidden="true">
                      Exercice 1 : QCM corrigé point par point avec justifications complètes et propriétés utilisées.
                      Exercice 2 : Tableau statistique complété, calcul de la moyenne et interpolation linéaire de la médiane.
                      Problème : Démonstrations géométriques, volume du cône et du tronc de cône encadrés.
                    </div>
                    <div class="ar-locked-overlay">
                      <span class="ar-lock-icon" aria-hidden="true">${renderIcon('lock', { size: 22 })}</span>
                      <h3>${isOfficialPdf ? 'Chercher d’abord' : 'Tu as fini ton brouillon ?'}</h3>
                      <p>
                        ${
                          canUnlockFreely
                            ? isOfficialPdf
                              ? 'Traite d’abord le sujet sur feuille, puis révèle le corrigé officiel PDF de l’Office du Bac.'
                              : 'Valide ton essai sur papier pour révéler le corrigé détaillé complet de cette épreuve.'
                            : 'Les corrigés détaillés des annales qui en ont un sont inclus dans le Pass Daradji (dès 2 000 FCFA/mois via Wave ou Orange Money).'
                        }
                      </p>
                      <button
                        type="button"
                        class="btn btn-primary"
                        id="ar-unlock-btn"
                        data-can-unlock="${canUnlockFreely ? '1' : '0'}"
                      >
                        ${
                          canUnlockFreely
                            ? isOfficialPdf
                              ? 'J’ai cherché — Afficher le corrigé officiel (PDF)'
                              : 'J’ai terminé mon brouillon — Débloquer le corrigé'
                            : 'Débloquer avec le Pass Daradji'
                        }
                      </button>
                    </div>
                  </div>`
            }
          </section>
          ${renderReportButton({ kind: 'annale', targetId: paper.id, targetLabel: paper.title })}
        </article>
      </div>
    </div>
  `;
}

export function bindAnnalesReader(container, renderApp, paperId) {
  const root = container.querySelector('#ar-root');
  const sheet = container.querySelector('#ar-sheet');
  if (!root || !sheet) return;
  bindReportButtons(container);

  // Annale pas encore chargée : porte d'accès (Pass) ou chargement depuis le serveur.
  if (sheet.dataset.arGate) {
    const box = sheet.querySelector('[data-ar-gate-box]');
    const askPass = () => openPassPaywallModal({ feature: 'les annales BFEM et Bac' });
    if (sheet.dataset.arGate === 'locked') {
      box?.querySelector('[data-ar-gate-pass]')?.addEventListener('click', askPass);
      return;
    }
    const run = () => {
      if (box) box.innerHTML = '<p class="muted">Chargement de l’annale…</p>';
      loadAnnaleCorrections(paperId).then((outcome) => {
        if (!sheet.isConnected) return;
        if (outcome === 'ok') return renderApp();
        const retry = '<button type="button" class="btn btn-outline btn-sm" data-ar-gate-retry>Réessayer</button>';
        if (outcome === 'login') {
          box.innerHTML = '<p><strong>Connecte-toi pour lire cette annale.</strong></p><button type="button" class="btn btn-primary btn-sm" data-ar-gate-login>Se connecter</button>';
          box.querySelector('[data-ar-gate-login]')?.addEventListener('click', () => openAuthModal());
        } else if (outcome === 'pass') {
          box.innerHTML = '<p><strong>Cette annale est réservée au Pass Daradji.</strong></p><button type="button" class="btn btn-primary btn-sm" data-ar-gate-pass>Découvrir le Pass</button>';
          box.querySelector('[data-ar-gate-pass]')?.addEventListener('click', askPass);
        } else if (outcome === 'missing') {
          box.innerHTML = '<p class="muted">Cette annale n’est pas disponible.</p>';
        } else {
          box.innerHTML = `<p class="muted">Impossible de charger l’annale (connexion requise).</p>${retry}`;
          box.querySelector('[data-ar-gate-retry]')?.addEventListener('click', run);
        }
      });
    };
    run();
    return;
  }

  const paper = ANNALES_PAPERS.find((p) => p.id === paperId);
  if (paper) {
    bindBreadcrumbShare(container, {
      title: `DaradjiSN — ${paper.exam} ${paper.subjectLabel} ${paper.year}`,
      text: `Annales officielles ${paper.exam} ${paper.year} sur DaradjiSN`
    });
  }

  // Mini-sommaire scroll fluide
  root.querySelectorAll('[data-ar-scroll]').forEach((lnk) => {
    lnk.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(lnk.dataset.arScroll);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      root.querySelectorAll('[data-ar-scroll]').forEach((a) => a.classList.toggle('is-active', a === lnk));
    });
  });

  // Zoom (- / 100 % / +)
  let scale = 1;
  const zoomVal = root.querySelector('#ar-zoom-val');
  const applyZoom = () => {
    sheet.style.setProperty('--ar-scale', String(scale));
    if (zoomVal) zoomVal.textContent = `${Math.round(scale * 100)} %`;
  };
  root.querySelector('#ar-zoom-in')?.addEventListener('click', () => {
    scale = Math.min(1.3, +(scale + 0.1).toFixed(1));
    applyZoom();
  });
  root.querySelector('#ar-zoom-out')?.addEventListener('click', () => {
    scale = Math.max(0.85, +(scale - 0.1).toFixed(1));
    applyZoom();
  });

  // Plein écran (barre d'outils toujours statique + bouton flottant discret "Quitter" en haut à droite)
  const fsBtn = root.querySelector('#ar-fullscreen-btn');
  const floatingFsExit = root.querySelector('#ar-floating-fs-exit');
  const setFullscreenState = (active) => {
    root.classList.toggle('is-fullscreen', active);
    if (fsBtn) {
      fsBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
      fsBtn.innerHTML = active
        ? `${renderIcon('minimize', { size: 14 })} <span>Quitter</span>`
        : `${renderIcon('maximize', { size: 14 })} <span>Plein écran</span>`;
    }
  };
  fsBtn?.addEventListener('click', () => {
    setFullscreenState(!root.classList.contains('is-fullscreen'));
  });
  floatingFsExit?.addEventListener('click', () => {
    setFullscreenState(false);
  });

  // Hors ligne
  const offlineBtn = root.querySelector('#ar-offline-btn');
  offlineBtn?.addEventListener('click', () => {
    const saved = toggleAnnaleOffline(paperId);
    offlineBtn.className = `btn ${saved ? 'btn-soft' : 'btn-outline'} btn-sm`;
    offlineBtn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    offlineBtn.innerHTML = `${renderIcon(saved ? 'check' : 'download', { size: 14 })} <span>Hors ligne</span>`;
    showToast(saved ? 'Annale enregistrée pour lecture hors ligne.' : 'Annale retirée du cache hors ligne.');
  });

  // Partage WhatsApp
  root.querySelector('#ar-share-wa-btn')?.addEventListener('click', () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const msg = `Annales officielles ${paper?.exam || ''} ${paper?.year || ''} (${paper?.subjectLabel || ''}) sur DaradjiSN : ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });

  // Chrono Mode Examen (compte à rebours pause / reset + pastille flottante discrète)
  const totalSec = Number(root.dataset.durationSec) || 7200;
  let remainingSec = totalSec;
  let running = false;
  // Vue fraîche : le chrono n'est pas lancé, donc aucun verrou de cette épreuve ne doit subsister.
  if (getExamFocusLock().type === 'annale') clearExamFocusLock();
  const lockTitle = root.dataset.paperTitle || 'Épreuve';
  const chronoBtn = root.querySelector('#ar-chrono-toggle');
  const chronoLabel = root.querySelector('#ar-chrono-label');
  const chronoReset = root.querySelector('#ar-chrono-reset');
  const floatingChrono = root.querySelector('#ar-floating-chrono');
  const floatingTime = root.querySelector('#ar-floating-chrono-time');
  const floatingPause = root.querySelector('#ar-floating-chrono-pause');

  const syncChronoLabel = () => {
    const formatted = formatChrono(remainingSec);
    if (chronoLabel) {
      chronoLabel.textContent = running ? `Pause · ${formatted}` : `Reprendre · ${formatted}`;
    }
    if (floatingTime) {
      floatingTime.textContent = formatted;
    }
    if (floatingPause) {
      floatingPause.textContent = running ? 'Pause' : 'Reprendre';
    }
    if (floatingChrono) {
      floatingChrono.classList.toggle('is-warning', remainingSec > 0 && remainingSec <= 300);
    }
  };

  const toggleChrono = () => {
    if (running) {
      clearAnnaleExamTimer();
      running = false;
      syncChronoLabel();
      return;
    }
    running = true;
    // Mode Examen lancé : Assistant Daradji en pause (le lecteur du corrigé seul ne bloque jamais).
    setExamFocusLock(true, { type: 'annale', title: lockTitle, id: paperId || root.dataset.paperId || '' });
    if (chronoReset) chronoReset.hidden = false;
    if (floatingChrono) floatingChrono.hidden = false;
    syncChronoLabel();
    activeAnnaleTimerId = window.setInterval(() => {
      if (!document.body.contains(root)) {
        clearAnnaleExamTimer();
        return;
      }
      remainingSec = Math.max(0, remainingSec - 1);
      syncChronoLabel();
      if (remainingSec === 300) {
        showToast('Il reste 5 minutes sur ton épreuve !');
      }
      if (remainingSec <= 0) {
        clearAnnaleExamTimer();
        running = false;
        syncChronoLabel();
        clearExamFocusLock({ finished: true });
        showToast('Temps écoulé ! Tu peux maintenant débloquer le corrigé.');
      }
    }, 1000);
  };

  chronoBtn?.addEventListener('click', toggleChrono);
  floatingPause?.addEventListener('click', toggleChrono);

  chronoReset?.addEventListener('click', () => {
    clearAnnaleExamTimer();
    running = false;
    remainingSec = totalSec;
    clearExamFocusLock();
    chronoReset.hidden = true;
    if (floatingChrono) floatingChrono.hidden = true;
    const durShort = formatChrono(totalSec).slice(0, 5).replace(':', 'h');
    if (chronoLabel) chronoLabel.textContent = `Mode Examen (${durShort})`;
  });

  // Corrigé d'une épreuve payante : lu sur le serveur, qui vérifie le Pass.
  const corrLoading = root.querySelector('[data-ar-corr-load]');
  if (corrLoading) {
    const id = corrLoading.dataset.arCorrLoad;
    const showMessage = (html) => {
      corrLoading.innerHTML = html;
    };
    const run = () => {
      showMessage('<p class="muted">Chargement du corrigé…</p>');
      loadAnnaleCorrections(id).then((outcome) => {
        if (!corrLoading.isConnected) return;
        if (outcome === 'ok') {
          renderApp();
        } else if (outcome === 'login') {
          showMessage(
            '<p><strong>Connecte-toi pour voir le corrigé.</strong></p><button type="button" class="btn btn-primary btn-sm" data-ar-corr-login>Se connecter</button>'
          );
          corrLoading.querySelector('[data-ar-corr-login]')?.addEventListener('click', () => openAuthModal());
        } else if (outcome === 'pass') {
          showMessage(
            '<p><strong>Ce corrigé est réservé au Pass Daradji.</strong></p><button type="button" class="btn btn-primary btn-sm" data-ar-corr-pass>Découvrir le Pass</button>'
          );
          corrLoading.querySelector('[data-ar-corr-pass]')?.addEventListener('click', () =>
            openPassPaywallModal({ feature: 'les corrigés détaillés des annales qui en ont un' })
          );
          openPassPaywallModal({ feature: 'les corrigés détaillés des annales qui en ont un' });
        } else if (outcome === 'missing') {
          showMessage('<p class="muted">Le corrigé de cette épreuve n’est pas disponible.</p>');
        } else {
          showMessage(
            '<p class="muted">Impossible de charger le corrigé (connexion requise).</p><button type="button" class="btn btn-outline btn-sm" data-ar-corr-retry>Réessayer</button>'
          );
          corrLoading.querySelector('[data-ar-corr-retry]')?.addEventListener('click', run);
        }
      });
    };
    run();
  }

  // Corrigé transcrit d'un sujet PDF : au clic seulement (Pass vérifié côté client puis côté serveur).
  const tcorr = root.querySelector('[data-ar-tcorr]');
  if (tcorr) {
    const id = tcorr.dataset.arTcorr;
    const btn = tcorr.querySelector('[data-ar-tcorr-btn]');
    const msg = tcorr.querySelector('[data-ar-tcorr-msg]');
    btn?.addEventListener('click', () => {
      if (!isAdminBypassActive() && !hasActivePass()) {
        openPassPaywallModal({ feature: 'les corrigés détaillés des annales qui en ont un' });
        return;
      }
      btn.disabled = true;
      msg.textContent = 'Chargement du corrigé…';
      loadAnnaleCorrections(id).then((outcome) => {
        if (!tcorr.isConnected) return;
        btn.disabled = false;
        if (outcome === 'ok') renderApp();
        else if (outcome === 'login') { msg.textContent = 'Connecte-toi pour voir le corrigé.'; openAuthModal(); }
        else if (outcome === 'pass') { msg.textContent = 'Ce corrigé est réservé au Pass Daradji.'; openPassPaywallModal({ feature: 'les corrigés détaillés des annales qui en ont un' }); }
        else if (outcome === 'missing') msg.textContent = 'Le corrigé de cette épreuve n’est pas disponible.';
        else msg.textContent = 'Impossible de charger le corrigé (connexion requise).';
      });
    });
  }

  // Déblocage du corrigé (gratuit/Pass Daradji)
  const unlockBtn = root.querySelector('#ar-unlock-btn');
  unlockBtn?.addEventListener('click', () => {
    if (unlockBtn.dataset.canUnlock === '1') {
      setAnnaleUnlocked(paperId);
      showToast('Corrigé détaillé débloqué !');
      renderApp();
    } else {
      openPassPaywallModal({ feature: 'les corrigés détaillés des annales qui en ont un' });
    }
  });

  // Assistant Daradji sur un exercice corrigé (soumis au Pass Daradji / Mode Admin)
  root.querySelectorAll('[data-ar-ask-ai]').forEach((lnk) => {
    lnk.addEventListener('click', (e) => {
      if (!hasActivePass()) {
        e.preventDefault();
        openPassPaywallModal({ feature: 'l’Assistant Daradji' });
      }
    });
  });
}
