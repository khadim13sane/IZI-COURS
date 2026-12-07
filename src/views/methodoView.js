import {
  METHODO_GUIDES,
  CORRECTED_DISSERTATIONS,
  QUOTES_BANK
} from '../data/methodoData.js';
import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { escapeHtml } from '../utils/dom.js';

let activeTab = 'guides'; // 'guides' | 'dissertations' | 'quotes'
let dissSubjectFilter = '';
let dissThemeFilter = '';
let quoteMovementFilter = '';
let quoteThemeFilter = '';

function buildAssistantPlanPrompt(diss) {
  return `Sujet de dissertation (${diss.subject}) : "${diss.title}". Peux-tu m'aider étape par étape à évaluer ma problématique et mon plan détaillé pour ce sujet ?`;
}

function renderGuidesTab() {
  return `
    <div class="grid grid-2" id="methodo-guides-grid">
      ${METHODO_GUIDES.map(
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
      ).join('')}
    </div>
  `;
}

function renderDissertationsTab() {
  const subjects = [...new Set(CORRECTED_DISSERTATIONS.map((d) => d.subject))];
  const themes = [...new Set(CORRECTED_DISSERTATIONS.map((d) => d.theme))];

  const filtered = CORRECTED_DISSERTATIONS.filter((d) => {
    if (dissSubjectFilter && d.subject !== dissSubjectFilter) return false;
    if (dissThemeFilter && d.theme !== dissThemeFilter) return false;
    return true;
  });

  return `
    <div class="stack-md">
      <div class="card card-lavender">
        <div class="grid grid-2">
          <div class="form-field">
            <label for="methodo-diss-subject">Matière</label>
            <select id="methodo-diss-subject" class="select">
              <option value="">Toutes les matières (${CORRECTED_DISSERTATIONS.length})</option>
              ${subjects
                .map(
                  (s) =>
                    `<option value="${escapeHtml(s)}" ${dissSubjectFilter === s ? 'selected' : ''}>${escapeHtml(s)}</option>`
                )
                .join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="methodo-diss-theme">Thème</label>
            <select id="methodo-diss-theme" class="select">
              <option value="">Tous les thèmes</option>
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
                  const aiPrompt = buildAssistantPlanPrompt(d);
                  return `
                  <article class="card stack-md" data-diss-id="${escapeHtml(d.id)}">
                    <div class="cluster" style="justify-content:space-between;">
                      <div class="cluster">
                        <span class="badge ${d.subject === 'Philosophie' ? 'badge-coral' : 'badge-violet'}">${escapeHtml(d.subject)}</span>
                        <span class="badge badge-indigo">${escapeHtml(d.theme)}</span>
                        <span class="badge badge-success">${escapeHtml(d.level)}</span>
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
                      <div class="grid grid-3" style="gap:0.75rem;">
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
                          <span class="badge badge-coral">Transition II → III</span>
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
              <p class="muted">Aucune dissertation ne correspond à ces filtres.</p>
            </div>`
      }
    </div>
  `;
}

function renderQuotesTab() {
  const movements = [...new Set(QUOTES_BANK.map((q) => q.movement))];
  const themes = [...new Set(QUOTES_BANK.map((q) => q.theme))];

  const filtered = QUOTES_BANK.filter((q) => {
    if (quoteMovementFilter && q.movement !== quoteMovementFilter) return false;
    if (quoteThemeFilter && q.theme !== quoteThemeFilter) return false;
    return true;
  });

  return `
    <div class="stack-md">
      <div class="card card-lavender">
        <div class="grid grid-2">
          <div class="form-field">
            <label for="methodo-quote-movement">Courant littéraire / philosophique</label>
            <select id="methodo-quote-movement" class="select">
              <option value="">Tous les courants (${QUOTES_BANK.length})</option>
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

export function renderMethodoView(store, params = {}) {
  if (params.tab && ['guides', 'dissertations', 'quotes'].includes(params.tab)) {
    activeTab = params.tab;
  }

  return `
    <div class="container">
      ${renderBreadcrumb(
        [
          { label: 'Accueil', href: '#/' },
          { label: 'Ressources', href: '#/recherche' },
          { label: 'Méthodo & Dissertations' }
        ],
        {
          title: 'Daraji — Méthodo & Dissertations',
          text: 'Savoir-faire, dissertations corrigées et banque de citations (3ème, 1ère, Terminale).'
        }
      )}

      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div>
            <div class="cluster" style="margin-bottom:0.4rem;">
              <span class="badge badge-violet">3ème · 1ère · Terminale</span>
              <span class="badge badge-coral">BFEM &amp; Baccalauréat</span>
            </div>
            <h1>Méthodo &amp; Dissertations</h1>
            <p class="muted">
              Maîtrise les épreuves littéraires et philosophiques avec nos fiches méthodes pas à pas, dissertations corrigées et citations prêtes à citer.
            </p>
          </div>
          <a href="#/assistant?prompt=${encodeURIComponent('Aide-moi à construire une problématique et un plan de dissertation étape par étape.')}" class="btn btn-primary btn-sm" id="methodo-top-ai-btn">
            ${renderIcon('sparkles', { size: 16 })}
            <span>Faire corriger mon plan par l’Assistant</span>
          </a>
        </div>

        <div class="tabs" role="tablist" aria-label="Sections Méthodo et Dissertations" style="margin-bottom:1.25rem;">
          <button type="button" class="tab-btn ${activeTab === 'guides' ? 'is-active' : ''}" data-methodo-tab="guides">
            Savoir-faire (Méthodes)
          </button>
          <button type="button" class="tab-btn ${activeTab === 'dissertations' ? 'is-active' : ''}" data-methodo-tab="dissertations">
            Dissertations corrigées (${CORRECTED_DISSERTATIONS.length})
          </button>
          <button type="button" class="tab-btn ${activeTab === 'quotes' ? 'is-active' : ''}" data-methodo-tab="quotes">
            Banque de citations &amp; auteurs (${QUOTES_BANK.length})
          </button>
        </div>

        ${
          activeTab === 'guides'
            ? renderGuidesTab()
            : activeTab === 'dissertations'
            ? renderDissertationsTab()
            : renderQuotesTab()
        }
      </section>
    </div>
  `;
}

export function bindMethodoView(container, store, rerender = () => {}) {
  bindBreadcrumbShare(container, {
    title: 'Daraji — Méthodo & Dissertations',
    text: 'Méthodes de dissertation, sujets corrigés et citations sur Daraji'
  });

  container.querySelectorAll('[data-methodo-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.methodoTab;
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
