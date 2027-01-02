import {
  METHODO_CLASSES,
  METHODO_GUIDES,
  CORRECTED_DISSERTATIONS,
  QUOTES_BANK
} from '../data/methodoData.js';
import { getLockedClassId, canAccessClass } from '../lib/classAccess.js';
import { ANNALES_DISSERTATIONS } from '../data/annalesDissertations.js';
import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { escapeHtml } from '../utils/dom.js';
import { isAdminBypassActive } from './adminView.js';
import { scheduleCloudSync } from '../lib/cloud.js';

const ANNALES_DISS_STORAGE_KEY = 'daraji_annales_diss_v1';
let memoryAnnalesDissState = {};

export function loadAnnalesDissState() {
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(ANNALES_DISS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return memoryAnnalesDissState;
}

export function saveAnnaleDissState(annaleId, entry) {
  const all = { ...loadAnnalesDissState(), [annaleId]: entry };
  memoryAnnalesDissState = all;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(ANNALES_DISS_STORAGE_KEY, JSON.stringify(all));
    }
  } catch {
    // ignore
  }
  return all;
}

export function resetAnnalesDissState() {
  memoryAnnalesDissState = {};
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(ANNALES_DISS_STORAGE_KEY);
    }
  } catch {
    // ignore
  }
}

let activeClassId = '';
let activeTab = 'guides'; // 'guides' | 'dissertations' | 'quotes' | 'annales'
let activeAnnaleId = '';
let annaleYearFilter = '';
let annaleSubjectFilter = '';
let dissSubjectFilter = '';
let dissThemeFilter = '';
let quoteMovementFilter = '';
let quoteThemeFilter = '';

export function normalizeMethodoClass(raw) {
  const val = String(raw || '').trim().toLowerCase();
  if (val === '3eme' || val === '3e') return '3eme';
  if (val === 'seconde' || val === '2nde' || val === '2de') return 'seconde';
  if (val === 'premiere' || val === '1ere' || val === '1re') return 'premiere';
  if (val === 'terminale' || val === 'tle') return 'terminale';
  return '';
}

function getClassMeta(classId) {
  return METHODO_CLASSES.find((c) => c.id === classId) || METHODO_CLASSES[0];
}

function buildAssistantPlanPrompt(diss, classMeta) {
  return `Sujet (${classMeta.label} · ${diss.subject}) : "${diss.title}". Peux-tu m'aider étape par étape à évaluer ma problématique et mon plan détaillé pour ce sujet ?`;
}

function renderGuidesTab(guides) {
  return `
    <div class="grid grid-2" id="methodo-guides-grid">
      ${guides
        .map(
          (g) => `
        <article class="card stack-sm" data-guide-id="${escapeHtml(g.id)}">
          <div class="cluster" style="justify-content:space-between;">
            <div class="cluster">
              <span class="badge badge-violet">${escapeHtml(g.subject)}</span>
              <span class="badge badge-indigo">${escapeHtml(g.level)}</span>
            </div>
            <span class="badge badge-coral">${escapeHtml(g.duration)}</span>
          </div>
          <h2 style="font-size:1.22rem;margin:0.15rem 0;">${escapeHtml(g.title)}</h2>
          <p class="muted" style="font-size:0.9rem;">${escapeHtml(g.summary)}</p>

          <div class="methodo-step-box">
            <strong>1. Introduction</strong>
            <ul>
              ${g.steps.introduction.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
            </ul>
          </div>

          <div class="methodo-step-box">
            <strong>2. Développement</strong>
            <ul>
              ${g.steps.developpement.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
            </ul>
          </div>

          <div class="methodo-step-box">
            <strong>3. Conclusion</strong>
            <ul>
              ${g.steps.conclusion.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
            </ul>
          </div>

          <div class="callout callout-info" style="font-size:0.86rem;">
            <strong>Conseils clés :</strong>
            <ul style="margin:0.35rem 0 0 1.15rem;padding:0;">
              ${g.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
            </ul>
          </div>
        </article>
      `
        )
        .join('')}
    </div>
  `;
}

function renderDissertationsTab(classDissertations, classMeta) {
  const subjects = [...new Set(classDissertations.map((d) => d.subject))];
  const themes = [...new Set(classDissertations.map((d) => d.theme))];

  if (dissSubjectFilter && !subjects.includes(dissSubjectFilter)) dissSubjectFilter = '';
  if (dissThemeFilter && !themes.includes(dissThemeFilter)) dissThemeFilter = '';

  const filtered = classDissertations.filter((d) => {
    if (dissSubjectFilter && d.subject !== dissSubjectFilter) return false;
    if (dissThemeFilter && d.theme !== dissThemeFilter) return false;
    return true;
  });

  return `
    <div class="stack-md">
      <div class="card card-lavender">
        <div class="grid ${subjects.length > 1 ? 'grid-2' : 'grid-1'}">
          ${
            subjects.length > 1
              ? `<div class="form-field">
                  <label for="methodo-diss-subject">Matière</label>
                  <select id="methodo-diss-subject" class="select">
                    <option value="">Toutes les matières (${classDissertations.length})</option>
                    ${subjects
                      .map(
                        (s) =>
                          `<option value="${escapeHtml(s)}" ${dissSubjectFilter === s ? 'selected' : ''}>${escapeHtml(s)}</option>`
                      )
                      .join('')}
                  </select>
                </div>`
              : ''
          }
          <div class="form-field">
            <label for="methodo-diss-theme">Thème (${escapeHtml(classMeta.label)})</label>
            <select id="methodo-diss-theme" class="select">
              <option value="">Tous les thèmes (${classDissertations.length})</option>
              ${themes
                .map(
                  (t) =>
                    `<option value="${escapeHtml(t)}" ${dissThemeFilter === t ? 'selected' : ''}>${escapeHtml(t)}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>
      </div>

      ${
        filtered.length
          ? `<div class="stack-md" id="methodo-dissertations-list">
              ${filtered
                .map((d) => {
                  const aiPrompt = buildAssistantPlanPrompt(d, classMeta);
                  return `
                  <article class="card stack-md" data-diss-id="${escapeHtml(d.id)}">
                    <div class="cluster" style="justify-content:space-between;">
                      <div class="cluster">
                        <span class="badge ${d.subject === 'Philosophie' ? 'badge-coral' : 'badge-violet'}">${escapeHtml(d.subject)}</span>
                        <span class="badge badge-indigo">${escapeHtml(d.theme)}</span>
                        <span class="badge badge-success">${escapeHtml(classMeta.label)} · ${escapeHtml(classMeta.examBadge)}</span>
                      </div>
                      <a
                        href="#/assistant?prompt=${encodeURIComponent(aiPrompt)}"
                        class="btn btn-primary btn-sm"
                        data-methodo-ai="${escapeHtml(d.id)}"
                      >
                        ${renderIcon('sparkles', { size: 15 })}
                        <span>Faire corriger mon plan par l’Assistant</span>
                      </a>
                    </div>

                    <div>
                      <h2 style="font-size:1.25rem;margin-bottom:0.25rem;">${escapeHtml(d.title)}</h2>
                      <p class="muted" style="font-size:0.92rem;margin:0;">${escapeHtml(d.prompt)}</p>
                    </div>

                    <div class="callout callout-info">
                      <strong>Problématique :</strong> ${escapeHtml(d.problematique)}
                    </div>

                    <div class="stack-sm">
                      <h3 style="font-size:1rem;margin:0;">Plan détaillé</h3>
                      <div class="grid ${d.plan.length === 2 ? 'grid-2' : 'grid-3'}" style="gap:0.75rem;">
                        ${d.plan
                          .map(
                            (p) => `
                          <div class="methodo-plan-col">
                            <strong>${escapeHtml(p.part)}</strong>
                            <ul>
                              ${p.subparts.map((sp) => `<li>${escapeHtml(sp)}</li>`).join('')}
                            </ul>
                          </div>
                        `
                          )
                          .join('')}
                      </div>
                    </div>

                    <details class="card faq-item" style="background:var(--bg-lavender-soft);">
                      <summary>Voir le modèle de rédaction (avec transitions mises en évidence)</summary>
                      <div class="stack-sm" style="margin-top:0.85rem;font-size:0.94rem;line-height:1.65;">
                        <p><strong>Introduction :</strong> ${escapeHtml(d.modelEssay.intro)}</p>
                        <div class="methodo-transition-highlight">
                          <span class="badge badge-coral">Transition I → II</span>
                          <span>${escapeHtml(d.modelEssay.transition1)}</span>
                        </div>
                        <p><strong>Extrait rédigé :</strong> ${escapeHtml(d.modelEssay.bodyExcerpt)}</p>
                        <div class="methodo-transition-highlight">
                          <span class="badge badge-coral">Transition</span>
                          <span>${escapeHtml(d.modelEssay.transition2)}</span>
                        </div>
                        <p><strong>Conclusion :</strong> ${escapeHtml(d.modelEssay.conclusion)}</p>
                      </div>
                    </details>
                  </article>
                `;
                })
                .join('')}
            </div>`
          : `<div class="card">
              <p class="muted">Aucun sujet ne correspond à ces filtres.</p>
            </div>`
      }
    </div>
  `;
}

function renderQuotesTab(classQuotes) {
  const movements = [...new Set(classQuotes.map((q) => q.movement))];
  const themes = [...new Set(classQuotes.map((q) => q.theme))];

  if (quoteMovementFilter && !movements.includes(quoteMovementFilter)) quoteMovementFilter = '';
  if (quoteThemeFilter && !themes.includes(quoteThemeFilter)) quoteThemeFilter = '';

  const filtered = classQuotes.filter((q) => {
    if (quoteMovementFilter && q.movement !== quoteMovementFilter) return false;
    if (quoteThemeFilter && q.theme !== quoteThemeFilter) return false;
    return true;
  });

  return `
    <div class="stack-md">
      <div class="card card-lavender">
        <div class="grid grid-2">
          <div class="form-field">
            <label for="methodo-quote-movement">Courant</label>
            <select id="methodo-quote-movement" class="select">
              <option value="">Tous les courants (${classQuotes.length})</option>
              ${movements
                .map(
                  (m) =>
                    `<option value="${escapeHtml(m)}" ${quoteMovementFilter === m ? 'selected' : ''}>${escapeHtml(m)}</option>`
                )
                .join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="methodo-quote-theme">Thème</label>
            <select id="methodo-quote-theme" class="select">
              <option value="">Tous les thèmes</option>
              ${themes
                .map(
                  (t) =>
                    `<option value="${escapeHtml(t)}" ${quoteThemeFilter === t ? 'selected' : ''}>${escapeHtml(t)}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>
      </div>

      <div class="grid grid-2" id="methodo-quotes-grid">
        ${filtered
          .map((q) => {
            const copyText = `« ${q.quote} » — ${q.author} (${q.work})`;
            return `
              <article class="card stack-sm" data-quote-id="${escapeHtml(q.id)}">
                <div class="cluster" style="justify-content:space-between;">
                  <div class="cluster">
                    <span class="badge badge-violet">${escapeHtml(q.movement)}</span>
                    <span class="badge badge-indigo">${escapeHtml(q.theme)}</span>
                  </div>
                  <button
                    type="button"
                    class="btn btn-outline btn-sm"
                    data-copy-quote="${escapeHtml(copyText)}"
                  >
                    Copier la citation
                  </button>
                </div>
                <blockquote class="methodo-quote-text">
                  « ${escapeHtml(q.quote)} »
                </blockquote>
                <div style="font-size:0.88rem;font-weight:700;">
                  — ${escapeHtml(q.author)}, <em>${escapeHtml(q.work)}</em>
                </div>
                <p class="muted" style="font-size:0.86rem;margin:0;">
                  <strong>Contexte d’utilisation :</strong> ${escapeHtml(q.usageContext)}
                </p>
              </article>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderAnnaleDetailCard(item, classMeta) {
  const savedAll = loadAnnalesDissState();
  const saved = savedAll[item.id] || { unlocked: false, draft: '', onPaper: false };
  const adminBypass = isAdminBypassActive();
  const isUnlocked = Boolean(saved.unlocked) || adminBypass;

  return `
    <div class="stack-md" id="annale-diss-detail" data-annale-id="${escapeHtml(item.id)}">
      <div class="cluster">
        <button type="button" id="annale-diss-back-btn" class="btn btn-outline btn-sm">
          ← Tous les sujets (2020 – 2025)
        </button>
      </div>

      <article class="card stack-sm" id="annale-diss-statement-card">
        <div class="cluster" style="justify-content:space-between;">
          <div class="cluster">
            <span class="badge ${item.classe === '3eme' ? 'badge-violet' : 'badge-coral'}">${escapeHtml(classMeta.label)} · ${escapeHtml(item.examBadge)}</span>
            <span class="badge badge-indigo">${escapeHtml(item.matiere)}</span>
            <span class="badge badge-indigo">${escapeHtml(item.session)}</span>
            <span class="badge badge-indigo">${escapeHtml(item.theme)}</span>
          </div>
          <div class="cluster" style="font-size:0.84rem;">
            <span class="badge badge-success">Durée : ${escapeHtml(item.duree)}</span>
            <span class="badge badge-violet">Barème : ${escapeHtml(item.bareme)}</span>
          </div>
        </div>

        <h2 style="font-size:1.3rem;margin:0.35rem 0 0.25rem;">${escapeHtml(item.titre)}</h2>
        <div class="callout callout-info" style="font-size:0.98rem;line-height:1.65;">
          <strong>Énoncé du sujet :</strong>
          <p style="margin:0.45rem 0 0;">${escapeHtml(item.enonce)}</p>
        </div>
        <p class="muted" style="font-size:0.88rem;margin:0;">
          <strong>Consignes :</strong> ${escapeHtml(item.consignes)}
        </p>
      </article>

      <article class="card stack-sm" id="annale-diss-effort-card">
        <div class="cluster" style="justify-content:space-between;">
          <h3 style="font-size:1.05rem;margin:0;">Ton brouillon / plan avant correction</h3>
          ${isUnlocked ? `<span class="badge badge-success">${renderIcon('check', { size: 13 })} Corrigé débloqué</span>` : '<span class="badge badge-indigo">+15 XP au déblocage</span>'}
        </div>

        <div class="form-field">
          <label for="annale-diss-draft-text">Note ta problématique et tes 2 ou 3 grandes parties</label>
          <textarea
            id="annale-diss-draft-text"
            class="input"
            rows="4"
            placeholder="Ex. Problématique : ... / Partie I : ... / Partie II : ..."
          >${escapeHtml(saved.draft || '')}</textarea>
        </div>

        <label class="cluster" style="font-size:0.88rem;cursor:pointer;">
          <input type="checkbox" id="annale-diss-paper-cb" ${saved.onPaper ? 'checked' : ''} />
          <span>J’ai rédigé mon plan / ma dissertation sur papier</span>
        </label>

        <div class="cluster" style="margin-top:0.35rem;">
          ${
            !isUnlocked
              ? `<button type="button" id="annale-diss-unlock-btn" class="btn btn-primary btn-sm">
                  ${renderIcon('unlock', { size: 15 })}
                  <span>J’ai terminé mon essai → Débloquer la correction (+15 XP)</span>
                </button>`
              : ''
          }
          <button type="button" id="annale-diss-ai-btn" class="btn btn-soft btn-sm">
            ${renderIcon('sparkles', { size: 15 })}
            <span>Faire évaluer mon plan par l’Assistant Daradji</span>
          </button>
        </div>
      </article>

      <section id="annale-diss-solution-box">
        ${
          !isUnlocked
            ? `<article class="td-solution-locked-card" id="annale-diss-locked-card">
                <div class="td-exercise-head">
                  <span class="td-solution-badge">
                    ${renderIcon('lock', { size: 13 })}
                    <span>CORRECTION DÉTAILLÉE · VERROUILLÉE</span>
                  </span>
                </div>
                <div class="td-blur-placeholder" aria-hidden="true">
                  Analyse du sujet, problématique rédigée, plan détaillé en parties et sous-parties, introduction et conclusion modèles ainsi que les citations utiles pour réussir le jour de l’épreuve.
                </div>
                <p class="td-locked-caption">
                  ${renderIcon('lock', { size: 15 })}
                  <span>Termine d’abord ton plan ou ton brouillon pour débloquer la correction</span>
                </p>
              </article>`
            : `<article class="card stack-lg methodo-unlocked-correction" id="annale-diss-unlocked-card">
                <div class="cluster" style="justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
                  <div>
                    <h3 style="font-size:1.22rem;margin:0;">Correction officielle modèle — ${escapeHtml(item.session)}</h3>
                    <p class="muted" style="margin:0.2rem 0 0;font-size:0.86rem;">
                      ${escapeHtml(classMeta.label)} · ${escapeHtml(item.examBadge)} · ${escapeHtml(item.matiere)} · Barème ${escapeHtml(item.bareme)}
                    </p>
                  </div>
                  <span class="badge badge-success">${renderIcon('unlock', { size: 13 })} Débloquée</span>
                </div>

                <!-- 1) Analyse du sujet (Travail au brouillon) -->
                <section class="methodo-corr-section stack-sm" aria-label="Analyse du sujet">
                  <h4 class="methodo-corr-heading">1. Analyse du sujet (Travail au brouillon)</h4>

                  <div class="methodo-step-box stack-sm">
                    <strong>Définition des mots-clés</strong>
                    <dl class="methodo-keywords-grid">
                      ${(item.corrige.analyseBrouillon?.motsCles || [])
                        .map(
                          (kw) => `
                        <div class="methodo-keyword-item">
                          <dt>${escapeHtml(kw.terme)}</dt>
                          <dd>${escapeHtml(kw.definition)}</dd>
                        </div>
                      `
                        )
                        .join('')}
                    </dl>
                  </div>

                  <div class="methodo-step-box">
                    <strong>Reformulation du problème posé</strong>
                    <p class="methodo-essay-prose" style="margin:0.35rem 0 0;">${escapeHtml(item.corrige.analyseBrouillon?.reformulation || '')}</p>
                  </div>

                  <div class="methodo-traps-box">
                    <strong>Hors-sujets fréquents à éviter le jour de l’examen</strong>
                    <ul>
                      ${(item.corrige.analyseBrouillon?.horsSujets || [])
                        .map((trap) => `<li>${escapeHtml(trap)}</li>`)
                        .join('')}
                    </ul>
                  </div>

                  <div class="callout callout-info">
                    <strong>Problématique retenue :</strong> ${escapeHtml(item.corrige.analyseBrouillon?.problematique || '')}
                  </div>
                </section>

                <!-- 2) Introduction intégralement rédigée -->
                <section class="methodo-corr-section stack-sm" aria-label="Introduction rédigée">
                  <h4 class="methodo-corr-heading">2. Introduction intégralement rédigée</h4>
                  <div class="methodo-prose-card">
                    <p class="methodo-essay-prose">${escapeHtml(item.corrige.introductionRedigee || '')}</p>
                  </div>
                </section>

                <!-- 3) Développement détaillé et rédigé -->
                <section class="methodo-corr-section stack-md" aria-label="Développement détaillé et rédigé">
                  <h4 class="methodo-corr-heading">3. Développement détaillé et rédigé</h4>
                  ${(item.corrige.developpement || [])
                    .map(
                      (part) => `
                    <div class="methodo-part-block stack-sm">
                      <h5 class="methodo-part-title">${escapeHtml(part.titre)}</h5>
                      ${(part.sousParties || [])
                        .map(
                          (sp) => `
                        <div class="methodo-subpart-block">
                          <h6 class="methodo-subpart-title">${escapeHtml(sp.titre)}</h6>
                          <p class="methodo-essay-prose">${escapeHtml(sp.redaction)}</p>
                        </div>
                      `
                        )
                        .join('')}
                      ${
                        part.transition
                          ? `<div class="methodo-transition-box">
                              <span class="methodo-transition-label">Transition</span>
                              <p class="methodo-essay-prose" style="margin:0.2rem 0 0;">${escapeHtml(part.transition)}</p>
                            </div>`
                          : ''
                      }
                    </div>
                  `
                    )
                    .join('')}
                </section>

                <!-- 4) Conclusion intégralement rédigée -->
                <section class="methodo-corr-section stack-sm" aria-label="Conclusion rédigée">
                  <h4 class="methodo-corr-heading">4. Conclusion intégralement rédigée</h4>
                  <div class="methodo-prose-card">
                    <p class="methodo-essay-prose">${escapeHtml(item.corrige.conclusionRedigee || '')}</p>
                  </div>
                </section>

                <!-- 5) Grille du correcteur (Barème /20) -->
                <section class="methodo-corr-section stack-sm" aria-label="Grille du correcteur">
                  <h4 class="methodo-corr-heading">5. Grille du correcteur (Barème indicatif sur 20)</h4>
                  <div class="methodo-rubric-wrap">
                    <table class="methodo-rubric-table">
                      <thead>
                        <tr>
                          <th>Critère d’évaluation</th>
                          <th style="width:76px;text-align:center;">Barème</th>
                          <th>Attendus du correcteur</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${(item.corrige.grilleCorrecteur || [])
                          .map(
                            (row) => `
                          <tr>
                            <td><strong>${escapeHtml(row.critere)}</strong></td>
                            <td style="text-align:center;"><span class="badge badge-info">${escapeHtml(row.points)}</span></td>
                            <td>${escapeHtml(row.detail)}</td>
                          </tr>
                        `
                          )
                          .join('')}
                      </tbody>
                    </table>
                  </div>
                </section>

                ${
                  (item.corrige.citationsUtiles || []).length
                    ? `<div class="methodo-step-box">
                        <strong>Citations utiles à retenir</strong>
                        <ul style="margin:0.4rem 0 0;padding-left:1.2rem;">
                          ${item.corrige.citationsUtiles.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
                        </ul>
                      </div>`
                    : ''
                }
              </article>`
        }
      </section>
    </div>
  `;
}

function renderAnnalesDissTab(classAnnales, classMeta) {
  if (activeAnnaleId) {
    const selected = classAnnales.find((a) => a.id === activeAnnaleId);
    if (selected) return renderAnnaleDetailCard(selected, classMeta);
    activeAnnaleId = '';
  }

  const years = ['2025', '2024', '2023', '2022', '2021', '2020'];
  const subjects = [...new Set(classAnnales.map((a) => a.matiere))];
  if (annaleSubjectFilter && !subjects.includes(annaleSubjectFilter)) annaleSubjectFilter = '';

  const filtered = classAnnales.filter((a) => {
    if (annaleYearFilter && String(a.annee) !== String(annaleYearFilter)) return false;
    if (annaleSubjectFilter && a.matiere !== annaleSubjectFilter) return false;
    return true;
  });

  const savedAll = loadAnnalesDissState();

  return `
    <div class="stack-md" id="methodo-annales-section">
      <div class="card card-lavender stack-sm">
        <div class="cluster" style="justify-content:space-between;flex-wrap:wrap;">
          <div class="cluster" role="group" aria-label="Filtrer par année">
            <span class="muted" style="font-size:0.84rem;font-weight:700;">Session :</span>
            <button type="button" class="btn btn-sm ${annaleYearFilter === '' ? 'btn-primary' : 'btn-outline'}" data-annale-year="">Toutes</button>
            ${years
              .map(
                (y) =>
                  `<button type="button" class="btn btn-sm ${annaleYearFilter === y ? 'btn-primary' : 'btn-outline'}" data-annale-year="${y}">${y}</button>`
              )
              .join('')}
          </div>
          ${
            subjects.length > 1
              ? `<div class="cluster">
                  <label for="annale-diss-subject" class="sr-only">Matière</label>
                  <select id="annale-diss-subject" class="select" style="min-width:160px;">
                    <option value="">Toutes matières</option>
                    ${subjects
                      .map(
                        (s) =>
                          `<option value="${escapeHtml(s)}" ${annaleSubjectFilter === s ? 'selected' : ''}>${escapeHtml(s)}</option>`
                      )
                      .join('')}
                  </select>
                </div>`
              : ''
          }
        </div>
      </div>

      <div class="grid grid-2" id="methodo-annales-grid">
        ${filtered
          .map((item) => {
            const isUnlocked = Boolean(savedAll[item.id]?.unlocked) || isAdminBypassActive();
            return `
              <article class="card card-interactive stack-sm" data-annale-card="${escapeHtml(item.id)}">
                <div class="cluster" style="justify-content:space-between;">
                  <div class="cluster">
                    <span class="badge ${item.classe === '3eme' ? 'badge-violet' : 'badge-coral'}">${escapeHtml(classMeta.label)} · ${escapeHtml(item.examBadge)}</span>
                    <span class="badge badge-indigo">${escapeHtml(item.session)}</span>
                    <span class="badge badge-indigo">${escapeHtml(item.matiere)}</span>
                  </div>
                  ${
                    isUnlocked
                      ? `<span class="badge badge-success">${renderIcon('unlock', { size: 12 })} Débloqué</span>`
                      : `<span class="badge badge-demo">${renderIcon('lock', { size: 12 })} Corrigé verrouillé</span>`
                  }
                </div>
                <h2 style="font-size:1.12rem;margin:0.15rem 0;">${escapeHtml(item.titre)}</h2>
                <p class="muted" style="font-size:0.88rem;flex:1;">Thème : <strong>${escapeHtml(item.theme)}</strong> · Durée : ${escapeHtml(item.duree)} · ${escapeHtml(item.bareme)}</p>
                <button type="button" class="btn btn-primary btn-sm" data-annale-diss-open="${escapeHtml(item.id)}">
                  Ouvrir le sujet (sans corrigé visible)
                </button>
              </article>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

export function renderMethodoView(store, params = {}) {
  const fromParam = normalizeMethodoClass(params.classe);
  if (fromParam) {
    if (fromParam !== activeClassId) {
      activeAnnaleId = '';
    }
    activeClassId = fromParam;
  } else if (!activeClassId) {
    const profileClass = normalizeMethodoClass(store.getState().profile?.classId);
    activeClassId = profileClass || '3eme';
  }

  // Élève connecté : sa classe seulement, quel que soit le paramètre de l'adresse.
  const lockedClass = getLockedClassId();
  if (lockedClass && activeClassId !== lockedClass) {
    activeAnnaleId = '';
    activeClassId = lockedClass;
  }

  const hasAnnales = activeClassId === '3eme' || activeClassId === 'terminale';

  if (params.tab && ['guides', 'dissertations', 'quotes', 'annales'].includes(params.tab)) {
    activeTab = params.tab;
  }
  if (!hasAnnales && activeTab === 'annales') {
    activeTab = 'guides';
  }
  if (params.annale && hasAnnales) {
    activeTab = 'annales';
    activeAnnaleId = params.annale;
  }

  const classMeta = getClassMeta(activeClassId);
  const classGuides = METHODO_GUIDES.filter((g) => g.classes.includes(activeClassId));
  const classDissertations = CORRECTED_DISSERTATIONS.filter((d) => d.classes.includes(activeClassId));
  const classQuotes = QUOTES_BANK.filter((q) => q.classes.includes(activeClassId));
  const classAnnales = ANNALES_DISSERTATIONS.filter((a) => a.classe === activeClassId);

  return `
    <div class="container">
      ${renderBreadcrumb(
        [
          { label: 'Accueil', href: '#/' },
          { label: classMeta.label, href: `#/classe/${encodeURIComponent(classMeta.id)}/francais` },
          { label: `Méthodo & Dissertations (${classMeta.label})` }
        ],
        {
          title: `DaradjiSN — Méthodo & Dissertations (${classMeta.label})`,
          text: classMeta.subtitle
        }
      )}

      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div>
            <div class="cluster" style="margin-bottom:0.4rem;">
              <span class="badge badge-violet">${escapeHtml(classMeta.label)}</span>
              <span class="badge badge-coral">${escapeHtml(classMeta.examBadge)}</span>
            </div>
            <h1>Méthodo &amp; Dissertations (${escapeHtml(classMeta.label)})</h1>
            <p class="muted">${escapeHtml(classMeta.subtitle)}</p>
          </div>
          <a href="#/assistant?prompt=${encodeURIComponent(`Aide-moi en ${classMeta.label} à construire ma problématique et mon plan de dissertation étape par étape.`)}" class="btn btn-primary btn-sm" id="methodo-top-ai-btn">
            ${renderIcon('sparkles', { size: 16 })}
            <span>Faire corriger mon plan par l’Assistant</span>
          </a>
        </div>

        <div class="cluster" id="methodo-class-tabs" role="group" aria-label="Choisir le niveau de classe" style="margin-bottom:1rem;">
          <span class="muted" style="font-size:0.85rem;font-weight:700;">Niveau :</span>
          ${METHODO_CLASSES.filter((c) => canAccessClass(c.id)).map(
            (c) => `
            <button
              type="button"
              class="btn btn-sm ${c.id === activeClassId ? 'btn-primary' : 'btn-outline'}"
              data-methodo-class="${escapeHtml(c.id)}"
              aria-pressed="${c.id === activeClassId ? 'true' : 'false'}"
            >
              ${escapeHtml(c.label)}
            </button>
          `
          ).join('')}
        </div>

        <div class="tabs" role="tablist" aria-label="Sections Méthodo et Dissertations" style="margin-bottom:1.25rem;">
          <button type="button" class="tab-btn ${activeTab === 'guides' ? 'is-active' : ''}" data-methodo-tab="guides">
            Savoir-faire (${classGuides.length})
          </button>
          <button type="button" class="tab-btn ${activeTab === 'dissertations' ? 'is-active' : ''}" data-methodo-tab="dissertations">
            Sujets corrigés (${classDissertations.length})
          </button>
          ${
            hasAnnales
              ? `<button type="button" class="tab-btn ${activeTab === 'annales' ? 'is-active' : ''}" data-methodo-tab="annales">
                  Annales de dissertation (2020–2025)
                </button>`
              : ''
          }
          <button type="button" class="tab-btn ${activeTab === 'quotes' ? 'is-active' : ''}" data-methodo-tab="quotes">
            Citations &amp; auteurs (${classQuotes.length})
          </button>
        </div>

        ${
          activeTab === 'guides'
            ? renderGuidesTab(classGuides)
            : activeTab === 'dissertations'
            ? renderDissertationsTab(classDissertations, classMeta)
            : activeTab === 'annales' && hasAnnales
            ? renderAnnalesDissTab(classAnnales, classMeta)
            : renderQuotesTab(classQuotes)
        }
      </section>
    </div>
  `;
}

export function bindMethodoView(container, store, rerender = () => {}) {
  bindBreadcrumbShare(container, {
    title: 'DaradjiSN — Méthodo & Dissertations',
    text: 'Méthodes, sujets corrigés, annales avec des corrigés et citations par classe sur DaradjiSN'
  });

  container.querySelectorAll('[data-methodo-class]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeClassId = btn.dataset.methodoClass;
      activeAnnaleId = '';
      annaleYearFilter = '';
      annaleSubjectFilter = '';
      dissSubjectFilter = '';
      dissThemeFilter = '';
      quoteMovementFilter = '';
      quoteThemeFilter = '';
      if (typeof window !== 'undefined') {
        window.location.hash = `#/methodo?classe=${encodeURIComponent(activeClassId)}&tab=${encodeURIComponent(activeTab)}`;
      } else {
        rerender();
      }
    });
  });

  container.querySelectorAll('[data-methodo-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.methodoTab;
      activeAnnaleId = '';
      rerender();
    });
  });

  container.querySelector('#methodo-diss-subject')?.addEventListener('change', (e) => {
    dissSubjectFilter = e.target.value;
    rerender();
  });

  container.querySelector('#methodo-diss-theme')?.addEventListener('change', (e) => {
    dissThemeFilter = e.target.value;
    rerender();
  });

  container.querySelector('#methodo-quote-movement')?.addEventListener('change', (e) => {
    quoteMovementFilter = e.target.value;
    rerender();
  });

  container.querySelector('#methodo-quote-theme')?.addEventListener('change', (e) => {
    quoteThemeFilter = e.target.value;
    rerender();
  });

  container.querySelectorAll('[data-annale-year]').forEach((btn) => {
    btn.addEventListener('click', () => {
      annaleYearFilter = btn.dataset.annaleYear;
      rerender();
    });
  });

  container.querySelector('#annale-diss-subject')?.addEventListener('change', (e) => {
    annaleSubjectFilter = e.target.value;
    rerender();
  });

  container.querySelectorAll('[data-annale-diss-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAnnaleId = btn.dataset.annaleDissOpen;
      rerender();
    });
  });

  container.querySelector('#annale-diss-back-btn')?.addEventListener('click', () => {
    activeAnnaleId = '';
    rerender();
  });

  const detailRoot = container.querySelector('#annale-diss-detail');
  if (detailRoot) {
    const annaleId = detailRoot.dataset.annaleId;
    const item = ANNALES_DISSERTATIONS.find((a) => a.id === annaleId);
    const draftEl = container.querySelector('#annale-diss-draft-text');
    const paperCb = container.querySelector('#annale-diss-paper-cb');

    draftEl?.addEventListener('input', () => {
      const prev = loadAnnalesDissState()[annaleId] || {};
      saveAnnaleDissState(annaleId, { ...prev, draft: draftEl.value });
    });

    paperCb?.addEventListener('change', () => {
      const prev = loadAnnalesDissState()[annaleId] || {};
      saveAnnaleDissState(annaleId, { ...prev, onPaper: Boolean(paperCb.checked) });
    });

    container.querySelector('#annale-diss-unlock-btn')?.addEventListener('click', () => {
      const draftVal = (draftEl?.value || '').trim();
      const onPaper = Boolean(paperCb?.checked);
      if (!draftVal && !onPaper) {
        showToast('Note ta problématique / ton plan ou coche « J’ai rédigé sur papier ».');
        draftEl?.focus();
        return;
      }
      const prev = loadAnnalesDissState()[annaleId] || {};
      if (!prev.unlocked) {
        store.addXp(15);
      }
      saveAnnaleDissState(annaleId, {
        ...prev,
        draft: draftVal,
        onPaper,
        unlocked: true
      });
      scheduleCloudSync(store);
      showToast('Correction débloquée ! +15 XP ajoutés à ta progression.');
      rerender();
    });

    container.querySelector('#annale-diss-ai-btn')?.addEventListener('click', () => {
      if (!item) return;
      const draftVal = (draftEl?.value || '').trim();
      const prompt = draftVal
        ? `Évalue mon plan pour le sujet ${item.examBadge} ${item.annee} (${item.matiere}) "${item.titre}". Voici mon brouillon : ${draftVal}`
        : `Aide-moi étape par étape à construire la problématique et le plan pour le sujet ${item.examBadge} ${item.annee} (${item.matiere}) : "${item.titre}".`;
      window.location.hash = `#/assistant?prompt=${encodeURIComponent(prompt)}`;
    });
  }

  container.querySelectorAll('[data-copy-quote]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.copyQuote;
      if (!text) return;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast('Citation copiée !'),
          () => showToast('Citation prête à être copiée.')
        );
      } else {
        showToast('Citation prête à être copiée.');
      }
    });
  });
}
