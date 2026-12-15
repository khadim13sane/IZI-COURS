/**
 * Template éditorial Manuel SVT (6ème -> Terminale) — Mode Papier permanent
 * Inspiré d'une maquette de manuel scientifique :
 *  - En-tête Présentation + Sur-titre ocre + Accroche + Encadré « Ce que vous allez apprendre » + Sommaire
 *  - Grands blocs numérotés : 1 Introduction (+ Problématique), 2 Développement (I./II./III. & A./B./C.), 3 Conclusion
 *  - 3 encadrés SVT distincts : Définition (Bleu), Synthèse (Or/Beige), Attention / Santé (Rouge brique)
 *  - Schémas légendés interactifs (SvtDiagram : SVG/image + Mode Schéma muet + Zoom plein écran)
 *  - Tableau Vocabulaire (Mot | Sens)
 */

import { escapeHtml } from '../utils/dom.js';
import { formatMathInline } from '../utils/mathFormat.js';
import { renderSvtDiagram } from './svtDiagram.js';

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

function formatSvtRichText(text) {
  const safeMath = formatMathInline(String(text || ''));
  return safeMath.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function renderSvtCallout(box) {
  if (!box || (!box.contenu && !box.content && !box.texte)) return '';
  const rawType = String(box.type || 'definition').toLowerCase();
  const variant =
    rawType === 'synthese' || rawType === 'retenir' || rawType === 'or'
      ? 'synthese'
      : rawType === 'attention' || rawType === 'piege' || rawType === 'sante' || rawType === 'rouge'
        ? 'attention'
        : 'definition';

  const title = String(
    box.titre ||
      box.title ||
      (variant === 'synthese' ? 'À RETENIR' : variant === 'attention' ? 'ATTENTION' : 'NOTION CLÉ')
  ).trim();

  const rawBody = box.contenu ?? box.content ?? box.texte ?? '';
  const paragraphs = Array.isArray(rawBody) ? rawBody.filter(Boolean) : [rawBody].filter(Boolean);

  return `
    <div class="svt-box svt-box--${variant}" role="note">
      <div class="svt-box-header">
        <span class="svt-box-badge">${escapeHtml(title)}</span>
      </div>
      <div class="svt-box-body">
        ${paragraphs.map((p) => `<p>${formatSvtRichText(p)}</p>`).join('')}
      </div>
    </div>
  `;
}

function renderInlineTable(table) {
  if (!table) return '';
  const headers = Array.isArray(table.headers) ? table.headers : Array.isArray(table.colonnes) ? table.colonnes : [];
  const rows = Array.isArray(table.rows) ? table.rows : Array.isArray(table.lignes) ? table.lignes : [];
  if (!headers.length && !rows.length) return '';

  return `
    <div class="svt-table-wrap">
      ${table.titre ? `<p class="svt-table-caption">${escapeHtml(table.titre)}</p>` : ''}
      <table class="svt-data-table">
        ${
          headers.length
            ? `<thead><tr>${headers.map((h) => `<th scope="col">${formatSvtRichText(h)}</th>`).join('')}</tr></thead>`
            : ''
        }
        <tbody>
          ${rows
            .map((r) => `<tr>${(Array.isArray(r) ? r : [r]).map((c) => `<td>${formatSvtRichText(c)}</td>`).join('')}</tr>`)
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function stripLeadingIndex(title) {
  return String(title || '')
    .replace(/^(?:[IVX]+|[A-Z]|\d+(?:\.\d+)?)\s*[\.\)\-–:]\s*/i, '')
    .trim();
}

export function isSvtManualLesson(lesson) {
  if (!lesson || lesson.subjectId !== 'svt') return false;
  return Boolean(
    lesson.template === 'svt_manuel' ||
      (Array.isArray(lesson.schemas) && lesson.schemas.length > 0) ||
      (lesson.introduction && lesson.problematique)
  );
}

export function renderSvtManualBody(lesson, { cls, chapterNum, nextLesson } = {}) {
  const classLabel = String(cls?.name || lesson.classId || 'Terminale').toUpperCase();
  const partLabel = String(lesson.part || 'Programme officiel du Sénégal').toUpperCase();
  const lessonNumLabel = `LEÇON ${lesson.chapterNumber || chapterNum || 1}`;
  const headerSurtitle = `CLASSE DE ${classLabel} · ${partLabel}`;
  const blockSurtitle = `${lessonNumLabel} · ${partLabel}`;

  const schemaMap = new Map();
  (Array.isArray(lesson.schemas) ? lesson.schemas : []).forEach((s) => {
    if (s && s.id) schemaMap.set(s.id, s);
  });

  const usedSchemaIds = new Set();
  const resolveSchemas = (list, idList) => {
    const out = [];
    if (Array.isArray(list)) {
      list.forEach((s) => {
        if (s && typeof s === 'object') {
          if (s.id) usedSchemaIds.add(s.id);
          out.push(s);
        }
      });
    }
    if (Array.isArray(idList)) {
      idList.forEach((sid) => {
        const found = schemaMap.get(sid);
        if (found && !usedSchemaIds.has(sid)) {
          usedSchemaIds.add(sid);
          out.push(found);
        }
      });
    }
    return out;
  };

  const sections = Array.isArray(lesson.sections) ? lesson.sections : [];
  const introParagraphs = Array.isArray(lesson.introduction)
    ? lesson.introduction.filter(Boolean)
    : lesson.introduction
      ? [lesson.introduction]
      : [];
  const conclusionParagraphs = Array.isArray(lesson.conclusion)
    ? lesson.conclusion.filter(Boolean)
    : lesson.conclusion
      ? [lesson.conclusion]
      : [];
  const vocabRows = Array.isArray(lesson.vocabulaire) && lesson.vocabulaire.length
    ? lesson.vocabulaire
    : Array.isArray(lesson.lexicon)
      ? lesson.lexicon.map((l) => ({ mot: l.term, sens: l.def }))
      : [];

  const summaryItems = [
    ...(introParagraphs.length ? [{ id: 'bloc-introduction', label: 'Introduction', isMajor: true, tag: '1' }] : []),
    ...sections.map((sec, idx) => ({
      id: sec.id || `sec-${idx + 1}`,
      label: `${ROMAN_NUMERALS[idx] || idx + 1}. ${stripLeadingIndex(sec.title)}`,
      isMajor: false,
      tag: ROMAN_NUMERALS[idx] || String(idx + 1)
    })),
    ...(conclusionParagraphs.length ? [{ id: 'bloc-conclusion', label: 'Conclusion', isMajor: true, tag: '3' }] : []),
    ...(vocabRows.length ? [{ id: 'bloc-vocabulaire', label: 'Vocabulaire', isMajor: true, tag: 'Lexique' }] : []),
    ...(lesson.exercises?.length || lesson.quiz?.length
      ? [{ id: lesson.quiz?.length ? 'bloc-quiz' : 'bloc-exercices', label: 'Exercices & Quiz', isMajor: true, tag: 'Bilan' }]
      : [])
  ];

  const presentationHtml = `
    <section class="svt-presentation" id="bloc-objectifs">
      <div class="svt-running-head">
        <span class="svt-running-left">PRÉSENTATION</span>
        <span class="svt-running-right"><strong>${escapeHtml(classLabel)}</strong> · SVT</span>
      </div>

      <div class="svt-hero-band">
        <span class="svt-hero-dot" aria-hidden="true"></span>
        <div class="svt-hero-titles">
          <p class="svt-surtitle">${escapeHtml(headerSurtitle)}</p>
          <h1 class="svt-main-title">Présentation de la leçon</h1>
          <p class="svt-lesson-subtitle">${escapeHtml(lesson.title)}</p>
        </div>
      </div>

      <hr class="svt-rule-dark" />

      <p class="svt-accroche">${formatSvtRichText(lesson.accroche || lesson.description || '')}</p>

      <div class="svt-box svt-box--definition svt-objectives-box">
        <div class="svt-box-header">
          <span class="svt-box-badge">CE QUE VOUS ALLEZ APPRENDRE</span>
        </div>
        <div class="svt-box-body">
          <ul class="svt-objectives-list">
            ${(lesson.objectives || ['Comprendre les notions clés de la leçon.'])
              .map((obj) => `<li>${formatSvtRichText(obj)}</li>`)
              .join('')}
          </ul>
        </div>
      </div>

      <nav class="svt-sommaire" aria-label="Sommaire de la leçon SVT">
        <h2 class="svt-sommaire-title">Sommaire</h2>
        <ul class="svt-sommaire-list">
          ${summaryItems
            .map(
              (item) => `
            <li class="svt-sommaire-item ${item.isMajor ? 'is-major' : 'is-sub'}">
              <a href="#${escapeHtml(item.id)}" class="svt-sommaire-link" data-toc-target="${escapeHtml(item.id)}">
                <span class="svt-sommaire-text">${escapeHtml(item.label)}</span>
                <span class="svt-sommaire-dots" aria-hidden="true"></span>
                <span class="svt-sommaire-num">${escapeHtml(item.tag)}</span>
              </a>
            </li>
          `
            )
            .join('')}
        </ul>
      </nav>
    </section>
  `;

  const introHtml = introParagraphs.length
    ? `
    <section class="svt-major-block" id="bloc-introduction">
      <div class="svt-block-header">
        <span class="svt-block-num" aria-hidden="true">1</span>
        <div class="svt-block-headings">
          <p class="svt-surtitle">${escapeHtml(blockSurtitle)}</p>
          <h2 class="svt-block-title">Introduction</h2>
        </div>
      </div>
      <hr class="svt-rule-dark" />
      <div class="svt-prose">
        ${introParagraphs.map((p) => `<p>${formatSvtRichText(p)}</p>`).join('')}
      </div>
      ${
        lesson.problematique
          ? `
        <div class="svt-box svt-box--synthese svt-problematique-box" id="bloc-problematique">
          <div class="svt-box-header">
            <span class="svt-box-badge">PROBLÉMATIQUE</span>
          </div>
          <div class="svt-box-body">
            <p>${formatSvtRichText(lesson.problematique)}</p>
          </div>
        </div>
      `
          : ''
      }
    </section>
  `
    : '';

  const devSectionsHtml = sections
    .map((sec, secIdx) => {
      const roman = ROMAN_NUMERALS[secIdx] || String(secIdx + 1);
      const secId = sec.id || `sec-${secIdx + 1}`;
      const secTitle = stripLeadingIndex(sec.title);
      const secIntro = Array.isArray(sec.paragraphs) ? sec.paragraphs.filter(Boolean) : [];
      const secSchemas = resolveSchemas(sec.schemas, sec.schemaIds);
      const secBoxes = Array.isArray(sec.svtBoxes) ? sec.svtBoxes : [];
      const subs = Array.isArray(sec.subsections) ? sec.subsections : [];

      const subsHtml = subs
        .map((sub, subIdx) => {
          const letter = LETTERS[subIdx] || String(subIdx + 1);
          const subId = sub.id || `${secId}-sub-${subIdx + 1}`;
          const subTitle = stripLeadingIndex(sub.titre || sub.title || `Partie ${letter}`);
          const rawContent = sub.contenu ?? sub.paragraphs ?? [];
          const paras = Array.isArray(rawContent) ? rawContent.filter(Boolean) : rawContent ? [rawContent] : [];
          const subSchemas = resolveSchemas(sub.schemas, sub.schemaIds);
          const subBoxes = Array.isArray(sub.svtBoxes) ? [...sub.svtBoxes] : [];

          if (sub.definition) {
            subBoxes.push({ type: 'definition', titre: 'DÉFINITION', contenu: sub.definition });
          }
          if (sub.regle) {
            subBoxes.push({ type: 'synthese', titre: 'À RETENIR', contenu: sub.regle });
          }
          if (sub.remarque || sub.attention) {
            const att = sub.attention || sub.remarque;
            subBoxes.push(
              typeof att === 'object'
                ? { type: 'attention', titre: att.titre || 'ATTENTION', contenu: att.contenu || '' }
                : { type: 'attention', titre: 'ATTENTION', contenu: att }
            );
          }

          return `
            <div class="svt-subsection" id="${escapeHtml(subId)}">
              <h4 class="svt-sub-heading">
                <span class="svt-sub-letter">${escapeHtml(letter)}.</span>
                <span class="svt-sub-title">${formatSvtRichText(subTitle)}</span>
              </h4>
              <div class="svt-prose">
                ${paras.map((p) => `<p>${formatSvtRichText(p)}</p>`).join('')}
              </div>
              ${subSchemas.map((s, idx) => renderSvtDiagram(s, idx)).join('')}
              ${renderInlineTable(sub.tableau ?? sub.table)}
              ${subBoxes.map((b) => renderSvtCallout(b)).join('')}
            </div>
          `;
        })
        .join('');

      return `
        <section class="svt-dev-part" id="${escapeHtml(secId)}">
          <h3 class="svt-part-heading">
            <span class="svt-part-roman">${escapeHtml(roman)}.</span>
            <span class="svt-part-title">${formatSvtRichText(secTitle)}</span>
          </h3>
          ${
            secIntro.length
              ? `<div class="svt-prose">${secIntro.map((p) => `<p>${formatSvtRichText(p)}</p>`).join('')}</div>`
              : ''
          }
          ${secSchemas.map((s, idx) => renderSvtDiagram(s, idx)).join('')}
          ${subsHtml}
          ${secBoxes.map((b) => renderSvtCallout(b)).join('')}
        </section>
      `;
    })
    .join('');

  const remainingSchemas = (Array.isArray(lesson.schemas) ? lesson.schemas : []).filter(
    (s) => s && (!s.id || !usedSchemaIds.has(s.id))
  );

  const developmentHtml = `
    <section class="svt-major-block" id="bloc-developpement">
      <div class="svt-block-header">
        <span class="svt-block-num" aria-hidden="true">2</span>
        <div class="svt-block-headings">
          <p class="svt-surtitle">${escapeHtml(blockSurtitle)}</p>
          <h2 class="svt-block-title">Développement</h2>
        </div>
      </div>
      <hr class="svt-rule-dark" />
      ${devSectionsHtml}
      ${remainingSchemas.length ? remainingSchemas.map((s, idx) => renderSvtDiagram(s, idx)).join('') : ''}
    </section>
  `;

  const conclusionHtml = conclusionParagraphs.length
    ? `
    <section class="svt-major-block" id="bloc-conclusion">
      <div class="svt-block-header">
        <span class="svt-block-num" aria-hidden="true">3</span>
        <div class="svt-block-headings">
          <p class="svt-surtitle">${escapeHtml(blockSurtitle)}</p>
          <h2 class="svt-block-title">Conclusion</h2>
        </div>
      </div>
      <hr class="svt-rule-dark" />
      <div class="svt-prose">
        ${conclusionParagraphs.map((p) => `<p>${formatSvtRichText(p)}</p>`).join('')}
      </div>
      ${
        nextLesson
          ? `<p class="svt-transition-link">Poursuivre avec : <a href="#/lecon/${encodeURIComponent(nextLesson.id)}">${escapeHtml(nextLesson.title)} →</a></p>`
          : ''
      }
    </section>
  `
    : '';

  const vocabHtml = vocabRows.length
    ? `
    <section class="svt-vocab-section" id="bloc-vocabulaire">
      <h2 class="svt-vocab-title">Vocabulaire</h2>
      <div class="svt-table-wrap">
        <table class="svt-vocab-table">
          <thead>
            <tr>
              <th scope="col" class="svt-vocab-col-mot">Mot</th>
              <th scope="col">Sens</th>
            </tr>
          </thead>
          <tbody>
            ${vocabRows
              .map(
                (r) => `
              <tr>
                <td class="svt-vocab-mot">${escapeHtml(r.mot || r.term || '')}</td>
                <td>${formatSvtRichText(r.sens || r.def || r.definition || '')}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>
  `
    : '';

  return `
    <div class="svt-manual-doc">
      ${presentationHtml}
      ${introHtml}
      ${developmentHtml}
      ${conclusionHtml}
      ${vocabHtml}
    </div>
  `;
}
