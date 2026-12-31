import { renderBreadcrumb } from '../components/breadcrumb.js';
import { showToast } from '../components/toast.js';
import { escapeHtml } from '../utils/dom.js';
import {
  isCloudAdmin,
  getCurrentUser,
  fetchAdminUsers,
  fetchAdminUser,
  fetchAdminPayments,
  fetchAdminOverview,
  fetchAdminReports,
  fetchAdminAssistant,
  fetchAdminAudit,
  fetchAdminPromoCodes,
  createAdminPromoCode,
  updateAdminPromoCode,
  fetchAdminSettings,
  saveAdminSettings,
  setAdminAssistantEnabled,
  updateAdminReport,
  downloadAdminPaymentsCsv,
  setAdminUserStatus,
  setAdminUserRole,
  fetchAdminSubscriptions,
  fetchAdminPricing,
  updateAdminPricing,
  updateAdminSeason,
  updateAdminSubscription,
  reconcileAdminSubscription,
  fetchAdminEmailQueue,
  fetchAdminAnnouncements,
  saveAdminAnnouncement,
  retryAdminEmail,
  adminErrorMessage,
  fetchCloudAdminStats,
  saveCloudFeaturedItem
} from '../lib/cloud.js';
import { openAuthModal } from '../components/authModal.js';
import { renderOverviewPanel } from './adminOverview.js';
import { ADMIN_SECTIONS, sectionOfTab, normalizeTab, defaultTabOf } from '../lib/adminSections.js';
import { trapTabKey } from '../lib/focusTrap.js';
import { computeCatalogStats } from '../lib/catalogStats.js';
import { INITIAL_LESSONS } from '../data/lessons.js';
import { ANNALES_PAPERS } from '../data/annales.js';
import { INITIAL_CLASSES, INITIAL_SUBJECTS } from '../data/curriculum.js';

// Après un changement de section ou de rubrique la vue est redessinée : on rend le focus au bouton choisi.
// Panneau « Aperçu élève » : replié sur mobile (il occupait la moitié du premier écran),
// ouvert sur grand écran ; le choix de l'admin est gardé d'un rendu à l'autre.
let adminToolsOpen = null;
function isAdminToolsOpen() {
  if (adminToolsOpen === null) adminToolsOpen = typeof window !== 'undefined' && window.matchMedia?.('(min-width: 900px)').matches === true;
  return adminToolsOpen;
}

let pendingAdminFocus = null;
let activeAdminTab = 'overview';
let editingLessonId = '';

// Onglets servis par izikit (données en ligne, pas dans le store local).
const REMOTE_TABS = new Set(['overview', 'catalog', 'reports', 'students', 'passes', 'payments', 'pricing', 'assistant', 'announcements', 'emails', 'audit', 'settings', 'promos']);
let adminUserQuery = '';
let adminUserFilters = { classId: '', series: '', pass: '', since: '', status: '' };
const CLASS_FILTERS = [['6eme', '6ème'], ['5eme', '5ème'], ['4eme', '4ème'], ['3eme', '3ème'], ['seconde', 'Seconde'], ['premiere', 'Première'], ['terminale', 'Terminale']];
const PASS_STATE_FILTERS = [['active', 'Pass actif'], ['free', 'Gratuit'], ['expired', 'Expiré']];
const SINCE_FILTERS = [['7', '7 derniers jours'], ['30', '30 derniers jours']];
let adminOverviewPeriod = '30d';
let adminPassStatus = '';
let adminEmailStatus = '';
let adminAuditFilters = { action: '', days: '' };
let adminEmailCounts = null;
let adminAnnouncements = [];
let adminAnnouncementEditing = null;
let adminPayFilters = { status: '', plan: '', days: '' };
let adminPayKpis = null;
let adminCatalogFilter = { classId: '', subjectId: '' };
let adminReportStatus = '';
let adminReportOpenCount = null;
const REPORT_STATUS_LABELS = { NEW: 'Nouveau', IN_PROGRESS: 'En cours', FIXED: 'Corrigé' };
const REPORT_PRIORITY_LABELS = { LOW: 'Basse', NORMAL: 'Normale', HIGH: 'Haute' };
const REPORT_KIND_LABELS = { lesson: 'Leçon', td: 'TD', annale: 'Annale', quiz: 'Quiz', other: 'Autre' };
const PAY_STATUS_FILTERS = [['PAID', 'Payé'], ['PENDING', 'En attente'], ['FAILED', 'Échoué'], ['CANCELED', 'Annulé ou remboursé']];
const PAY_PLAN_FILTERS = [['MONTHLY', 'Mensuel'], ['QUARTERLY', 'Trimestriel'], ['ANNUAL', 'Annuel']];
const PAY_DAYS_FILTERS = [['7', '7 derniers jours'], ['30', '30 derniers jours'], ['90', '90 derniers jours']];
const PROVIDER_LABELS = { moneriz: 'Moneriz', moneroo: 'Moneroo' };
let remoteItems = [];
let remoteCursor = null;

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

const ADMIN_UNLOCK_ALL_KEY = 'daraji_admin_unlock_all_v1';

let memoryUnlockAllFlag = true;

// Nettoyage des anciennes clés du mode Admin par code PIN (retiré) :
// l'accès dépend désormais du rôle du compte, vérifié par izikit.
try {
  if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem('daraji_admin_session_v2');
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem('daraji_admin_pin_hash_v1');
    localStorage.removeItem('daraji_is_admin');
  }
} catch {
  // ignore
}

export function isAdminMode() {
  return isCloudAdmin();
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

export function renderAdminView(store) {
  if (!isAdminMode()) {
    const signedIn = Boolean(getCurrentUser());
    return `
      <div class="container">
        ${renderBreadcrumb([{ label: 'Accueil', href: '#/' }, { label: 'Administration' }])}
        <section class="section" style="padding-top:1.5rem;">
          <article class="card stack-md" id="admin-denied-card" style="max-width:440px;margin:0 auto;">
            <h1 style="margin:0;">Réservé aux administrateurs</h1>
            <p class="muted" style="font-size:0.92rem;margin:0;">
              ${signedIn
                ? 'Ton compte n’a pas les droits d’administration. Si tu penses que c’est une erreur, contacte l’équipe DaradjiSN.'
                : 'Connecte-toi avec un compte administrateur pour accéder à cet espace.'}
            </p>
            <div class="cluster">
              ${signedIn ? '' : '<button type="button" id="admin-login-btn" class="btn btn-primary">Se connecter</button>'}
              <a href="#/" class="btn btn-outline btn-sm">Retour à l’accueil</a>
            </div>
          </article>
        </section>
      </div>
    `;
  }

  activeAdminTab = normalizeTab(activeAdminTab);
  const section = ADMIN_SECTIONS.find((x) => x.id === sectionOfTab(activeAdminTab)) || ADMIN_SECTIONS[0];
  const state = store.getState();
  const categories = store.getCategories();
  const editingLesson = editingLessonId ? store.getLessonById(editingLessonId) : null;

  return `
    <div class="container">
      ${renderBreadcrumb([{ label: 'Accueil', href: '#/' }, { label: 'Administration' }, { label: section.label }])}

      <section class="section adm-section">
        <div class="adm-shell">
          <nav class="adm-nav" aria-label="Sections d'administration">
            ${ADMIN_SECTIONS.map(
              (item) => `<button type="button" class="adm-nav-btn ${item.id === section.id ? 'is-active' : ''}" data-admin-section="${item.id}" ${item.id === section.id ? 'aria-current="page"' : ''}>${escapeHtml(item.label)}</button>`
            ).join('')}
          </nav>
          <div class="adm-main">
            <header class="adm-head">
              <div>
                <h1>${escapeHtml(section.label)}</h1>
                <p class="muted">${escapeHtml(section.subtitle)}</p>
              </div>
            </header>
            <details class="adm-tools" ${isAdminToolsOpen() ? 'open' : ''}>
              <summary>Aperçu élève</summary>
              <div class="cluster">
                <button type="button" id="admin-dash-unlock-toggle" class="btn ${isAdminUnlockAll() ? 'btn-primary' : 'btn-outline'} btn-sm" aria-describedby="admin-unlock-help">
                  Tout débloquer : ${isAdminUnlockAll() ? 'ON' : 'OFF'}
                </button>
                <button type="button" id="admin-reset-btn" class="btn btn-danger btn-sm">Réinitialiser l’aperçu</button>
              </div>
              <p class="muted adm-help" id="admin-unlock-help">« Tout débloquer » ouvre, dans ce navigateur seulement, tous les corrigés de TD, les annales de dissertation et les quotas IA (aperçu élève).</p>
            </details>

            <div class="adm-statsbar" id="admin-cloud-stats-bar">
              <span class="badge badge-violet">Base en ligne</span>
              <span class="muted" id="admin-cloud-stats-text">Chargement des statistiques...</span>
            </div>

            ${
              section.tabs.length > 1
                ? `<nav class="adm-subtabs" aria-label="Rubriques de ${escapeHtml(section.label)}">
              ${section.tabs.map((t) => `<button type="button" class="adm-subtab ${t.tab === activeAdminTab ? 'is-active' : ''}" ${t.tab === activeAdminTab ? 'aria-current="page"' : ''} data-admin-tab="${t.tab}">${escapeHtml(t.label)}</button>`).join('')}
            </nav>`
                : ''
            }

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
        ${REMOTE_TABS.has(activeAdminTab) ? renderRemoteTabShell() : ''}
          </div>
        </div>
      </section>
    </div>
  `;
}

function formatAdminDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
}

function displayName(u) {
  const full = [u?.firstName, u?.lastName].filter(Boolean).join(' ').trim();
  return full || u?.name || '—';
}

const USER_STATUS_LABELS = { ACTIVE: 'Actif', SUSPENDED: 'Suspendu' };
const PASS_STATUS_LABELS = { PENDING: 'En attente', ACTIVE: 'Actif', CANCELED: 'Annulé', EXPIRED: 'Expiré', FAILED: 'Échoué' };
const RECONCILE_MESSAGES = {
  activated: 'Paiement confirmé chez Moneriz : Pass activé.',
  open: 'Le paiement n’a pas encore été effectué chez Moneriz.',
  processing: 'Paiement en cours de confirmation chez Moneriz. Réessaie dans quelques minutes.',
  closed: 'La session de paiement est fermée (expirée, annulée ou échouée).',
  invalid: 'La session ne correspond pas à ce Pass : rien n’a été activé.',
  unknown: 'Moneriz ne répond pas. Réessaie dans un instant.'
};
const MIN_MANUAL_REASON = 10;
const EMAIL_STATUS_LABELS = { PENDING: 'En attente', SENT: 'Envoyé', FAILED: 'Échec', DEAD: 'Abandonné' };
const ROLE_LABELS = { USER: 'Élève', ADMIN: 'Admin', SUPERADMIN: 'Super-admin' };

function filterSelect(key, label, options) {
  return `<label>${label}
    <select class="select" data-user-filter="${key}" style="max-width:170px;">
      <option value="">Tous</option>
      ${options.map(([value, text]) => `<option value="${value}" ${adminUserFilters[key] === value ? 'selected' : ''}>${text}</option>`).join('')}
    </select></label>`;
}

function passStateCell(u) {
  if (u.status === 'SUSPENDED') return '<span class="badge badge-coral">Suspendu</span>';
  if (u.passState === 'active') return `<span class="badge badge-success">Pass actif</span><br><span class="muted" style="font-size:0.8rem;">jusqu’au ${formatAdminDate(u.passUntil)}</span>`;
  if (u.passState === 'expired') return '<span class="badge badge-indigo">Expiré</span>';
  return '<span class="badge">Gratuit</span>';
}

function renderStudentFiche(data) {
  const { user, profile, activity, payments } = data;
  const a = activity || {};
  const line = (label, value) => `<li><strong>${escapeHtml(label)}</strong> : ${escapeHtml(String(value ?? '—'))}</li>`;
  const pays = (payments || []).length
    ? `<table class="data-table"><thead><tr><th>Formule</th><th>Montant</th><th>Statut</th><th>Date</th></tr></thead><tbody>${payments
        .map((p) => `<tr><td>${escapeHtml(p.plan || '—')}</td><td>${Number(p.amountFcfa || 0).toLocaleString('fr-FR')} F</td><td>${escapeHtml(PASS_STATUS_LABELS[p.status] || p.status)}${p.paid ? '' : ' (hors paiement)'}</td><td>${formatAdminDate(p.createdAt)}</td></tr>`)
        .join('')}</tbody></table>`
    : '<p class="muted">Aucun paiement.</p>';
  return `<div class="stack-sm">
    <div class="cluster" style="justify-content:flex-end;"><button type="button" class="btn btn-outline btn-sm" data-fiche-close>Fermer</button></div>
    <h3 id="admin-fiche-title" style="margin:0;">${escapeHtml(displayName(user))}</h3>
    <p class="muted" style="margin:0;">${escapeHtml(user.email || '')}</p>
    <ul style="list-style:none;padding:0;margin:0;" class="stack-sm">
      ${line('Classe', profile?.classId)}${line('Série', profile?.seriesLabel)}${line('École', profile?.school || '—')}${line('Objectif', profile?.examGoal || '—')}${line('XP', profile?.xp ?? 0)}
    </ul>
    <h4 style="margin:0.5rem 0 0;">Activité</h4>
    <ul style="list-style:none;padding:0;margin:0;" class="stack-sm">
      ${line('Leçons terminées', a.lessonsCompleted ?? 0)}${line('TD commencés', a.tdStarted ?? 0)}${line('Exercices de TD faits', a.tdExercisesDone ?? 0)}${line('Annales débloquées', a.annalesUnlocked ?? 0)}${line('Examens blancs', a.mockExams ?? 0)}${line('Messages à l’assistant (30 jours)', a.aiMessages30d ?? 0)}
    </ul>
    <h4 style="margin:0.5rem 0 0;">Paiements</h4>
    <div class="table-wrap">${pays}</div>
    <div class="cluster"><button type="button" class="btn btn-outline btn-sm" data-fiche-close>Fermer</button></div>
  </div>`;
}

async function openStudentFiche(container, id) {
  container.querySelector('#admin-fiche')?.remove();
  const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const overlay = document.createElement('div');
  overlay.id = 'admin-fiche';
  overlay.className = 'adm-drawer-overlay';
  overlay.innerHTML =
    '<aside class="adm-drawer" role="dialog" aria-modal="true" aria-labelledby="admin-fiche-title" tabindex="-1" id="admin-fiche-body"><p class="muted" id="admin-fiche-title">Chargement...</p></aside>';
  const close = () => {
    overlay.remove();
    if (opener && opener.isConnected) opener.focus();
  };
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || (e.target instanceof Element && e.target.closest('[data-fiche-close]'))) close();
  });
  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    else {
      const drawer = overlay.querySelector('#admin-fiche-body');
      if (drawer) trapTabKey(drawer, e);
    }
  });
  container.appendChild(overlay);
  overlay.querySelector('#admin-fiche-body')?.focus();
  const res = await fetchAdminUser(id);
  const body = overlay.querySelector('#admin-fiche-body');
  if (!body) return;
  body.innerHTML = res.ok
    ? renderStudentFiche(res.data)
    : `<p class="muted">${escapeHtml(adminErrorMessage(res))}</p><button type="button" class="btn btn-outline btn-sm" data-fiche-close>Fermer</button>`;
  body.querySelector('[data-fiche-close]')?.focus();
}

function renderRemoteTabShell() {
  let toolbar = '';
  if (activeAdminTab === 'students') {
    toolbar = `
      <form id="admin-users-search" class="cluster" role="search" style="margin-bottom:0.75rem;">
        <input id="admin-users-q" class="input" type="search" placeholder="Rechercher par email ou nom..." value="${escapeHtml(adminUserQuery)}" style="flex:1;min-width:200px;" />
        <button type="submit" class="btn btn-primary btn-sm">Rechercher</button>
      </form>
      <div class="cluster" id="admin-users-filters" style="margin-bottom:0.75rem;">
        ${filterSelect('classId', 'Classe', CLASS_FILTERS)}
        <label>Série <input class="input" data-user-filter="series" type="text" maxlength="100" placeholder="ex. Terminale S2" value="${escapeHtml(adminUserFilters.series)}" style="max-width:160px;" /></label>
        ${filterSelect('pass', 'Pass', PASS_STATE_FILTERS)}
        ${filterSelect('status', 'Compte', [['SUSPENDED', 'Suspendu'], ['ACTIVE', 'Actif']])}
        ${filterSelect('since', 'Inscription', SINCE_FILTERS)}
      </div>`;
  } else if (activeAdminTab === 'catalog') {
    const subjects = INITIAL_SUBJECTS.filter((sub) => !adminCatalogFilter.classId || (INITIAL_CLASSES.find((c) => c.id === adminCatalogFilter.classId)?.subjects || []).includes(sub.id));
    toolbar = `
      <div class="cluster" style="margin-bottom:0.75rem;">
        <label>Classe
          <select class="select" id="admin-catalog-class" style="max-width:190px;">
            <option value="">Toutes</option>
            ${INITIAL_CLASSES.map((c) => `<option value="${escapeHtml(c.id)}" ${adminCatalogFilter.classId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
          </select></label>
        <label>Matière
          <select class="select" id="admin-catalog-subject" style="max-width:220px;">
            <option value="">Toutes</option>
            ${subjects.map((sub) => `<option value="${escapeHtml(sub.id)}" ${adminCatalogFilter.subjectId === sub.id ? 'selected' : ''}>${escapeHtml(sub.name)}</option>`).join('')}
          </select></label>
      </div>`;
  } else if (activeAdminTab === 'reports') {
    toolbar = `
      <div class="cluster" style="margin-bottom:0.75rem;">
        <label for="admin-report-status">Statut</label>
        <select id="admin-report-status" class="select" style="max-width:220px;">
          <option value="">Tous</option>
          ${Object.entries(REPORT_STATUS_LABELS).map(([value, label]) => `<option value="${value}" ${adminReportStatus === value ? 'selected' : ''}>${label}</option>`).join('')}
        </select>
      </div>`;
  } else if (activeAdminTab === 'payments') {
    const canExport = getCurrentUser()?.role === 'SUPERADMIN';
    const sel = (key, label, options) => `<label>${label}
      <select class="select" data-pay-filter="${key}" style="max-width:190px;">
        <option value="">Tous</option>
        ${options.map(([value, text]) => `<option value="${value}" ${adminPayFilters[key] === value ? 'selected' : ''}>${text}</option>`).join('')}
      </select></label>`;
    toolbar = `
      <div class="cluster" style="margin-bottom:0.75rem;">
        ${sel('status', 'Statut', PAY_STATUS_FILTERS)}${sel('plan', 'Formule', PAY_PLAN_FILTERS)}${sel('days', 'Période', PAY_DAYS_FILTERS)}
        ${canExport ? '<button type="button" class="btn btn-outline btn-sm" id="admin-pay-export">Exporter en CSV</button>' : ''}
      </div>`;
  } else if (activeAdminTab === 'audit') {
    toolbar = `
      <div class="cluster" style="margin-bottom:0.75rem;">
        <label>Action
          <select class="select" data-audit-filter="action" style="max-width:260px;">
            <option value="">Toutes</option>
            ${Object.entries(AUDIT_ACTION_LABELS).map(([value, label]) => `<option value="${value}" ${adminAuditFilters.action === value ? 'selected' : ''}>${label}</option>`).join('')}
          </select></label>
        <label>Période
          <select class="select" data-audit-filter="days" style="max-width:190px;">
            ${[['', 'Tout'], ['1', '24 heures'], ['7', '7 jours'], ['30', '30 jours']].map(([value, label]) => `<option value="${value}" ${adminAuditFilters.days === value ? 'selected' : ''}>${label}</option>`).join('')}
          </select></label>
      </div>`;
  } else if (activeAdminTab === 'emails') {
    toolbar = `
      <div class="cluster" style="margin-bottom:0.75rem;">
        <label for="admin-email-status">Statut</label>
        <select id="admin-email-status" class="select" style="max-width:220px;">
          <option value="">Tous</option>
          ${Object.entries(EMAIL_STATUS_LABELS).map(([value, label]) => `<option value="${value}" ${adminEmailStatus === value ? 'selected' : ''}>${label}</option>`).join('')}
        </select>
      </div>`;
  } else if (activeAdminTab === 'passes') {
    toolbar = `
      <div class="cluster" style="margin-bottom:0.75rem;">
        <label for="admin-pass-status">Statut</label>
        <select id="admin-pass-status" class="select" style="max-width:220px;">
          <option value="">Tous</option>
          ${Object.entries(PASS_STATUS_LABELS)
            .map(([value, label]) => `<option value="${value}" ${adminPassStatus === value ? 'selected' : ''}>${label}</option>`)
            .join('')}
        </select>
      </div>`;
  }
  if (activeAdminTab === 'overview') {
    return '<div class="sr-only" role="status" id="admin-live"></div><div id="admin-remote-panel"><p class="muted">Chargement...</p></div>';
  }
  return `
    <div class="card stack-sm" id="admin-remote-card">
      ${toolbar}
      <div class="sr-only" role="status" id="admin-live"></div>
      <div id="admin-remote-panel"><p class="muted">Chargement...</p></div>
    </div>`;
}

const AUDIT_ACTION_LABELS = {
  'user.role_change': 'Changement de rôle',
  'user.suspend': 'Compte suspendu',
  'user.restore': 'Compte réactivé',
  'subscription.manual_activate': 'Pass activé à la main',
  'subscription.reconcile': 'Paiement rapproché',
  'pricing.update': 'Tarif modifié',
  'payments.export': 'Export des paiements',
  'assistant.toggle': 'Assistant suspendu / rétabli',
  'report.update': 'Signalement traité',
  'announcement.create': 'Annonce créée',
  'announcement.update': 'Annonce modifiée',
  'email.retry': 'Email relancé',
  'settings.update': 'Paramètres modifiés',
  'promo.create': 'Code promo créé',
  'promo.update': 'Code promo modifié',
  'withdrawal.cancel': 'Retrait annulé'
};

function renderAuditPanel(items) {
  if (!items.length) return '<p class="muted">Aucune action enregistrée pour ce filtre.</p>';
  const rows = items
    .map((a) => {
      const target = [a.targetType, a.targetId ? String(a.targetId).slice(0, 12) : ''].filter(Boolean).join(' · ');
      const meta = a.metadata && Object.keys(a.metadata).length ? JSON.stringify(a.metadata, null, 2) : '';
      return `<tr>
        <td>${formatAdminDate(a.createdAt)}</td>
        <td>${escapeHtml(a.actorEmail || 'Compte supprimé')}</td>
        <td><strong>${escapeHtml(AUDIT_ACTION_LABELS[a.action] || a.action)}</strong><br><span class="muted" style="font-size:0.8rem;">${escapeHtml(a.action)}</span></td>
        <td>${escapeHtml(target || '—')}</td>
        <td>${meta ? `<details><summary>Voir</summary><pre style="white-space:pre-wrap;font-size:0.78rem;max-width:340px;overflow:auto;">${escapeHtml(meta)}</pre></details>` : '—'}</td>
      </tr>`;
    })
    .join('');
  return `<div class="table-wrap"><table class="data-table"><thead><tr><th>Date</th><th>Administrateur</th><th>Action</th><th>Cible</th><th>Détail</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p class="muted" style="font-size:0.85rem;">Lecture seule. Le journal conserve les actions faites depuis l’administration ; il n’a pas de bouton de suppression.</p>`;
}

const PROMO_KIND_LABELS = { PERCENT: 'Pourcentage', FIXED: 'Montant fixe' };

function promoState(c) {
  if (!c.isActive) return ['Désactivé', 'badge-coral'];
  if (c.endsAt && new Date(c.endsAt).getTime() <= Date.now()) return ['Expiré', 'badge-coral'];
  if (c.maxUses !== null && c.uses >= c.maxUses) return ['Épuisé', 'badge-coral'];
  return ['Actif', 'badge-success'];
}

function renderPromoPanel(data) {
  const items = Array.isArray(data.items) ? data.items : [];
  const fmt = (n) => Number(n).toLocaleString('fr-FR');
  const form = data.canEdit
    ? `<form id="admin-promo-form" class="stack-sm card" style="padding:1rem;margin-bottom:1rem;" novalidate>
        <strong>Nouveau code promo</strong>
        <div class="cluster">
          <label>Code (3 à 24 : lettres, chiffres, - _)<input class="input" name="code" maxlength="24" required style="text-transform:uppercase;"></label>
          <label>Type<select class="select" name="kind"><option value="PERCENT">Pourcentage (1 à 90)</option><option value="FIXED">Montant fixe en F (100 à 100 000)</option></select></label>
          <label>Valeur<input class="input" type="number" name="value" min="1" step="1" required style="max-width:120px;"></label>
        </div>
        <div class="cluster">
          <label>Utilisations max. (facultatif)<input class="input" type="number" name="maxUses" min="1" step="1" style="max-width:160px;"></label>
          <label>Fin (facultatif)<input class="input" type="datetime-local" name="endsAt"></label>
        </div>
        <div class="cluster"><button type="submit" class="btn btn-primary btn-sm">Créer le code</button></div>
        <p class="muted" style="margin:0;font-size:0.85rem;">Le code, le type et la valeur ne se modifient plus ensuite : crée un nouveau code si besoin. Le prix payé ne descend jamais sous 100 F.</p>
      </form>`
    : '<p class="muted" style="font-size:0.85rem;">Seul un super-administrateur peut créer ou modifier un code promo.</p>';
  const rows = items
    .map((c) => {
      const [label, tone] = promoState(c);
      const value = c.kind === 'PERCENT' ? `${c.value} %` : `${fmt(c.value)} F`;
      return `<tr>
        <td><strong>${escapeHtml(c.code)}</strong></td>
        <td>${escapeHtml(PROMO_KIND_LABELS[c.kind] || c.kind)} · ${value}</td>
        <td>${c.uses}${c.maxUses !== null ? ` / ${c.maxUses}` : ''}</td>
        <td>${fmt(c.discountFcfa)} F</td>
        <td>${c.endsAt ? formatAdminDate(c.endsAt) : '—'}</td>
        <td><span class="badge ${tone}">${label}</span></td>
        <td>${data.canEdit ? `<button type="button" class="btn btn-outline btn-sm" data-promo-toggle="${escapeHtml(c.id)}">${c.isActive ? 'Désactiver' : 'Activer'}</button>` : ''}</td>
      </tr>`;
    })
    .join('');
  const table = items.length
    ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Code</th><th>Réduction</th><th>Utilisations</th><th>Réduction accordée</th><th>Fin</th><th>État</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`
    : '<p class="muted">Aucun code promo.</p>';
  return `${form}${table}<p class="muted" style="font-size:0.85rem;">Une utilisation = un Pass payé avec le code (les paiements annulés ou remboursés libèrent la place). Les paiements en cours d’autres élèves, ouverts depuis moins de 30 minutes, réservent une place. Les revenus de l’onglet Paiements sont les montants réellement payés, réductions déduites.</p>`;
}

function renderSettingsPanel(data) {
  const ro = data.canEdit ? '' : 'disabled';
  return `<form id="admin-settings-form" class="stack-sm" novalidate ${data.maintenance ? 'data-was-maintenance="1"' : ''}>
    <label class="cluster" style="align-items:center;"><input type="checkbox" name="maintenance" ${data.maintenance ? 'checked' : ''} ${ro}> <strong>Mode maintenance</strong></label>
    <p class="muted" style="margin:0;font-size:0.85rem;">Quand il est activé, les élèves voient un écran d’attente sur DaradjiSN. Les administrateurs gardent l’accès. Il masque l’interface, il ne coupe pas le serveur.</p>
    <label>Email de support<input class="input" type="email" name="supportEmail" maxlength="120" value="${escapeHtml(data.supportEmail || '')}" ${ro}></label>
    <label>Lien des conditions d’utilisation (#/… ou https://…)<input class="input" name="cguUrl" maxlength="300" value="${escapeHtml(data.cguUrl || '')}" ${ro}></label>
    <label>Lien de la politique de confidentialité (#/… ou https://…)<input class="input" name="privacyUrl" maxlength="300" value="${escapeHtml(data.privacyUrl || '')}" ${ro}></label>
    ${data.canEdit ? '<div class="cluster"><button type="submit" class="btn btn-primary btn-sm">Enregistrer</button></div>' : '<p class="muted" style="font-size:0.85rem;">Seul un super-administrateur peut modifier les paramètres.</p>'}
    <p class="muted" style="font-size:0.85rem;">Un champ laissé vide n’affiche rien sur DaradjiSN. Chaque modification est enregistrée dans l’onglet Audit.</p>
  </form>`;
}

function renderUsersTable(items) {
  const me = getCurrentUser();
  const canChangeRole = me?.role === 'SUPERADMIN';
  if (!items.length) return '<p class="muted">Aucun compte trouvé.</p>';
  const rows = items
    .map((u) => {
      const isMe = me?.id === u.id;
      const nextStatus = u.status === 'SUSPENDED' ? 'ACTIVE' : 'SUSPENDED';
      const statusBtn = isMe
        ? '<span class="muted">C’est toi</span>'
        : `<button type="button" class="btn btn-outline btn-sm" data-user-status="${escapeHtml(nextStatus)}" data-user-id="${escapeHtml(u.id)}">${nextStatus === 'SUSPENDED' ? 'Suspendre' : 'Réactiver'}</button>`;
      const roleCell =
        canChangeRole && !isMe
          ? `<select class="select" data-user-role data-user-id="${escapeHtml(u.id)}" aria-label="Rôle de ${escapeHtml(u.email)}">
              ${Object.entries(ROLE_LABELS)
                .map(([value, label]) => `<option value="${value}" ${u.role === value ? 'selected' : ''}>${label}</option>`)
                .join('')}
            </select>`
          : escapeHtml(ROLE_LABELS[u.role] || u.role || '—');
      return `<tr>
        <td>${escapeHtml(displayName(u))}</td>
        <td>${escapeHtml(u.email || '—')}</td>
        <td>${escapeHtml(u.classId || '—')}</td>
        <td>${escapeHtml(u.seriesLabel || '—')}</td>
        <td>${roleCell}</td>
        <td>${passStateCell(u)}</td>
        <td>${formatAdminDate(u.createdAt)}</td>
        <td><button type="button" class="btn btn-outline btn-sm" data-user-fiche="${escapeHtml(u.id)}">Fiche</button> ${statusBtn}</td>
      </tr>`;
    })
    .join('');
  return `<div class="table-wrap"><table class="data-table">
    <thead><tr><th>Nom</th><th>Email</th><th>Classe</th><th>Série</th><th>Rôle</th><th>Statut</th><th>Inscrit le</th><th>Actions</th></tr></thead>
    <tbody>${rows}</tbody></table></div>`;
}

function formatFcfa(n) {
  return `${Number(n || 0).toLocaleString('fr-FR')} F`;
}

function renderPaymentsPanel(items) {
  const k = adminPayKpis;
  const kpi = (label, value, hint = '') =>
    `<div class="card" style="flex:1;min-width:150px;"><div class="muted" style="font-size:0.8rem;">${label}</div><strong style="font-size:1.25rem;">${value}</strong>${hint ? `<div class="muted" style="font-size:0.75rem;">${hint}</div>` : ''}</div>`;
  const cards = k
    ? `<div class="cluster" style="margin-bottom:0.75rem;align-items:stretch;">
        ${kpi('Encaissé (brut)', formatFcfa(k.gross), 'paiements confirmés')}
        ${kpi('Commission 5 %', formatFcfa(k.commission))}
        ${kpi('Net', formatFcfa(k.net))}
        ${kpi('En attente', Number(k.pendingCount) || 0)}
        ${kpi('Échoués', Number(k.failedCount) || 0)}
      </div>`
    : '';
  if (!items.length) return `${cards}<p class="muted">Aucun paiement pour ce filtre.</p>`;
  const rows = items
    .map((p) => {
      const action = p.canReconcile
        ? `<button type="button" class="btn btn-primary btn-sm" data-pass-action="reconcile" data-pass-id="${escapeHtml(p.id)}">Revérifier</button>`
        : '—';
      const tone = p.label === 'Payé' ? 'badge-success' : p.label === 'Échoué' || p.label.startsWith('Annulé') ? 'badge-coral' : 'badge-indigo';
      return `<tr>
        <td><code>${escapeHtml(String(p.id).slice(-8))}</code></td>
        <td>${escapeHtml(displayName(p.user))}<br><span class="muted" style="font-size:0.8rem;">${escapeHtml(p.user?.email || '')}</span></td>
        <td>${escapeHtml(p.plan || '—')}</td>
        <td>${formatFcfa(p.amountFcfa)}</td>
        <td>${escapeHtml(PROVIDER_LABELS[p.provider] || p.provider || '—')}</td>
        <td><span class="badge ${tone}">${escapeHtml(p.label)}</span></td>
        <td>${formatAdminDate(p.createdAt)}</td>
        <td>${action}</td>
      </tr>`;
    })
    .join('');
  return `${cards}<div class="table-wrap"><table class="data-table">
    <thead><tr><th>Réf.</th><th>Élève</th><th>Formule</th><th>Montant</th><th>Fournisseur</th><th>Statut</th><th>Date</th><th>Action</th></tr></thead>
    <tbody>${rows}</tbody></table></div>`;
}

function renderCatalogPanel() {
  const stats = computeCatalogStats(INITIAL_LESSONS, ANNALES_PAPERS, adminCatalogFilter);
  const kpi = (label, value, hint = '') =>
    `<div class="card" style="flex:1;min-width:150px;"><div class="muted" style="font-size:0.8rem;">${label}</div><strong style="font-size:1.25rem;">${Number(value).toLocaleString('fr-FR')}</strong>${hint ? `<div class="muted" style="font-size:0.75rem;">${hint}</div>` : ''}</div>`;
  const open = adminCatalogFilter.classId
    ? `<a class="btn btn-outline btn-sm" href="#/classe/${encodeURIComponent(adminCatalogFilter.classId)}${adminCatalogFilter.subjectId ? `/${encodeURIComponent(adminCatalogFilter.subjectId)}` : ''}">Ouvrir dans l’application</a>`
    : '';
  return `<div class="cluster" style="margin-bottom:0.75rem;align-items:stretch;">
      ${kpi('Cours', stats.cours, 'chapitres hors démos')}
      ${kpi('TD', stats.td, 'chapitres avec exercices')}
      ${kpi('Exercices', stats.exercices)}
      ${kpi('Questions de quiz', stats.questionsQuiz)}
      ${kpi('Annales', stats.annales, `${stats.bfem} BFEM + ${stats.bac} Bac`)}
    </div>
    <p class="muted" style="font-size:0.85rem;">Compteurs calculés sur les contenus livrés avec l’application. Les schémas ne sont pas comptés.</p>
    ${open}`;
}

function renderReportsPanel(items) {
  const head = adminReportOpenCount === null ? '' : `<p><strong>${adminReportOpenCount}</strong> signalement(s) à traiter.</p>`;
  if (!items.length) return `${head}<p class="muted">Aucun signalement pour ce filtre.</p>`;
  const rows = items
    .map((r) => {
      const link =
        r.kind === 'lesson' ? `#/lecon/${encodeURIComponent(r.targetId)}` : r.kind === 'annale' ? `#/annales/${encodeURIComponent(r.targetId)}` : '';
      const actions = [];
      if (link) actions.push(`<a class="btn btn-outline btn-sm" href="${link}">Ouvrir</a>`);
      if (r.status === 'NEW') actions.push(`<button type="button" class="btn btn-outline btn-sm" data-report-set="IN_PROGRESS" data-report-id="${escapeHtml(r.id)}">Prendre en charge</button>`);
      if (r.status !== 'FIXED') actions.push(`<button type="button" class="btn btn-primary btn-sm" data-report-set="FIXED" data-report-id="${escapeHtml(r.id)}">Marquer corrigé</button>`);
      const tone = r.status === 'FIXED' ? 'badge-success' : r.status === 'NEW' ? 'badge-coral' : 'badge-indigo';
      return `<tr>
        <td>${escapeHtml(String(r.message || '').slice(0, 400))}</td>
        <td>${escapeHtml(REPORT_KIND_LABELS[r.kind] || r.kind)} · ${escapeHtml(r.targetLabel || r.targetId)}</td>
        <td>${escapeHtml(r.user?.email || '—')}</td>
        <td><span class="badge ${tone}">${escapeHtml(REPORT_STATUS_LABELS[r.status] || r.status)}</span></td>
        <td>${escapeHtml(REPORT_PRIORITY_LABELS[r.priority] || r.priority)}</td>
        <td>${formatAdminDate(r.createdAt)}</td>
        <td>${actions.join(' ') || '—'}</td>
      </tr>`;
    })
    .join('');
  return `${head}<div class="table-wrap"><table class="data-table">
    <thead><tr><th>Signalement</th><th>Contenu</th><th>Signalé par</th><th>Statut</th><th>Priorité</th><th>Date</th><th>Actions</th></tr></thead>
    <tbody>${rows}</tbody></table></div>`;
}

const ANN_AUDIENCE_LABELS = { ALL: 'Tous les élèves', PASS: 'Avec Pass', NOPASS: 'Sans Pass' };

function toLocalInput(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function annStatus(a, now = Date.now()) {
  if (!a.isActive) return ['Désactivée', 'badge-coral'];
  if (new Date(a.startsAt).getTime() > now) return ['Programmée', 'badge-indigo'];
  if (a.endsAt && new Date(a.endsAt).getTime() <= now) return ['Terminée', 'badge-coral'];
  return ['En cours', 'badge-success'];
}

function renderAnnouncementsPanel(items) {
  const e = adminAnnouncementEditing;
  const form = `<form id="admin-ann-form" class="stack-sm card" style="padding:1rem;margin-bottom:1rem;" novalidate>
    <strong>${e ? 'Modifier l’annonce' : 'Nouvelle annonce'}</strong>
    <label>Titre (80 caractères max.)<input class="input" name="title" maxlength="80" required value="${escapeHtml(e?.title || '')}"></label>
    <label>Message (300 caractères max.)<textarea class="input" name="message" maxlength="300" rows="3" required>${escapeHtml(e?.message || '')}</textarea></label>
    <label>Lien facultatif (#/pass ou https://…)<input class="input" name="linkUrl" maxlength="300" value="${escapeHtml(e?.linkUrl || '')}"></label>
    <div class="cluster">
      <label>Public<select class="select" name="audience">${Object.entries(ANN_AUDIENCE_LABELS).map(([v, l]) => `<option value="${v}" ${(e?.audience || 'ALL') === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label>Début<input class="input" type="datetime-local" name="startsAt" value="${toLocalInput(e?.startsAt)}"></label>
      <label>Fin (facultatif)<input class="input" type="datetime-local" name="endsAt" value="${toLocalInput(e?.endsAt)}"></label>
    </div>
    <label class="cluster" style="align-items:center;"><input type="checkbox" name="isActive" ${e ? (e.isActive ? 'checked' : '') : 'checked'}> Active</label>
    <div class="cluster"><button type="submit" class="btn btn-primary btn-sm">${e ? 'Enregistrer' : 'Publier'}</button>${e ? '<button type="button" class="btn btn-outline btn-sm" data-ann-cancel>Annuler</button>' : ''}</div>
  </form>`;
  const rows = items
    .map((a) => {
      const [label, tone] = annStatus(a);
      return `<tr>
        <td><strong>${escapeHtml(a.title)}</strong><br><span class="muted" style="font-size:0.85rem;">${escapeHtml(String(a.message).slice(0, 160))}</span></td>
        <td>${escapeHtml(ANN_AUDIENCE_LABELS[a.audience] || a.audience)}</td>
        <td><span class="badge ${tone}">${label}</span></td>
        <td>${formatAdminDate(a.startsAt)}${a.endsAt ? `<br>→ ${formatAdminDate(a.endsAt)}` : ''}</td>
        <td><button type="button" class="btn btn-outline btn-sm" data-ann-edit="${escapeHtml(a.id)}">Modifier</button>
          <button type="button" class="btn btn-outline btn-sm" data-ann-toggle="${escapeHtml(a.id)}">${a.isActive ? 'Désactiver' : 'Activer'}</button></td>
      </tr>`;
    })
    .join('');
  const table = items.length
    ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Annonce</th><th>Public</th><th>État</th><th>Période</th><th>Actions</th></tr></thead><tbody>${rows}</tbody></table></div>`
    : '<p class="muted">Aucune annonce.</p>';
  return `${form}${table}<p class="muted" style="font-size:0.85rem;">Le bandeau s’affiche sur l’accueil de DaradjiSN (3 annonces au plus). L’élève peut le fermer. Les annonces ne sont pas supprimées : désactive-les.</p>`;
}

const AI_PROVIDER_LABELS = { gemini: 'Gemini', openai: 'OpenAI' };

function renderAssistantPanel(data) {
  const card = (label, value, hint = '') =>
    `<div class="card" style="padding:0.9rem 1rem;min-width:150px;"><p class="muted" style="margin:0;font-size:0.8rem;">${label}</p><p style="margin:0.2rem 0 0;font-size:1.6rem;font-weight:700;">${Number(value).toLocaleString('fr-FR')}</p>${hint ? `<p class="muted" style="margin:0;font-size:0.75rem;">${hint}</p>` : ''}</div>`;
  const provider = data.provider ? AI_PROVIDER_LABELS[data.provider] : '';
  const state = data.enabled
    ? '<span class="badge badge-success">Actif</span>'
    : '<span class="badge badge-coral">Suspendu</span>';
  const toggle = data.canToggle
    ? `<button type="button" class="btn ${data.enabled ? 'btn-outline' : 'btn-primary'} btn-sm" data-assistant-set="${data.enabled ? 'off' : 'on'}">${data.enabled ? 'Suspendre l’assistant' : 'Rétablir l’assistant'}</button>`
    : '<span class="muted" style="font-size:0.85rem;">Seul un super-administrateur peut suspendre ou rétablir l’assistant.</span>';
  const max = Math.max(1, ...data.daily.map((d) => d.questions));
  const bars = data.daily
    .map((d) => `<div title="${escapeHtml(d.date)} : ${d.questions}" style="flex:1;min-width:3px;background:var(--indigo-500,#4f46e5);opacity:${d.questions ? 1 : 0.15};height:${Math.max(3, Math.round((d.questions / max) * 56))}px;border-radius:2px;"></div>`)
    .join('');
  const top = data.top.length
    ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Élève</th><th>Questions (${data.windowDays} j)</th></tr></thead><tbody>${data.top
        .map((u) => `<tr><td>${escapeHtml(u.name || '—')}<br><span class="muted" style="font-size:0.8rem;">${escapeHtml(u.email || '')}</span></td><td>${u.count}</td></tr>`)
        .join('')}</tbody></table></div>`
    : '<p class="muted">Aucune question posée sur la période.</p>';
  return `
    <div class="cluster" style="margin-bottom:0.75rem;align-items:center;">
      <strong>État :</strong> ${state}
      <span class="muted">Fournisseur : ${provider ? escapeHtml(provider) : '<strong>aucun configuré</strong> (l’assistant répond « non activé »)'}</span>
      ${toggle}
    </div>
    <div class="cluster" style="margin-bottom:0.75rem;">
      ${card('Questions aujourd’hui', data.questionsToday)}
      ${card('Élèves actifs aujourd’hui', data.activeToday)}
      ${card(`Questions sur ${data.windowDays} jours`, data.questionsWindow)}
      ${card(`Élèves actifs sur ${data.windowDays} jours`, data.activeWindow)}
    </div>
    <p class="muted" style="margin:0 0 0.25rem;font-size:0.85rem;">Questions par jour (${data.windowDays} derniers jours)</p>
    <div style="display:flex;align-items:flex-end;gap:2px;height:60px;margin-bottom:1rem;">${bars}</div>
    <h3 style="margin:0.5rem 0;">Les plus actifs</h3>
    ${top}
    <p class="muted" style="font-size:0.85rem;">Le comptage démarre à la mise en ligne de cette version : les questions posées avant ne sont pas comptées. Le texte des échanges n’est pas conservé. Le Pass reste illimité : pas de quota.</p>`;
}

function renderPassesTable(items) {
  if (!items.length) return '<p class="muted">Aucun Pass pour ce filtre.</p>';
  const isSuperAdmin = getCurrentUser()?.role === 'SUPERADMIN';
  const rows = items
    .map((sub) => {
      const actions = [];
      // Un paiement Moneriz en attente ou échoué se rapproche : izikit lit la session chez Moneriz.
      if (sub.provider === 'moneriz' && sub.checkoutSessionId && (sub.status === 'PENDING' || sub.status === 'FAILED')) {
        actions.push(`<button type="button" class="btn btn-primary btn-sm" data-pass-action="reconcile" data-pass-id="${escapeHtml(sub.id)}">Rapprocher avec Moneriz</button>`);
      }
      // Activation sans paiement confirmé : super-administrateur seulement, avec un motif.
      if (isSuperAdmin && sub.status !== 'ACTIVE') {
        actions.push(`<button type="button" class="btn btn-outline btn-sm" data-pass-action="activate" data-pass-id="${escapeHtml(sub.id)}">Activer à la main</button>`);
      }
      if (sub.status === 'ACTIVE' || sub.status === 'PENDING') {
        actions.push(`<button type="button" class="btn btn-outline btn-sm" data-pass-action="cancel" data-pass-id="${escapeHtml(sub.id)}">Annuler</button>`);
      }
      return `<tr>
        <td>${escapeHtml(displayName(sub.user))}<br><span class="muted" style="font-size:0.8rem;">${escapeHtml(sub.user?.email || '')}</span></td>
        <td>${escapeHtml(sub.plan || '—')}</td>
        <td><span class="badge ${sub.status === 'ACTIVE' ? 'badge-success' : 'badge-indigo'}">${escapeHtml(PASS_STATUS_LABELS[sub.status] || sub.status || '—')}</span></td>
        <td>${formatAdminDate(sub.createdAt)}</td>
        <td>${formatAdminDate(sub.currentPeriodEnd)}</td>
        <td class="cluster" style="gap:0.4rem;">${actions.join('') || '—'}</td>
      </tr>`;
    })
    .join('');
  return `<div class="table-wrap"><table class="data-table">
    <thead><tr><th>Élève</th><th>Formule</th><th>Statut</th><th>Créé le</th><th>Fin</th><th>Action</th></tr></thead>
    <tbody>${rows}</tbody></table></div>`;
}

const PRICING_NAMES = { MONTHLY: 'Mensuel', QUARTERLY: 'Trimestriel', ANNUAL: 'Année scolaire' };

/** Dates de l’offre « Année scolaire » : rentrée et fin d’accès (super-administrateur). */
function renderSeasonBlock(season, canEdit) {
  const dis = canEdit ? '' : ' disabled';
  const state = season?.annualOpen
    ? '<span class="badge badge-success">Offre en vente</span>'
    : '<span class="badge badge-coral">Offre masquée</span>';
  const missing = !season?.seasonStart || !season?.accessEnd;
  return `<section class="card" style="margin:1rem 0;padding:1rem;" aria-labelledby="season-title">
    <h3 id="season-title" style="margin-top:0;">Offre Année scolaire ${state}</h3>
    <p class="muted">L’offre est visible de la date de rentrée jusqu’à fin février, puis masquée. Tous les Pass vendus s’arrêtent le soir de la fin d’accès. Le serveur vérifie les dates à chaque paiement ; les Pass déjà payés ne changent pas.${
      missing ? ' <strong>Renseigne les deux dates pour ouvrir la vente.</strong>' : ''
    }</p>
    <div class="cluster" style="gap:1rem;align-items:flex-end;flex-wrap:wrap;">
      <label>Date de rentrée<br /><input class="input" type="date" id="season-start" value="${escapeHtml(season?.seasonStart || '')}"${dis} /></label>
      <label>Fin d’accès<br /><input class="input" type="date" id="season-end" value="${escapeHtml(season?.accessEnd || '')}"${dis} /></label>
      ${canEdit ? '<button type="button" class="btn btn-primary btn-sm" data-season-save>Enregistrer les dates</button>' : ''}
    </div>
  </section>`;
}

/** Tarifs du Pass : lecture pour un admin, modification pour un super-admin. */
function renderPricingPanel(data) {
  const canEdit = getCurrentUser()?.role === 'SUPERADMIN';
  const plans = Array.isArray(data?.plans) ? data.plans : [];
  const history = Array.isArray(data?.history) ? data.history : [];
  const rows = plans
    .map((p) => {
      const id = escapeHtml(p.id);
      const dis = canEdit ? '' : ' disabled';
      return `<tr data-pricing-row="${id}" data-version="${Number(p.version)}">
        <td><strong>${escapeHtml(PRICING_NAMES[p.code] || p.code)}</strong></td>
        <td><input class="input" type="number" min="100" max="1000000" step="1" inputmode="numeric" data-field="priceFcfa" data-initial="${Number(p.priceFcfa)}" value="${Number(p.priceFcfa)}" aria-label="Prix en francs CFA, ${escapeHtml(PRICING_NAMES[p.code] || p.code)}" style="width:7.5rem;"${dis} /> F</td>
        <td><input class="input" type="number" min="1" max="730" step="1" inputmode="numeric" data-field="durationDays" data-initial="${Number(p.durationDays)}" value="${Number(p.durationDays)}" aria-label="Durée en jours, ${escapeHtml(PRICING_NAMES[p.code] || p.code)}" style="width:5.5rem;"${dis} /> j</td>
        <td><input class="input" type="text" maxlength="30" data-field="badge" data-initial="${escapeHtml(p.badge || '')}" value="${escapeHtml(p.badge || '')}" aria-label="Étiquette, ${escapeHtml(PRICING_NAMES[p.code] || p.code)}" style="width:7rem;"${dis} /></td>
        <td><label class="cluster" style="gap:0.35rem;"><input type="checkbox" data-field="active" data-initial="${p.active ? '1' : '0'}" ${p.active ? 'checked' : ''}${dis} /> Proposée</label></td>
        <td>${canEdit ? `<button type="button" class="btn btn-primary btn-sm" data-pricing-save="${id}">Enregistrer</button>` : ''}</td>
      </tr>`;
    })
    .join('');
  const hist = history.length
    ? `<h3 style="margin-top:1rem;">Derniers changements de prix</h3>
       <div class="table-wrap"><table class="data-table">
         <thead><tr><th>Formule</th><th>Avant</th><th>Après</th><th>Date</th></tr></thead>
         <tbody>${history
           .map(
             (h) => `<tr><td>${escapeHtml(PRICING_NAMES[h.plan?.code] || h.plan?.code || '')}</td>
               <td>${Number(h.oldPriceFcfa).toLocaleString('fr-FR')} F · ${Number(h.oldDurationDays)} j</td>
               <td>${Number(h.newPriceFcfa).toLocaleString('fr-FR')} F · ${Number(h.newDurationDays)} j</td>
               <td>${escapeHtml(new Date(h.createdAt).toLocaleString('fr-FR'))}</td></tr>`
           )
           .join('')}</tbody></table></div>`
    : '';
  return `${renderSeasonBlock(data?.season, canEdit)}<p class="muted">Le prix et la durée valent pour les paiements créés après l’enregistrement. Les Pass déjà payés ne changent pas.${
    canEdit ? '' : ' Seul un super-administrateur peut modifier les tarifs.'
  }</p>
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Formule</th><th>Prix</th><th>Durée</th><th>Étiquette</th><th>Statut</th><th></th></tr></thead>
      <tbody>${rows}</tbody></table></div>${hist}`;
}

function renderEmailCounts() {
  if (!adminEmailCounts) return '';
  const c = adminEmailCounts;
  return `<p><strong>${c.SENT}</strong> envoyé(s) · <strong>${c.PENDING}</strong> en attente · <strong>${c.FAILED}</strong> en échec (réessai automatique) · <strong>${c.DEAD}</strong> abandonné(s)</p>`;
}

function renderEmailsTable(items) {
  if (!items.length) return `${renderEmailCounts()}<p class="muted">Aucun email pour ce filtre.</p>`;
  const rows = items
    .map(
      (job) => `<tr>
        <td>${escapeHtml(job.to || '—')}</td>
        <td>${escapeHtml(job.subject || '—')}</td>
        <td><span class="badge ${job.status === 'SENT' ? 'badge-success' : job.status === 'PENDING' ? 'badge-indigo' : 'badge-coral'}">${escapeHtml(EMAIL_STATUS_LABELS[job.status] || job.status || '—')}</span></td>
        <td>${Number(job.attempts) || 0}</td>
        <td>${formatAdminDate(job.sentAt || job.createdAt)}</td>
        <td>${job.lastError ? `<span class="muted" style="font-size:0.8rem;">${escapeHtml(String(job.lastError).slice(0, 160))}</span>` : '—'}</td>
        <td>${job.status === 'DEAD' ? `<button type="button" class="btn btn-outline btn-sm" data-email-retry="${escapeHtml(job.id)}">Relancer</button>` : '—'}</td>
      </tr>`
    )
    .join('');
  return `${renderEmailCounts()}<div class="table-wrap"><table class="data-table">
    <thead><tr><th>Destinataire</th><th>Objet</th><th>Statut</th><th>Essais</th><th>Date</th><th>Erreur</th><th></th></tr></thead>
    <tbody>${rows}</tbody></table></div>`;
}

function fetchRemotePage(cursor) {
  if (activeAdminTab === 'students') return fetchAdminUsers({ cursor, q: adminUserQuery, ...adminUserFilters });
  if (activeAdminTab === 'reports') return fetchAdminReports({ cursor, status: adminReportStatus });
  if (activeAdminTab === 'payments') return fetchAdminPayments({ cursor, ...adminPayFilters });
  if (activeAdminTab === 'passes') return fetchAdminSubscriptions({ cursor, status: adminPassStatus });
  if (activeAdminTab === 'audit') return fetchAdminAudit({ cursor, ...adminAuditFilters });
  return fetchAdminEmailQueue({ cursor, status: adminEmailStatus });
}

function paintRemotePanel(panel) {
  const table =
    activeAdminTab === 'students'
      ? renderUsersTable(remoteItems)
      : activeAdminTab === 'reports'
        ? renderReportsPanel(remoteItems)
      : activeAdminTab === 'payments'
        ? renderPaymentsPanel(remoteItems)
        : activeAdminTab === 'audit'
        ? renderAuditPanel(remoteItems)
        : activeAdminTab === 'passes'
        ? renderPassesTable(remoteItems)
        : renderEmailsTable(remoteItems);
  panel.innerHTML = `${table}${
    remoteCursor ? '<div class="cluster" style="margin-top:0.75rem;"><button type="button" class="btn btn-outline btn-sm" id="admin-remote-more">Voir plus</button></div>' : ''
  }`;
}

// Annonce aux lecteurs d'écran la fin du chargement (et non tout le contenu du panneau).
async function loadRemotePanel(container, options = {}) {
  await loadRemotePanelContent(container, options);
  const live = container.querySelector('#admin-live');
  if (live && !options.append) live.textContent = 'Rubrique chargée.';
}

async function loadRemotePanelContent(container, { append = false } = {}) {
  const panel = container.querySelector('#admin-remote-panel');
  if (!panel) return;
  const tab = activeAdminTab;
  if (!append) panel.innerHTML = '<p class="muted">Chargement...</p>';
  if (tab === 'overview') {
    const res = await fetchAdminOverview(adminOverviewPeriod);
    if (tab !== activeAdminTab || !panel.isConnected) return;
    panel.innerHTML = res.ok ? renderOverviewPanel(res.data, adminOverviewPeriod) : `<p class="muted">${escapeHtml(adminErrorMessage(res))}</p>`;
    return;
  }
  if (tab === 'catalog') {
    panel.innerHTML = renderCatalogPanel();
    return;
  }
  if (tab === 'pricing') {
    const priced = await fetchAdminPricing();
    if (tab !== activeAdminTab || !panel.isConnected) return;
    panel.innerHTML = priced.ok ? renderPricingPanel(priced.data) : `<p class="muted">${escapeHtml(adminErrorMessage(priced))}</p>`;
    return;
  }
  if (tab === 'announcements') {
    const res = await fetchAdminAnnouncements();
    if (tab !== activeAdminTab || !panel.isConnected) return;
    if (res.ok) adminAnnouncements = Array.isArray(res.data?.items) ? res.data.items : [];
    panel.innerHTML = res.ok ? renderAnnouncementsPanel(adminAnnouncements) : `<p class="muted">${escapeHtml(adminErrorMessage(res))}</p>`;
    return;
  }
  if (tab === 'promos') {
    const res = await fetchAdminPromoCodes();
    if (tab !== activeAdminTab || !panel.isConnected) return;
    panel.innerHTML = res.ok ? renderPromoPanel(res.data) : `<p class="muted">${escapeHtml(adminErrorMessage(res))}</p>`;
    return;
  }
  if (tab === 'settings') {
    const res = await fetchAdminSettings();
    if (tab !== activeAdminTab || !panel.isConnected) return;
    panel.innerHTML = res.ok ? renderSettingsPanel(res.data) : `<p class="muted">${escapeHtml(adminErrorMessage(res))}</p>`;
    return;
  }
  if (tab === 'assistant') {
    const res = await fetchAdminAssistant();
    if (tab !== activeAdminTab || !panel.isConnected) return;
    panel.innerHTML = res.ok ? renderAssistantPanel(res.data) : `<p class="muted">${escapeHtml(adminErrorMessage(res))}</p>`;
    return;
  }
  const result = await fetchRemotePage(append ? remoteCursor : null);
  if (tab !== activeAdminTab || !panel.isConnected) return;
  if (!result.ok) {
    panel.innerHTML = `<p class="muted">${escapeHtml(adminErrorMessage(result))}</p>`;
    return;
  }
  const items = Array.isArray(result.data?.items) ? result.data.items : [];
  remoteItems = append ? remoteItems.concat(items) : items;
  remoteCursor = result.data?.nextCursor || null;
  if (tab === 'payments' && result.data?.kpis) adminPayKpis = result.data.kpis;
  if (tab === 'emails' && result.data?.counts) adminEmailCounts = result.data.counts;
  if (tab === 'reports') adminReportOpenCount = Number.isFinite(result.data?.openCount) ? result.data.openCount : null;
  paintRemotePanel(panel);
}

function bindRemoteAdminPanel(container) {
  if (!REMOTE_TABS.has(activeAdminTab)) return;
  const panel = container.querySelector('#admin-remote-panel');
  if (!panel) return;

  container.querySelector('#admin-users-search')?.addEventListener('submit', (e) => {
    e.preventDefault();
    adminUserQuery = String(container.querySelector('#admin-users-q')?.value || '').trim();
    loadRemotePanel(container);
  });
  container.querySelectorAll('[data-user-filter]').forEach((el) => {
    el.addEventListener('change', () => {
      adminUserFilters[el.dataset.userFilter] = String(el.value || '').trim();
      loadRemotePanel(container);
    });
  });
  container.querySelectorAll('[data-pay-filter]').forEach((el) => {
    el.addEventListener('change', () => {
      adminPayFilters[el.dataset.payFilter] = String(el.value || '');
      loadRemotePanel(container);
    });
  });
  container.querySelector('#admin-pay-export')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    if (!window.confirm('Exporter les paiements en CSV ? Le fichier contient les emails des élèves et cet export sera enregistré dans le journal.')) return;
    btn.disabled = true;
    const res = await downloadAdminPaymentsCsv(adminPayFilters);
    btn.disabled = false;
    if (!res.ok) {
      showToast(adminErrorMessage(res));
      return;
    }
    const url = URL.createObjectURL(res.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = res.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Export téléchargé (journalisé).');
  });
  container.querySelector('#admin-catalog-class')?.addEventListener('change', (e) => {
    adminCatalogFilter = { classId: e.target.value, subjectId: '' };
    container.querySelector('#admin-remote-card')?.replaceWith(Object.assign(document.createElement('div'), { innerHTML: renderRemoteTabShell() }).firstElementChild);
    bindRemoteAdminPanel(container);
    loadRemotePanel(container);
  });
  container.querySelector('#admin-catalog-subject')?.addEventListener('change', (e) => {
    adminCatalogFilter.subjectId = e.target.value;
    loadRemotePanel(container);
  });
  container.querySelector('#admin-report-status')?.addEventListener('change', (e) => {
    adminReportStatus = e.target.value;
    loadRemotePanel(container);
  });
  container.querySelector('#admin-pass-status')?.addEventListener('change', (e) => {
    adminPassStatus = e.target.value;
    loadRemotePanel(container);
  });

  container.querySelectorAll('[data-audit-filter]').forEach((el) => {
    el.addEventListener('change', () => {
      adminAuditFilters[el.dataset.auditFilter] = String(el.value || '');
      loadRemotePanel(container);
    });
  });
  panel.addEventListener('submit', async (e) => {
    const form = e.target instanceof Element ? e.target.closest('#admin-promo-form') : null;
    if (!form) return;
    e.preventDefault();
    const f = new FormData(form);
    const maxUses = String(f.get('maxUses') || '').trim();
    const endsAt = String(f.get('endsAt') || '').trim();
    const payload = {
      code: String(f.get('code') || '').trim(),
      kind: String(f.get('kind') || 'PERCENT'),
      value: Number(f.get('value')),
      ...(maxUses ? { maxUses: Number(maxUses) } : {}),
      ...(endsAt ? { endsAt: new Date(endsAt).toISOString() } : {})
    };
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    const res = await createAdminPromoCode(payload);
    if (btn) btn.disabled = false;
    showToast(res.ok ? `Code ${payload.code.toUpperCase()} créé.` : adminErrorMessage(res));
    if (res.ok) loadRemotePanel(container);
  });
  panel.addEventListener('submit', async (e) => {
    const form = e.target instanceof Element ? e.target.closest('#admin-settings-form') : null;
    if (!form) return;
    e.preventDefault();
    const f = new FormData(form);
    const maintenance = f.get('maintenance') === 'on';
    if (maintenance && !form.dataset.wasMaintenance && !window.confirm('Activer le mode maintenance ? Les élèves verront un écran d’attente. Cette action est enregistrée dans le journal.')) return;
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    const res = await saveAdminSettings({
      maintenance,
      supportEmail: String(f.get('supportEmail') || '').trim(),
      cguUrl: String(f.get('cguUrl') || '').trim(),
      privacyUrl: String(f.get('privacyUrl') || '').trim()
    });
    showToast(res.ok ? 'Paramètres enregistrés.' : adminErrorMessage(res));
    loadRemotePanel(container);
  });
  container.querySelector('#admin-email-status')?.addEventListener('change', (e) => {
    adminEmailStatus = e.target.value;
    loadRemotePanel(container);
  });
  panel.addEventListener('submit', async (e) => {
    const form = e.target instanceof Element ? e.target.closest('#admin-ann-form') : null;
    if (!form) return;
    e.preventDefault();
    const f = new FormData(form);
    const iso = (v) => (v ? new Date(String(v)).toISOString() : null);
    const payload = {
      title: String(f.get('title') || '').trim(),
      message: String(f.get('message') || '').trim(),
      linkUrl: String(f.get('linkUrl') || '').trim() || null,
      audience: String(f.get('audience') || 'ALL'),
      endsAt: iso(f.get('endsAt')),
      isActive: f.get('isActive') === 'on'
    };
    const start = iso(f.get('startsAt'));
    if (start) payload.startsAt = start;
    if (!payload.title || !payload.message) {
      showToast('Titre et message obligatoires.');
      return;
    }
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    const res = await saveAdminAnnouncement(adminAnnouncementEditing?.id || '', payload);
    if (btn) btn.disabled = false;
    if (!res.ok) {
      showToast(adminErrorMessage(res));
      return;
    }
    showToast(adminAnnouncementEditing ? 'Annonce modifiée.' : 'Annonce publiée.');
    adminAnnouncementEditing = null;
    loadRemotePanel(container);
  });

  panel.addEventListener('click', async (e) => {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    if (target.closest('#admin-remote-more')) {
      target.closest('#admin-remote-more').disabled = true;
      loadRemotePanel(container, { append: true });
      return;
    }
    const retryBtn = target.closest('[data-email-retry]');
    if (retryBtn) {
      if (!window.confirm('Relancer cet email abandonné ? Il sera renvoyé au destinataire.')) return;
      retryBtn.disabled = true;
      const res = await retryAdminEmail(retryBtn.dataset.emailRetry);
      showToast(res.ok ? 'Email remis en file.' : adminErrorMessage(res));
      loadRemotePanel(container);
      return;
    }
    const annEdit = target.closest('[data-ann-edit]');
    if (annEdit) {
      adminAnnouncementEditing = adminAnnouncements.find((a) => a.id === annEdit.dataset.annEdit) || null;
      loadRemotePanel(container);
      return;
    }
    if (target.closest('[data-ann-cancel]')) {
      adminAnnouncementEditing = null;
      loadRemotePanel(container);
      return;
    }
    const annToggle = target.closest('[data-ann-toggle]');
    if (annToggle) {
      const item = adminAnnouncements.find((a) => a.id === annToggle.dataset.annToggle);
      if (!item) return;
      annToggle.disabled = true;
      const res = await saveAdminAnnouncement(item.id, { isActive: !item.isActive });
      showToast(res.ok ? (item.isActive ? 'Annonce désactivée.' : 'Annonce activée.') : adminErrorMessage(res));
      loadRemotePanel(container);
      return;
    }
    const promoBtn = target.closest('[data-promo-toggle]');
    if (promoBtn) {
      const turnOff = promoBtn.textContent.trim() === 'Désactiver';
      const question = turnOff
        ? 'Désactiver ce code promo ? Il ne sera plus accepté au paiement. Cette action est enregistrée dans le journal.'
        : 'Réactiver ce code promo ? Cette action est enregistrée dans le journal.';
      if (!window.confirm(question)) return;
      promoBtn.disabled = true;
      const res = await updateAdminPromoCode(promoBtn.dataset.promoToggle, { isActive: !turnOff });
      showToast(res.ok ? (turnOff ? 'Code désactivé.' : 'Code réactivé.') : adminErrorMessage(res));
      loadRemotePanel(container);
      return;
    }
    const aiBtn = target.closest('[data-assistant-set]');
    if (aiBtn) {
      const off = aiBtn.dataset.assistantSet === 'off';
      const question = off
        ? 'Suspendre l’assistant pour tous les élèves ? Ils seront prévenus que l’assistant est suspendu, jusqu’à ce que tu le rétablisses. Cette action est enregistrée dans le journal.'
        : 'Rétablir l’assistant pour les élèves ayant un Pass ? Cette action est enregistrée dans le journal.';
      if (!window.confirm(question)) return;
      aiBtn.disabled = true;
      const res = await setAdminAssistantEnabled(!off);
      showToast(res.ok ? (off ? 'Assistant suspendu.' : 'Assistant rétabli.') : adminErrorMessage(res));
      loadRemotePanel(container);
      return;
    }
    const reportBtn = target.closest('[data-report-set]');
    if (reportBtn) {
      reportBtn.disabled = true;
      const res = await updateAdminReport(reportBtn.dataset.reportId, { status: reportBtn.dataset.reportSet });
      showToast(res.ok ? `Statut : ${REPORT_STATUS_LABELS[reportBtn.dataset.reportSet]}.` : adminErrorMessage(res));
      loadRemotePanel(container);
      return;
    }
    const ficheBtn = target.closest('[data-user-fiche]');
    if (ficheBtn) {
      openStudentFiche(container, ficheBtn.dataset.userFiche);
      return;
    }
    const statusBtn = target.closest('[data-user-status]');
    if (statusBtn) {
      const next = statusBtn.dataset.userStatus;
      if (next === 'SUSPENDED' && !window.confirm('Suspendre ce compte ? L’élève ne pourra plus se connecter.')) return;
      statusBtn.disabled = true;
      const res = await setAdminUserStatus(statusBtn.dataset.userId, next);
      showToast(res.ok ? (next === 'SUSPENDED' ? 'Compte suspendu.' : 'Compte réactivé.') : adminErrorMessage(res));
      loadRemotePanel(container);
      return;
    }
    const seasonBtn = target.closest('[data-season-save]');
    if (seasonBtn) {
      const seasonStart = container.querySelector('#season-start')?.value || '';
      const accessEnd = container.querySelector('#season-end')?.value || '';
      if (!seasonStart || !accessEnd) {
        showToast('Renseigne la date de rentrée et la fin d’accès.');
        return;
      }
      if (!window.confirm(`Enregistrer ces dates ?\nRentrée : ${seasonStart}\nFin d’accès : ${accessEnd}\nElles valent pour les prochains paiements ; les Pass déjà payés ne changent pas.`)) return;
      seasonBtn.disabled = true;
      const res = await updateAdminSeason(seasonStart, accessEnd);
      showToast(res.ok ? 'Dates enregistrées (journalisé).' : adminErrorMessage(res));
      loadRemotePanel(container);
      return;
    }
    const priceBtn = target.closest('[data-pricing-save]');
    if (priceBtn) {
      const row = priceBtn.closest('[data-pricing-row]');
      if (!row) return;
      const changes = {};
      let priceText = '';
      row.querySelectorAll('[data-field]').forEach((input) => {
        const field = input.dataset.field;
        if (field === 'active') {
          if ((input.checked ? '1' : '0') !== input.dataset.initial) changes.active = input.checked;
        } else if (field === 'badge') {
          if (input.value.trim() !== input.dataset.initial) changes.badge = input.value.trim() || null;
        } else if (input.value !== input.dataset.initial) {
          changes[field] = Number(input.value);
          if (field === 'priceFcfa') priceText = ` Nouveau prix : ${Number(input.value).toLocaleString('fr-FR')} F.`;
        }
      });
      if (!Object.keys(changes).length) {
        showToast('Aucun changement à enregistrer.');
        return;
      }
      if (!window.confirm(`Enregistrer ce tarif ?${priceText} Il vaudra pour les prochains paiements ; les Pass déjà payés ne changent pas.`)) return;
      priceBtn.disabled = true;
      const res = await updateAdminPricing(row.dataset.pricingRow, Number(row.dataset.version), changes);
      showToast(res.ok ? 'Tarif enregistré (journalisé).' : adminErrorMessage(res));
      loadRemotePanel(container);
      return;
    }
    const passBtn = target.closest('[data-pass-action]');
    if (passBtn) {
      const action = passBtn.dataset.passAction;
      if (action === 'reconcile') {
        passBtn.disabled = true;
        const res = await reconcileAdminSubscription(passBtn.dataset.passId);
        showToast(res.ok ? RECONCILE_MESSAGES[res.data?.outcome] || 'Rapprochement terminé.' : adminErrorMessage(res));
        loadRemotePanel(container);
        return;
      }
      let reason = '';
      if (action === 'activate') {
        const typed = window.prompt('Activer ce Pass SANS paiement confirmé par Moneriz.\nMotif obligatoire (il sera gardé dans le journal) :');
        if (typed === null) return;
        reason = typed.trim();
        if (reason.length < MIN_MANUAL_REASON) {
          showToast(`Motif trop court (${MIN_MANUAL_REASON} caractères minimum). Rien n’a été activé.`);
          return;
        }
      } else if (!window.confirm('Annuler ce Pass ? L’élève perd l’accès immédiatement.')) {
        return;
      }
      passBtn.disabled = true;
      const res = await updateAdminSubscription(passBtn.dataset.passId, action, reason);
      showToast(res.ok ? (action === 'cancel' ? 'Pass annulé.' : 'Pass activé (journalisé).') : adminErrorMessage(res));
      loadRemotePanel(container);
    }
  });

  panel.addEventListener('change', async (e) => {
    const select = e.target instanceof Element ? e.target.closest('[data-user-role]') : null;
    if (!select) return;
    select.disabled = true;
    const res = await setAdminUserRole(select.dataset.userId, select.value);
    showToast(res.ok ? 'Rôle mis à jour.' : adminErrorMessage(res));
    loadRemotePanel(container);
  });

  if (activeAdminTab === 'overview') {
    panel.addEventListener('change', (e) => {
      const select = e.target instanceof Element ? e.target.closest('#admin-overview-period') : null;
      if (!select) return;
      adminOverviewPeriod = String(select.value || '30d');
      loadRemotePanel(container);
    });
  }

  loadRemotePanel(container);
}

export function bindAdminView(container, store, rerender) {
  if (!isAdminMode()) {
    container.querySelector('#admin-login-btn')?.addEventListener('click', () => openAuthModal());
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
        cloudStatsEl.textContent = `${stats.usersCount} compte(s) · ${stats.activePassCount} Pass actif(s) · ${stats.featuredCount} carte(s) À la une · ${stats.assignmentsCount} devoir(s) prof · ${stats.submissionsCount} copie(s) élève`;
      })
      .catch(() => {
        cloudStatsEl.textContent = 'Mode hors ligne.';
      });
  }

  container.querySelector('.adm-tools')?.addEventListener('toggle', (event) => {
    adminToolsOpen = event.currentTarget.open;
  });

  container.querySelector('#admin-dash-unlock-toggle')?.addEventListener('click', () => {
    const next = !isAdminUnlockAll();
    setAdminUnlockAll(next);
    showToast(next ? 'Tout débloquer : ON (corrigés et quotas ouverts).' : 'Tout débloquer : OFF (vue élève standard).');
    rerender();
  });

  bindRemoteAdminPanel(container);

  // Sur mobile la barre défile : garde la section active visible.
  container.querySelector('.adm-nav-btn.is-active')?.scrollIntoView({ block: 'nearest', inline: 'center' });

  // Le dégradé du bord droit n'a de sens que tant qu'il reste des sections à faire défiler.
  const navEl = container.querySelector('.adm-nav');
  if (navEl) {
    const updateNavEdge = () => navEl.classList.toggle('is-end', navEl.scrollLeft + navEl.clientWidth >= navEl.scrollWidth - 2);
    navEl.addEventListener('scroll', updateNavEdge, { passive: true });
    updateNavEdge();
  }

  if (pendingAdminFocus) {
    container.querySelector(pendingAdminFocus)?.focus({ preventScroll: true });
    pendingAdminFocus = null;
  }

  container.querySelectorAll('[data-admin-section]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAdminTab = defaultTabOf(btn.dataset.adminSection);
      pendingAdminFocus = `[data-admin-section="${btn.dataset.adminSection}"]`;
      rerender();
    });
  });

  container.querySelectorAll('[data-admin-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAdminTab = btn.dataset.adminTab;
      pendingAdminFocus = `[data-admin-tab="${btn.dataset.adminTab}"]`;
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
    showToast('Ajouté à « À la une ».');
    rerender();
    saveCloudFeaturedItem(payload)
      .then((res) => {
        if (!res?.ok) showToast(`« À la une » enregistré sur cet appareil seulement : ${res?.error || 'serveur injoignable'}`);
      })
      .catch(() => null);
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
