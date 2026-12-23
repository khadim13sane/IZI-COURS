import { renderBreadcrumb } from '../components/breadcrumb.js';
import { showToast } from '../components/toast.js';
import { escapeHtml } from '../utils/dom.js';
import { fetchCloudAdminStats, saveCloudFeaturedItem } from '../lib/supabase.js';

let activeAdminTab = 'lessons';
let editingLessonId = '';

const SUBJECT_ICON_CHOICES = [
  { key: 'book', label: 'Livre (Général)' },
  { key: 'math', label: 'Mathématiques / Géométrie' },
  { key: 'french', label: 'Français / Rédaction' },
  { key: 'history', label: 'Histoire' },
  { key: 'geography', label: 'Géographie' },
  { key: 'english', label: 'Langues / Anglais' },
  { key: 'physics', label: 'Physique-Chimie' },
  { key: 'svt', label: 'SVT / Sciences' },
  { key: 'economy', label: 'Économie' },
  { key: 'philosophy', label: 'Philosophie' }
];

const ADMIN_SESSION_KEY = 'daraji_admin_session_v2';
const ADMIN_UNLOCK_ALL_KEY = 'daraji_admin_unlock_all_v1';
const ADMIN_PIN_HASH_KEY = 'daraji_admin_pin_hash_v1';
const DEFAULT_LOCAL_ADMIN_PIN = '2026';
const MAX_PIN_ATTEMPTS = 5;
const LOCKOUT_MS = 30 * 1000;

let memoryAdminFlag = false;
let memoryUnlockAllFlag = true;
let failedPinAttempts = 0;
let pinLockedUntil = 0;

function getEnvConfiguredPin() {
  try {
    if (typeof window !== 'undefined' && window.__DARAJI_ADMIN_PIN) {
      return String(window.__DARAJI_ADMIN_PIN).trim();
    }
  } catch {
    // ignore
  }
  return '';
}

function getStoredPinHash() {
  try {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(ADMIN_PIN_HASH_KEY) || '';
    }
  } catch {
    // ignore
  }
  return '';
}

function saveStoredPinHash(hash) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(ADMIN_PIN_HASH_KEY, hash);
    }
  } catch {
    // ignore
  }
}

export async function hashAdminPin(pin) {
  const salted = `daraji-admin-salt-v1:${String(pin || '')}`;
  if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salted));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback déterministe si WebCrypto est indisponible (environnement de test)
  let h = 2166136261;
  for (let i = 0; i < salted.length; i += 1) {
    h ^= salted.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fnv1a:${(h >>> 0).toString(16)}`;
}

export function isAdminMode() {
  if (memoryAdminFlag) return true;
  try {
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem(ADMIN_SESSION_KEY) === '1') {
      return true;
    }
  } catch {
    // ignore
  }
  return false;
}

export function isAdminUnlockAll() {
  if (!isAdminMode()) return false;
  try {
    if (typeof sessionStorage !== 'undefined') {
      const stored = sessionStorage.getItem(ADMIN_UNLOCK_ALL_KEY);
      if (stored === '0') return false;
      if (stored === '1') return true;
    }
  } catch {
    // ignore
  }
  return memoryUnlockAllFlag;
}

export function setAdminUnlockAll(enabled) {
  memoryUnlockAllFlag = Boolean(enabled);
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(ADMIN_UNLOCK_ALL_KEY, memoryUnlockAllFlag ? '1' : '0');
    }
  } catch {
    // ignore
  }
}

export function isAdminBypassActive() {
  return isAdminMode() && isAdminUnlockAll();
}

export function setAdminMode(active) {
  memoryAdminFlag = Boolean(active);
  if (active) {
    memoryUnlockAllFlag = true;
  }
  try {
    if (typeof sessionStorage !== 'undefined') {
      if (active) {
        sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
        if (sessionStorage.getItem(ADMIN_UNLOCK_ALL_KEY) === null) {
          sessionStorage.setItem(ADMIN_UNLOCK_ALL_KEY, '1');
        }
      } else {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
        sessionStorage.removeItem(ADMIN_UNLOCK_ALL_KEY);
      }
    }
    // Nettoyage de l'ancienne clé localStorage non sécurisée
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('daraji_is_admin');
    }
  } catch {
    // ignore
  }
}

export function renderAdminView(store) {
  if (!isAdminMode()) {
    const hasBackendAuth = Boolean(typeof window !== 'undefined' && window.__DARAJI_ADMIN_AUTH_URL);
    const hasEnvPin = Boolean(getEnvConfiguredPin());
    const hasLocalPin = Boolean(getStoredPinHash());

    return `
      <div class="container">
        ${renderBreadcrumb([{ label: 'Accueil', href: '#/' }, { label: 'Administration' }])}
        <section class="section" style="padding-top:1.5rem;">
          <article class="card stack-md" id="admin-pin-card" style="max-width:440px;margin:0 auto;">
            <div class="cluster" style="justify-content:space-between;">
              <span class="badge badge-violet">Accès Fondateur</span>
              <span class="muted" style="font-size:0.78rem;">Raccourci : Cmd/Ctrl+Shift+A</span>
            </div>
            <h1 style="margin:0;">Espace Administration</h1>
            <p class="muted" style="font-size:0.92rem;margin:0;">
              Entre ton code PIN administrateur pour activer le Mode Admin sans restriction, gérer « À la une » et relire tous les corrigés.
            </p>
            <form id="admin-pin-form" data-mode="${hasBackendAuth ? 'backend' : hasEnvPin ? 'env' : hasLocalPin ? 'local' : 'default'}" class="stack-sm">
              <div class="form-field">
                <label for="admin-pin-input">Code PIN Admin</label>
                <input
                  id="admin-pin-input"
                  type="password"
                  minlength="4"
                  class="input"
                  required
                  placeholder="Entre ton code PIN..."
                  autocomplete="off"
                />
              </div>
              <div class="cluster">
                <button type="submit" id="admin-pin-submit" class="btn btn-primary">
                  Déverrouiller
                </button>
                <a href="#/" class="btn btn-outline btn-sm">Retour à l’accueil</a>
              </div>
            </form>
          </article>
        </section>
      </div>
    `;
  }

  const state = store.getState();
  const categories = store.getCategories();
  const editingLesson = editingLessonId ? store.getLessonById(editingLessonId) : null;

  return `
    <div class="container">
      ${renderBreadcrumb([{ label: 'Accueil', href: '#/' }, { label: 'Administration' }])}

      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div>
            <h1>Tableau de bord Admin</h1>
            <p class="muted">Gère les classes, matières, leçons, quiz et « À la une ». Avec « Tout débloquer : ON », tous les corrigés de TD, annales de dissertation et quotas IA sont accessibles sans restriction.</p>
          </div>
          <div class="cluster">
            <button type="button" id="admin-dash-unlock-toggle" class="btn ${isAdminUnlockAll() ? 'btn-primary' : 'btn-outline'} btn-sm">
              Tout débloquer : ${isAdminUnlockAll() ? 'ON' : 'OFF'}
            </button>
            <button type="button" id="admin-change-pin-btn" class="btn btn-outline btn-sm">Changer mon PIN</button>
            <button type="button" id="admin-logout-btn" class="btn btn-outline btn-sm">Quitter mode Admin</button>
            <button type="button" id="admin-reset-btn" class="btn btn-danger btn-sm">Réinitialiser l’aperçu</button>
          </div>
        </div>

        <form id="admin-change-pin-form" class="card stack-sm" hidden style="max-width:440px;margin-bottom:1rem;">
          <strong>Définir un nouveau code PIN local (4+ caractères)</strong>
          <div class="cluster">
            <input id="admin-new-pin-input" type="password" minlength="4" class="input" required placeholder="Nouveau code PIN..." autocomplete="off" style="flex:1;" />
            <button type="submit" class="btn btn-primary btn-sm">Enregistrer</button>
          </div>
        </form>

        <div class="card card-lavender" id="admin-cloud-stats-bar" style="margin-bottom:1rem;padding:0.85rem 1rem;">
          <div class="cluster" style="justify-content:space-between;flex-wrap:wrap;gap:0.65rem;">
            <span class="badge badge-violet">Supabase Full-Stack · Live</span>
            <span class="muted" id="admin-cloud-stats-text" style="font-size:0.86rem;">
              Chargement des statistiques Supabase...
            </span>
          </div>
        </div>

        <div class="tabs" role="tablist" aria-label="Sections d'administration">
          <button type="button" class="tab-btn ${activeAdminTab === 'lessons' ? 'is-active' : ''}" data-admin-tab="lessons">Leçons &amp; Documents</button>
          <button type="button" class="tab-btn ${activeAdminTab === 'quiz' ? 'is-active' : ''}" data-admin-tab="quiz">Quiz</button>
          <button type="button" class="tab-btn ${activeAdminTab === 'featured' ? 'is-active' : ''}" data-admin-tab="featured">À la une</button>
          <button type="button" class="tab-btn ${activeAdminTab === 'classes' ? 'is-active' : ''}" data-admin-tab="classes">Classes &amp; Matières</button>
        </div>

        ${
          activeAdminTab === 'lessons'
            ? `<div class="grid grid-2">
                <form id="admin-lesson-form" class="card">
                  <h2>${editingLesson ? 'Modifier une leçon' : 'Ajouter une leçon / un document'}</h2>
                  <input type="hidden" name="id" value="${escapeHtml(editingLesson?.id || '')}" />
                  <div class="form-grid">
                    <div class="form-field">
                      <label for="adm-title">Titre</label>
                      <input id="adm-title" name="title" class="input" required value="${escapeHtml(editingLesson?.title || '')}" placeholder="Ex : Les fractions et nombres rationnels" />
                    </div>
                    <div class="grid grid-3">
                      <div class="form-field">
                        <label for="adm-class">Classe</label>
                        <select id="adm-class" name="classId" class="select">
                          ${state.classes
                            .map((c) => `<option value="${escapeHtml(c.id)}" ${c.id === (editingLesson?.classId || '3eme') ? 'selected' : ''}>${escapeHtml(c.name)}</option>`)
                            .join('')}
                        </select>
                      </div>
                      <div class="form-field">
                        <label for="adm-subject">Matière</label>
                        <select id="adm-subject" name="subjectId" class="select">
                          ${state.subjects
                            .map((s) => `<option value="${escapeHtml(s.id)}" ${s.id === (editingLesson?.subjectId || 'mathematiques') ? 'selected' : ''}>${escapeHtml(s.name)}</option>`)
                            .join('')}
                        </select>
                      </div>
                      <div class="form-field">
                        <label for="adm-cat">Catégorie</label>
                        <select id="adm-cat" name="categoryId" class="select">
                          ${categories
                            .map((cat) => `<option value="${escapeHtml(cat.id)}" ${cat.id === (editingLesson?.categoryId || 'cours') ? 'selected' : ''}>${escapeHtml(cat.name)}</option>`)
                            .join('')}
                        </select>
                      </div>
                    </div>
                    <div class="grid grid-2">
                      <div class="form-field">
                        <label for="adm-chapter">Chapitre</label>
                        <input id="adm-chapter" name="chapter" class="input" value="${escapeHtml(editingLesson?.chapter || 'Chapitre 1 · Démonstration')}" />
                      </div>
                      <div class="form-field">
                        <label for="adm-duration">Durée estimée</label>
                        <input id="adm-duration" name="duration" class="input" value="${escapeHtml(editingLesson?.duration || '25 min')}" />
                      </div>
                    </div>
                    <div class="form-field">
                      <label for="adm-desc">Courte description</label>
                      <input id="adm-desc" name="description" class="input" required value="${escapeHtml(editingLesson?.description || '')}" placeholder="Résumé affiché dans la liste" />
                    </div>
                    <div class="form-field">
                      <label for="adm-body">Explication principale de la leçon</label>
                      <textarea id="adm-body" name="body" class="textarea" required>${escapeHtml(
                        editingLesson?.sections?.[0]?.paragraphs?.join('\n\n') || ''
                      )}</textarea>
                    </div>
                    <div class="form-field">
                      <label for="adm-callout">Encadré « À retenir » (optionnel)</label>
                      <textarea id="adm-callout" name="retenir" class="textarea" style="min-height:70px;">${escapeHtml(
                        editingLesson?.memo?.[0] || ''
                      )}</textarea>
                    </div>
                    <div class="cluster">
                      <button type="submit" class="btn btn-primary">${editingLesson ? 'Mettre à jour' : 'Publier la leçon'}</button>
                      ${editingLesson ? `<button type="button" id="cancel-edit-lesson" class="btn btn-outline">Annuler l’édition</button>` : ''}
                    </div>
                  </div>
                </form>

                <div class="card">
                  <h2>Documents existants (${state.lessons.length})</h2>
                  <div class="stack-sm" style="max-height:560px;overflow-y:auto;">
                    ${state.lessons
                      .map((l) => {
                        const cls = store.getClassById(l.classId)?.name || l.classId;
                        const subj = store.getSubjectById(l.subjectId)?.name || l.subjectId;
                        return `
                          <div style="border:1px solid var(--indigo-100);border-radius:var(--radius-sm);padding:0.75rem;display:flex;justify-content:space-between;gap:0.75rem;align-items:center;">
                            <div>
                              <strong style="display:block;">${escapeHtml(l.title)}</strong>
                              <span class="muted" style="font-size:0.82rem;">${escapeHtml(cls)} · ${escapeHtml(subj)} · ${escapeHtml(l.categoryId)}</span>
                            </div>
                            <div class="cluster" style="flex-shrink:0;">
                              <a href="#/lecon/${encodeURIComponent(l.id)}" class="btn btn-outline btn-sm">Voir</a>
                              <button type="button" class="btn btn-soft btn-sm edit-lesson-btn" data-id="${escapeHtml(l.id)}">Modifier</button>
                              <button type="button" class="btn btn-danger btn-sm delete-lesson-btn" data-id="${escapeHtml(l.id)}">Suppr.</button>
                            </div>
                          </div>
                        `;
                      })
                      .join('')}
                  </div>
                </div>
              </div>`
            : ''
        }

        ${
          activeAdminTab === 'quiz'
            ? `<form id="admin-quiz-form" class="card" style="max-width:720px;">
                <h2>Ajouter une question de quiz à une leçon</h2>
                <div class="form-grid">
                  <div class="form-field">
                    <label for="quiz-lesson">Leçon cible</label>
                    <select id="quiz-lesson" name="lessonId" class="select">
                      ${state.lessons.map((l) => `<option value="${escapeHtml(l.id)}">${escapeHtml(l.title)}</option>`).join('')}
                    </select>
                  </div>
                  <div class="form-field">
                    <label for="quiz-q">Question</label>
                    <input id="quiz-q" name="question" class="input" required placeholder="Ex : Combien vaut 5² ?" />
                  </div>
                  <div class="grid grid-3">
                    <div class="form-field">
                      <label for="quiz-a">Option A</label>
                      <input id="quiz-a" name="opt0" class="input" required />
                    </div>
                    <div class="form-field">
                      <label for="quiz-b">Option B</label>
                      <input id="quiz-b" name="opt1" class="input" required />
                    </div>
                    <div class="form-field">
                      <label for="quiz-c">Option C</label>
                      <input id="quiz-c" name="opt2" class="input" required />
                    </div>
                  </div>
                  <div class="grid grid-2">
                    <div class="form-field">
                      <label for="quiz-correct">Bonne réponse</label>
                      <select id="quiz-correct" name="correctIndex" class="select">
                        <option value="0">Option A</option>
                        <option value="1">Option B</option>
                        <option value="2">Option C</option>
                      </select>
                    </div>
                    <div class="form-field">
                      <label for="quiz-exp">Explication du corrigé</label>
                      <input id="quiz-exp" name="explanation" class="input" required placeholder="Pourquoi cette réponse est juste" />
                    </div>
                  </div>
                  <button type="submit" class="btn btn-primary" style="justify-self:start;">Ajouter la question au quiz</button>
                </div>
              </form>`
            : ''
        }

        ${
          activeAdminTab === 'featured'
            ? `<div class="grid grid-2">
                <form id="admin-featured-form" class="card">
                  <h2>Ajouter un contenu « À la une »</h2>
                  <div class="form-grid">
                    <div class="form-field">
                      <label for="feat-tag">Étiquette</label>
                      <input id="feat-tag" name="tag" class="input" required placeholder="Ex : Fiche révision · Terminale" />
                    </div>
                    <div class="form-field">
                      <label for="feat-title">Titre</label>
                      <input id="feat-title" name="title" class="input" required />
                    </div>
                    <div class="form-field">
                      <label for="feat-desc">Description</label>
                      <textarea id="feat-desc" name="description" class="textarea" required style="min-height:70px;"></textarea>
                    </div>
                    <div class="form-field">
                      <label for="feat-lesson">Leçon liée</label>
                      <select id="feat-lesson" name="lessonId" class="select">
                        ${state.lessons.map((l) => `<option value="${escapeHtml(l.id)}">${escapeHtml(l.title)}</option>`).join('')}
                      </select>
                    </div>
                    <button type="submit" class="btn btn-primary">Ajouter à « À la une »</button>
                  </div>
                </form>

                <div class="card">
                  <h2>Éléments « À la une » (${state.featured.length})</h2>
                  <div class="stack-sm">
                    ${state.featured
                      .map(
                        (f) => `
                        <div style="border:1px solid var(--indigo-100);border-radius:var(--radius-sm);padding:0.75rem;display:flex;justify-content:space-between;gap:0.75rem;align-items:center;">
                          <div>
                            <strong>${escapeHtml(f.title)}</strong>
                            <div class="muted" style="font-size:0.82rem;">${escapeHtml(f.tag)}</div>
                          </div>
                          <button type="button" class="btn btn-danger btn-sm delete-feat-btn" data-id="${escapeHtml(f.id)}">Retirer</button>
                        </div>
                      `
                      )
                      .join('')}
                  </div>
                </div>
              </div>`
            : ''
        }

        ${
          activeAdminTab === 'classes'
            ? `<div class="grid grid-2">
                <form id="admin-class-form" class="card">
                  <h2>Modifier une classe</h2>
                  <div class="form-grid">
                    <div class="form-field">
                      <label for="cls-select">Classe</label>
                      <select id="cls-select" name="id" class="select">
                        ${state.classes.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('')}
                      </select>
                    </div>
                    <div class="form-field">
                      <label for="cls-badge">Sous-titre / badge</label>
                      <input id="cls-badge" name="badge" class="input" value="${escapeHtml(state.classes[0]?.badge || '')}" required />
                    </div>
                    <div class="form-field">
                      <label for="cls-desc">Description</label>
                      <textarea id="cls-desc" name="description" class="textarea" style="min-height:70px;" required>${escapeHtml(state.classes[0]?.description || '')}</textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Mettre à jour la classe</button>
                  </div>
                </form>

                <form id="admin-subject-form" class="card">
                  <h2>Ajouter ou modifier une matière</h2>
                  <div class="form-grid">
                    <div class="grid grid-2">
                      <div class="form-field">
                        <label for="subj-name">Nom de la matière</label>
                        <input id="subj-name" name="name" class="input" required placeholder="Ex : Informatique" />
                      </div>
                      <div class="form-field">
                        <label for="subj-icon">Icône vectorielle</label>
                        <select id="subj-icon" name="iconKey" class="select">
                          ${SUBJECT_ICON_CHOICES.map((opt) => `<option value="${opt.key}">${escapeHtml(opt.label)}</option>`).join('')}
                        </select>
                      </div>
                    </div>
                    <div class="form-field">
                      <label for="subj-summary">Description</label>
                      <input id="subj-summary" name="summary" class="input" required placeholder="Algorithmique, tableur et culture numérique." />
                    </div>
                    <button type="submit" class="btn btn-primary">Enregistrer la matière</button>
                  </div>
                </form>
              </div>`
            : ''
        }
      </section>
    </div>
  `;
}

export function bindAdminView(container, store, rerender) {
  const pinForm = container.querySelector('#admin-pin-form');
  if (pinForm) {
    pinForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const now = Date.now();
      if (now < pinLockedUntil) {
        const secs = Math.ceil((pinLockedUntil - now) / 1000);
        showToast(`Trop d’essais. Réessaie dans ${secs} s.`);
        return;
      }

      const input = container.querySelector('#admin-pin-input');
      const val = (input?.value || '').trim();
      if (val.length < 4) {
        showToast('Le code PIN doit contenir au moins 4 caractères.');
        input?.focus();
        return;
      }

      const backendUrl = typeof window !== 'undefined' ? window.__DARAJI_ADMIN_AUTH_URL : '';
      const envPin = getEnvConfiguredPin();
      const storedHash = getStoredPinHash();

      if (backendUrl) {
        try {
          const res = await fetch(backendUrl, {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pin: val })
          });
          if (res.ok) {
            failedPinAttempts = 0;
            setAdminMode(true);
            showToast('Mode Admin sans restriction activé.');
            rerender();
            return;
          }
        } catch {
          showToast('Service d’authentification indisponible.');
          return;
        }
      } else if (envPin) {
        if (val === envPin) {
          failedPinAttempts = 0;
          setAdminMode(true);
          showToast('Mode Admin sans restriction activé.');
          rerender();
          return;
        }
      } else if (storedHash) {
        const hashed = await hashAdminPin(val);
        if (hashed && hashed === storedHash) {
          failedPinAttempts = 0;
          setAdminMode(true);
          showToast('Mode Admin sans restriction activé.');
          rerender();
          return;
        }
      } else if (val === DEFAULT_LOCAL_ADMIN_PIN) {
        failedPinAttempts = 0;
        setAdminMode(true);
        showToast('Mode Admin sans restriction activé (PIN par défaut).');
        rerender();
        return;
      }

      failedPinAttempts += 1;
      if (failedPinAttempts >= MAX_PIN_ATTEMPTS) {
        pinLockedUntil = Date.now() + LOCKOUT_MS;
        failedPinAttempts = 0;
        showToast('Trop de tentatives échouées. Verrouillé pendant 30 s.');
      } else {
        showToast(`Code PIN incorrect (${MAX_PIN_ATTEMPTS - failedPinAttempts} essai(s) restant(s)).`);
      }
      if (input) {
        input.value = '';
        input.focus();
      }
    });
    return;
  }

  const cloudStatsEl = container.querySelector('#admin-cloud-stats-text');
  if (cloudStatsEl) {
    fetchCloudAdminStats()
      .then((stats) => {
        if (!stats) {
          cloudStatsEl.textContent = 'Mode hors ligne (synchronisation automatique dès retour réseau).';
          return;
        }
        cloudStatsEl.textContent = `Base connectée · ${stats.featuredCount} carte(s) À la une · ${stats.assignmentsCount} devoir(s) prof · ${stats.submissionsCount} copie(s) élève${stats.userEmail ? ` · Compte : ${stats.userEmail}` : ''}`;
      })
      .catch(() => {
        cloudStatsEl.textContent = 'Mode hors ligne.';
      });
  }

  container.querySelector('#admin-dash-unlock-toggle')?.addEventListener('click', () => {
    const next = !isAdminUnlockAll();
    setAdminUnlockAll(next);
    showToast(next ? 'Tout débloquer : ON (corrigés et quotas ouverts).' : 'Tout débloquer : OFF (vue élève standard).');
    rerender();
  });

  container.querySelector('#admin-change-pin-btn')?.addEventListener('click', () => {
    const f = container.querySelector('#admin-change-pin-form');
    if (f) f.hidden = !f.hidden;
  });

  container.querySelector('#admin-change-pin-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const inp = container.querySelector('#admin-new-pin-input');
    const newPin = (inp?.value || '').trim();
    if (newPin.length < 4) {
      showToast('Le nouveau PIN doit contenir au moins 4 caractères.');
      return;
    }
    const hashed = await hashAdminPin(newPin);
    saveStoredPinHash(hashed);
    if (inp) inp.value = '';
    const f = container.querySelector('#admin-change-pin-form');
    if (f) f.hidden = true;
    showToast('Nouveau code PIN Admin enregistré sur ce navigateur.');
  });

  container.querySelector('#admin-logout-btn')?.addEventListener('click', () => {
    setAdminMode(false);
    showToast('Mode Admin quitté.');
    rerender();
  });

  container.querySelectorAll('[data-admin-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAdminTab = btn.dataset.adminTab;
      rerender();
    });
  });

  container.querySelector('#admin-reset-btn')?.addEventListener('click', () => {
    store.resetDemoData();
    editingLessonId = '';
    showToast('Catalogue de démonstration réinitialisé.');
    rerender();
  });

  const lessonForm = container.querySelector('#admin-lesson-form');
  lessonForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(lessonForm);
    const existingId = String(fd.get('id') || '').trim();
    const existing = existingId ? store.getLessonById(existingId) : null;
    const title = String(fd.get('title') || '').trim();
    const body = String(fd.get('body') || '').trim();
    const retenir = String(fd.get('retenir') || '').trim();

    const newId = existingId || `demo-${Date.now().toString(36)}`;

    const lessonObj = {
      ...(existing || {}),
      id: newId,
      isDemo: true,
      classId: String(fd.get('classId')),
      subjectId: String(fd.get('subjectId')),
      categoryId: String(fd.get('categoryId')),
      chapter: String(fd.get('chapter') || 'Chapitre personnalisé').trim(),
      duration: String(fd.get('duration') || '25 min').trim(),
      title,
      description: String(fd.get('description') || '').trim(),
      offlineReady: true,
      objectives: existing?.objectives || [`Comprendre les points clés de « ${title} ».`],
      prerequisites: existing?.prerequisites || ['Notions de base du chapitre précédent.'],
      sections: [
        {
          id: 'sec-admin-1',
          title: '1. Explication de la leçon',
          paragraphs: body.split(/\n\s*\n/).filter(Boolean),
          callouts: retenir
            ? [{ type: 'retenir', title: 'À retenir', body: retenir }]
            : existing?.sections?.[0]?.callouts || []
        },
        ...(existing?.sections?.slice(1) || [])
      ],
      quiz: existing?.quiz || [],
      exercises: existing?.exercises || [],
      memo: retenir ? [retenir] : existing?.memo || [],
      lexicon: existing?.lexicon || []
    };

    store.upsertLesson(lessonObj);
    editingLessonId = '';
    showToast(existing ? 'Leçon mise à jour.' : 'Nouvelle leçon ajoutée au catalogue !');
    rerender();
  });

  container.querySelector('#cancel-edit-lesson')?.addEventListener('click', () => {
    editingLessonId = '';
    rerender();
  });

  container.querySelectorAll('.edit-lesson-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      editingLessonId = btn.dataset.id;
      rerender();
    });
  });

  container.querySelectorAll('.delete-lesson-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.deleteLesson(btn.dataset.id);
      if (editingLessonId === btn.dataset.id) editingLessonId = '';
      showToast('Document supprimé.');
      rerender();
    });
  });

  const quizForm = container.querySelector('#admin-quiz-form');
  quizForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(quizForm);
    const lesson = store.getLessonById(String(fd.get('lessonId')));
    if (!lesson) return;
    const updatedQuiz = [
      ...(lesson.quiz || []),
      {
        id: `q-${Date.now().toString(36)}`,
        question: String(fd.get('question')).trim(),
        options: [
          String(fd.get('opt0')).trim(),
          String(fd.get('opt1')).trim(),
          String(fd.get('opt2')).trim()
        ],
        correctIndex: Number(fd.get('correctIndex')),
        explanation: String(fd.get('explanation')).trim()
      }
    ];
    store.upsertLesson({ ...lesson, quiz: updatedQuiz });
    showToast('Question ajoutée au quiz de la leçon !');
    quizForm.reset();
  });

  const featForm = container.querySelector('#admin-featured-form');
  featForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(featForm);
    const lessonId = String(fd.get('lessonId'));
    const lesson = store.getLessonById(lessonId);
    const payload = {
      id: `feat-${Date.now().toString(36)}`,
      classId: lesson?.classId || '3eme',
      tag: String(fd.get('tag')).trim(),
      title: String(fd.get('title')).trim(),
      description: String(fd.get('description')).trim(),
      image: './assets/images/exam-prep.jpg',
      imageAlt: 'Illustration de révision scolaire DaradjiSN',
      lessonId
    };
    store.upsertFeatured(payload);
    saveCloudFeaturedItem(payload).catch(() => null);
    showToast('Ajouté à « À la une » (local + Supabase) !');
    rerender();
  });

  container.querySelectorAll('.delete-feat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.deleteFeatured(btn.dataset.id);
      showToast('Retiré de « À la une ».');
      rerender();
    });
  });

  const clsSelect = container.querySelector('#cls-select');
  clsSelect?.addEventListener('change', () => {
    const cls = store.getClassById(clsSelect.value);
    if (!cls) return;
    container.querySelector('#cls-badge').value = cls.badge;
    container.querySelector('#cls-desc').value = cls.description;
  });

  const clsForm = container.querySelector('#admin-class-form');
  clsForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(clsForm);
    store.upsertClass({
      id: String(fd.get('id')),
      badge: String(fd.get('badge')).trim(),
      description: String(fd.get('description')).trim()
    });
    showToast('Classe mise à jour.');
  });

  const subjForm = container.querySelector('#admin-subject-form');
  subjForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(subjForm);
    const name = String(fd.get('name')).trim();
    const id = name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-');

    store.upsertSubject({
      id,
      name,
      iconKey: String(fd.get('iconKey') || 'book'),
      color: 'violet',
      summary: String(fd.get('summary')).trim()
    });
    ['3eme', 'terminale'].forEach((cid) => {
      const cls = store.getClassById(cid);
      if (cls && !cls.subjects.includes(id)) {
        store.upsertClass({ id: cid, subjects: [...cls.subjects, id] });
      }
    });
    showToast(`Matière « ${name} » enregistrée !`);
    subjForm.reset();
  });
}
