import { displayFirstName } from '../utils/profileName.js';
import {
  buildAssistantContext,
  generateAssistantReply,
  renderMessageBubble
} from '../components/assistantDrawer.js';
import { renderIcon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { escapeHtml, validateImageFile, sanitizeImageDataUrl } from '../utils/dom.js';
import { apiFetch } from '../lib/apiClient.js';
import { getCurrentUser, isCloudPassActive } from '../lib/cloud.js';
import { isAdminBypassActive } from './adminView.js';
import { hasActivePass } from '../lib/passAccess.js';
import { isAssistantBlocked, getExamFocusLock, ASSISTANT_PAUSED_MESSAGE } from '../lib/examFocusLock.js';

const THREADS_KEY = 'daraji_assistant_threads_v1';
const CREDITS_KEY = 'daraji_assistant_credits_v1';
const TTL_24H_MS = 24 * 60 * 60 * 1000;
const MAX_FREE_CREDITS = 20;

export function loadRecentThreads() {
  try {
    const raw = localStorage.getItem(THREADS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const now = Date.now();
    const valid = parsed.filter((t) => t && t.id && now - Number(t.updatedAt || t.createdAt || 0) < TTL_24H_MS);
    if (valid.length !== parsed.length) {
      localStorage.setItem(THREADS_KEY, JSON.stringify(valid));
    }
    return valid.sort((a, b) => Number(b.updatedAt || 0) - Number(a.updatedAt || 0));
  } catch {
    return [];
  }
}

function saveRecentThreads(threads) {
  try {
    const sanitized = threads.map((t) => ({
      ...t,
      messages: (t.messages || []).map(({ role, text }) => ({ role, text }))
    }));
    localStorage.setItem(THREADS_KEY, JSON.stringify(sanitized.slice(0, 20)));
  } catch {
    // ignore storage errors
  }
}

function getRemainingCredits() {
  try {
    const raw = localStorage.getItem(CREDITS_KEY);
    if (raw === null) return MAX_FREE_CREDITS;
    const n = Number(raw);
    return Number.isFinite(n) ? Math.max(0, Math.min(MAX_FREE_CREDITS, n)) : MAX_FREE_CREDITS;
  } catch {
    return MAX_FREE_CREDITS;
  }
}

/**
 * Conversation envoyée à izikit : 20 derniers messages au plus, 4000 caractères
 * chacun, en commençant par un message de l'élève (format attendu par le modèle).
 */
function toChatHistory(messages) {
  const list = (messages || [])
    .map(({ role, text }) => ({
      role: role === 'user' ? 'user' : 'assistant',
      content: String(text || '').trim().slice(0, 4000)
    }))
    .filter((m) => m.content)
    .slice(-20);
  while (list.length && list[0].role !== 'user') list.shift();
  return list;
}

function consumeCredit() {
  const current = getRemainingCredits();
  const next = Math.max(0, current - 1);
  try {
    localStorage.setItem(CREDITS_KEY, String(next));
  } catch {
    // ignore
  }
  return next;
}

let activeThreadId = null;
let coachMode = true;
const sessionPhotoImages = new Map();

function formatRelativeAge(ts) {
  const mins = Math.max(1, Math.floor((Date.now() - Number(ts || Date.now())) / 60000));
  if (mins < 60) return `Il y a ${mins} min`;
  const hrs = Math.floor(mins / 60);
  return `Il y a ${hrs} h`;
}

export function renderAssistantPageView(store, params = {}) {
  // Épreuve en cours : ni champ de saisie ni bouton d'envoi, seulement un retour vers l'épreuve.
  if (isAssistantBlocked()) {
    const lock = getExamFocusLock();
    const back = lock.route ? `#${lock.route}` : '#/app';
    return `
      <div class="container section">
        <article class="card stack-md exam-lock-card" id="assistant-exam-lock" role="status" style="max-width:560px;margin:2rem auto;text-align:center;">
          <div class="cluster" style="justify-content:center;">
            <span class="badge badge-coral">${renderIcon('lock', { size: 14 })} En pause</span>
          </div>
          <h1 style="margin:0;">Assistant Daradji</h1>
          <p style="margin:0;line-height:1.6;">Il est en pause pendant ton épreuve${lock.title ? ` : <strong>${escapeHtml(lock.title)}</strong>` : ''}.</p>
          <p class="muted" style="margin:0;line-height:1.6;">Concentre-toi : il se débloquera automatiquement dès que tu auras terminé. Tu pourras alors lui demander de t’expliquer tes erreurs.</p>
          <div class="cluster" style="justify-content:center;">
            <a href="${escapeHtml(back)}" class="btn btn-primary" id="assistant-back-to-exam">Revenir à l’épreuve</a>
          </div>
        </article>
      </div>
    `;
  }
  if (!hasActivePass()) {
    return `
      <div class="container section">
        <article class="card stack-md" id="assistant-pass-gate" style="max-width:560px;margin:2rem auto;text-align:center;">
          <div class="cluster" style="justify-content:center;">
            <span class="badge badge-coral">${renderIcon('lock', { size: 14 })} Réservé au Pass Daradji</span>
          </div>
          <h1 style="margin:0;">Assistant Daradji (Coach IA)</h1>
          <p class="muted" style="margin:0;line-height:1.6;">
            Active ton <strong>Pass Daradji</strong> (dès <strong>2 000 FCFA / mois</strong> par Wave ou Orange Money) pour débloquer l’Assistant IA (explications étape par étape en français et wolof, photo d’exercice) et tous les corrigés de TD.
          </p>
          <div class="cluster" style="justify-content:center;flex-wrap:wrap;margin-top:0.5rem;">
            <a href="#/tarifs" class="btn btn-primary">Activer mon Pass Daradji (Wave / Orange Money) →</a>
            <a href="#/app" class="btn btn-outline btn-sm">Retour aux cours gratuits</a>
          </div>
        </article>
      </div>
    `;
  }

  const { profile } = store.getState();
  const firstName = displayFirstName(getCurrentUser(), profile) || 'Élève';
  const ctx = buildAssistantContext(store, {
    lessonId: params.lecon || null,
    classId: params.classe || null,
    subjectId: params.matiere || null
  });
  const threads = loadRecentThreads();
  const activeThread = threads.find((t) => t.id === activeThreadId) || null;
  const messages = activeThread?.messages || [];
  const adminUnlimited = isAdminBypassActive();
  const passUnlimited = isCloudPassActive();
  const isUnlimited = adminUnlimited || passUnlimited;
  const credits = isUnlimited ? MAX_FREE_CREDITS : getRemainingCredits();
  const creditPct = isUnlimited ? 100 : Math.round((credits / MAX_FREE_CREDITS) * 100);
  const prefillPrompt = params.prompt || '';

  return `
    <div class="assistant-page-wrap">
      <div class="container">
        <div class="assistant-page-layout" id="assistant-page-layout">
          <aside class="assistant-sidebar" id="assistant-sidebar" aria-label="Historique des discussions (24 h)">
            <div class="assistant-sidebar-head">
              <strong style="font-size:0.95rem;">Tes discussions (24 h)</strong>
              <button type="button" id="assistant-sidebar-close" class="btn btn-outline btn-sm assistant-mobile-only" aria-label="Fermer l’historique">
                ${renderIcon('close', { size: 15 })}
              </button>
            </div>

            <button type="button" id="assistant-new-chat-btn" class="assistant-new-chat-btn">
              + Nouvelle discussion
            </button>

            <div class="assistant-threads-list" id="assistant-threads-list">
              ${
                threads.length
                  ? threads
                      .map(
                        (t) => `
                        <button
                          type="button"
                          class="assistant-thread-item ${activeThread?.id === t.id ? 'is-active' : ''}"
                          data-thread-id="${escapeHtml(t.id)}"
                        >
                          <span class="assistant-thread-title">${escapeHtml(t.title || 'Discussion')}</span>
                          <span class="assistant-thread-meta">${escapeHtml(formatRelativeAge(t.updatedAt))} · ${(t.messages || []).length} msg</span>
                        </button>
                      `
                      )
                      .join('')
                  : `<p class="muted" style="font-size:0.84rem;padding:0.5rem 0.25rem;">Aucune discussion récente. Pose ta première question à droite.</p>`
              }
            </div>

            <p class="assistant-privacy-note">
              Tes discussions restent sur cet appareil pendant 24 h, puis disparaissent. Les photos d’exercices ne sont pas conservées.
            </p>
          </aside>

          <section class="assistant-main-pane" id="assistant-main" aria-label="Espace de conversation">
            <header class="assistant-page-header">
              <div class="cluster" style="min-width:0;">
                <button
                  type="button"
                  id="assistant-history-toggle"
                  class="btn btn-outline btn-sm assistant-mobile-only"
                  aria-label="Ouvrir l’historique des discussions"
                >
                  ${renderIcon('list', { size: 16 })}
                  <span>24 h</span>
                </button>
                <div class="assistant-kora-avatar" aria-hidden="true">
                  ${renderIcon('sparkles', { size: 18 })}
                </div>
                <div style="min-width:0;">
                  <strong class="assistant-kora-name">Assistant Daradji</strong>
                  <div class="assistant-kora-sub">Ton tuteur d’étude IA</div>
                </div>
              </div>

              <div class="cluster" style="flex-wrap:wrap;">
                <span class="assistant-context-badge" id="assistant-context-badge">${escapeHtml(ctx.badgeLabel)}</span>
                <label class="assistant-coach-toggle" style="margin:0;">
                  <input type="checkbox" id="assistant-page-coach-toggle" ${coachMode ? 'checked' : ''} />
                  <span>Mode Coach</span>
                </label>
                <div class="assistant-credits-box" aria-label="Crédits restants">
                  <span class="assistant-credits-label" id="assistant-credits-label">${adminUnlimited ? 'Mode Admin · Illimité' : passUnlimited ? 'Pass Daradji · Illimité' : `${credits} question${credits > 1 ? 's' : ''} restante${credits > 1 ? 's' : ''}`}</span>
                  <div class="assistant-credits-track">
                    <div class="assistant-credits-fill" id="assistant-credits-fill" style="width:${creditPct}%;"></div>
                  </div>
                </div>
                ${
                  adminUnlimited
                    ? '<span class="badge badge-violet">Pass Admin</span>'
                    : passUnlimited
                      ? '<span class="badge badge-success">Pass Daradji</span>'
                      : '<a href="#/tarifs" id="assistant-credits-btn" class="btn btn-coral btn-sm">+ Crédits</a>'
                }
              </div>
            </header>

            <div class="assistant-page-body" id="assistant-page-body">
              ${
                messages.length === 0
                  ? `<div class="assistant-welcome" id="assistant-welcome">
                      <div class="assistant-welcome-badge" aria-hidden="true">
                        ${renderIcon('sparkles', { size: 28 })}
                      </div>
                      <h1>Bonjour ${escapeHtml(firstName)} !</h1>
                      <p class="assistant-welcome-sub">
                        Je suis ton assistant d’étude Daradji. Je t’aide à comprendre tes cours et à résoudre tes exercices, étape par étape. Écris ta question ou prends en photo ton exercice.
                      </p>

                      <div class="assistant-welcome-pills" role="group" aria-label="Suggestions rapides">
                        <button type="button" class="assistant-welcome-pill" data-welcome-prompt="Explique plus simplement la leçon">
                          ${renderIcon('book', { size: 17 })}
                          <span>Expliquer une leçon</span>
                        </button>
                        <button type="button" class="assistant-welcome-pill" data-welcome-action="photo">
                          ${renderIcon('camera', { size: 17 })}
                          <span>Résoudre en photo</span>
                        </button>
                        <button type="button" class="assistant-welcome-pill" data-welcome-prompt="Donne-moi un indice (sans la réponse) et une méthode claire">
                          ${renderIcon('compass', { size: 17 })}
                          <span>Une méthode</span>
                        </button>
                        <button type="button" class="assistant-welcome-pill" data-welcome-prompt="Donne un exercice type examen pour me faire réviser">
                          ${renderIcon('exercises', { size: 17 })}
                          <span>Me faire réviser</span>
                        </button>
                      </div>

                      <div class="cluster" style="justify-content:center;margin-top:0.2rem;">
                        <button type="button" class="btn btn-outline btn-sm" data-welcome-prompt="Explique en wolof">
                          Expliquer en wolof
                        </button>
                      </div>

                      <p class="assistant-photo-tip">
                        ${renderIcon('lightbulb', { size: 15 })}
                        <span>Pour une bonne photo : bien éclairée, droite, texte lisible, un seul exercice à la fois.</span>
                      </p>
                    </div>`
                  : `<div class="assistant-page-messages" id="assistant-page-messages">
                      ${messages
                        .map((msg, idx) => {
                          const memImg = activeThread ? sessionPhotoImages.get(`${activeThread.id}:${idx}`) : '';
                          return renderMessageBubble(memImg ? { ...msg, imageDataUrl: memImg } : msg);
                        })
                        .join('')}
                    </div>`
              }
            </div>

            ${
              messages.length > 0
                ? `<div class="assistant-suggestions" id="assistant-quick-chips" role="group" aria-label="Actions rapides" style="padding:0.45rem 1.15rem 0;">
                    <button type="button" class="btn btn-outline btn-sm assistant-chip" data-welcome-prompt="Explique plus simplement">Expliquer simplement</button>
                    <button type="button" class="btn btn-outline btn-sm assistant-chip" data-welcome-prompt="Explique en wolof">Expliquer en wolof</button>
                    <button type="button" class="btn btn-outline btn-sm assistant-chip" data-welcome-prompt="Donne-moi un indice (sans la réponse)">Donner un indice</button>
                    <button type="button" class="btn btn-outline btn-sm assistant-chip" data-welcome-prompt="Donne un exercice type examen">Exercice type examen</button>
                  </div>`
                : ''
            }

            <div id="assistant-page-photo-preview" class="assistant-photo-preview" hidden>
              <img id="assistant-page-photo-thumb" src="" alt="Aperçu de l’exercice" />
              <span class="muted" style="font-size:0.82rem;flex:1;">Photo prête (non conservée après fermeture)</span>
              <button type="button" id="assistant-page-photo-clear" class="btn btn-outline btn-sm" aria-label="Retirer la photo">×</button>
            </div>

            <footer class="assistant-page-footer">
              <form id="assistant-page-form" class="assistant-page-form">
                <input type="file" id="assistant-page-photo-input" accept="image/*" capture="environment" hidden />
                <button
                  type="button"
                  id="assistant-page-photo-btn"
                  class="assistant-photo-square-btn"
                  aria-label="Prendre en photo un exercice"
                  title="Prendre en photo un exercice"
                >
                  ${renderIcon('camera', { size: 19 })}
                </button>
                <input
                  type="text"
                  id="assistant-page-input"
                  class="assistant-page-input"
                  placeholder="Écris ta question..."
                  value="${escapeHtml(prefillPrompt)}"
                  autocomplete="off"
                />
                <button type="submit" id="assistant-page-submit" class="btn btn-primary assistant-send-btn" aria-label="Envoyer">
                  ${renderIcon('arrowUp', { size: 18 })}
                </button>
              </form>
              <p class="assistant-disclaimer">
                L’assistant est une IA : il peut se tromper. Vérifie avec ton professeur pour tes devoirs notés.
              </p>
            </footer>
          </section>
        </div>
      </div>
    </div>
  `;
}

export function bindAssistantPageView(container, store, params = {}, rerender = () => {}) {
  if (isAssistantBlocked()) return;
  const sidebar = container.querySelector('#assistant-sidebar');
  const historyToggle = container.querySelector('#assistant-history-toggle');
  const sidebarClose = container.querySelector('#assistant-sidebar-close');
  const newChatBtn = container.querySelector('#assistant-new-chat-btn');
  const coachToggle = container.querySelector('#assistant-page-coach-toggle');
  const form = container.querySelector('#assistant-page-form');
  const input = container.querySelector('#assistant-page-input');
  const photoBtn = container.querySelector('#assistant-page-photo-btn');
  const photoInput = container.querySelector('#assistant-page-photo-input');
  const photoPreview = container.querySelector('#assistant-page-photo-preview');
  const photoThumb = container.querySelector('#assistant-page-photo-thumb');
  const photoClear = container.querySelector('#assistant-page-photo-clear');
  const bodyEl = container.querySelector('#assistant-page-body');

  let pendingImageUrl = '';

  const ctx = buildAssistantContext(store, {
    lessonId: params.lecon || null,
    classId: params.classe || null,
    subjectId: params.matiere || null
  });

  coachToggle?.addEventListener('change', () => {
    coachMode = Boolean(coachToggle.checked);
    showToast(coachMode ? 'Mode Coach activé (indices étape par étape).' : 'Mode Réponse directe activé.');
  });

  historyToggle?.addEventListener('click', () => sidebar?.classList.add('is-open'));
  sidebarClose?.addEventListener('click', () => sidebar?.classList.remove('is-open'));

  newChatBtn?.addEventListener('click', () => {
    activeThreadId = null;
    sidebar?.classList.remove('is-open');
    rerender();
  });

  container.querySelectorAll('[data-thread-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeThreadId = btn.dataset.threadId;
      sidebar?.classList.remove('is-open');
      rerender();
    });
  });

  const sendPrompt = async (rawText, imageUrl = '') => {
    const clean = (rawText || '').trim();
    if (!clean && !imageUrl) return;
    // Garde-fou : aucune réponse, même locale, pendant une épreuve.
    if (isAssistantBlocked()) {
      showToast(ASSISTANT_PAUSED_MESSAGE, 6000);
      return;
    }

    const threads = loadRecentThreads();
    let thread = threads.find((t) => t.id === activeThreadId);
    if (!thread) {
      thread = {
        id: `thr-${Date.now().toString(36)}`,
        title: (clean || 'Exercice en photo').slice(0, 46),
        createdAt: Date.now(),
        updatedAt: Date.now(),
        messages: []
      };
      threads.unshift(thread);
      activeThreadId = thread.id;
    }

    const userMsgIdx = thread.messages.length;
    const userText = clean || 'Voici la photo de mon exercice : peux-tu m’aider à le résoudre ?';
    thread.messages.push({ role: 'user', text: userText });
    if (imageUrl) {
      sessionPhotoImages.set(`${thread.id}:${userMsgIdx}`, imageUrl);
    }

    let reply = '';
    if (typeof fetch === 'function' && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
      try {
        const res = await apiFetch('/api/daraji/ai-chat', {
          method: 'POST',
          body: {
            messages: toChatHistory(thread.messages),
            coachMode,
            lessonContext: String(ctx.badgeLabel || '').slice(0, 140) || undefined
          }
        });
        if (res.ok) {
          const data = res.data;
          if (data?.reply) reply = String(data.reply);
          if (typeof data?.remaining === 'number') {
            try {
              localStorage.setItem(CREDITS_KEY, String(data.remaining));
            } catch {
              // ignore
            }
          }
        } else if (res.status === 401 || res.status === 403) {
          // Session expirée ou Pass terminé : l'assistant est réservé au Pass Daradji.
          showToast(
            res.status === 401
              ? 'Connecte-toi pour utiliser l’assistant du Pass Daradji.'
              : 'L’Assistant Daradji est réservé au Pass Daradji. Active ton Pass pour continuer.'
          );
          return;
        } else if (res.data?.error === 'AI_PAUSED') {
          // Suspendu par un administrateur : on le dit, puis repli sur le moteur local ci-dessous.
          showToast('L’assistant est momentanément suspendu. Réponse limitée en attendant.');
        }
      } catch {
        // Repli transparent vers le moteur local hors ligne / statique
      }
    }

    if (!reply) {
      reply = generateAssistantReply(userText, store, ctx, {
        coachMode,
        hasImage: Boolean(imageUrl)
      });
      if (!isAdminBypassActive() && !isCloudPassActive()) {
        consumeCredit();
      }
    }

    thread.messages.push({ role: 'bot', text: reply });
    thread.updatedAt = Date.now();

    saveRecentThreads(threads);
    pendingImageUrl = '';
    rerender();
  };

  container.querySelectorAll('[data-welcome-prompt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sendPrompt(btn.dataset.welcomePrompt);
    });
  });

  container.querySelectorAll('[data-welcome-action="photo"]').forEach((btn) => {
    btn.addEventListener('click', () => photoInput?.click());
  });

  photoBtn?.addEventListener('click', () => photoInput?.click());

  photoInput?.addEventListener('change', () => {
    const file = photoInput.files?.[0];
    if (!file) return;
    const check = validateImageFile(file);
    if (!check.ok) {
      photoInput.value = '';
      showToast(check.error);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const safeUrl = sanitizeImageDataUrl(String(reader.result || ''));
      if (!safeUrl) {
        showToast('Image invalide.');
        return;
      }
      pendingImageUrl = safeUrl;
      if (photoThumb) photoThumb.src = pendingImageUrl;
      if (photoPreview) photoPreview.hidden = false;
    };
    reader.readAsDataURL(file);
  });

  photoClear?.addEventListener('click', () => {
    pendingImageUrl = '';
    if (photoInput) photoInput.value = '';
    if (photoPreview) photoPreview.hidden = true;
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input?.value || '';
    if (!val.trim() && !pendingImageUrl) {
      showToast('Écris une question ou ajoute une photo d’exercice.');
      return;
    }
    sendPrompt(val, pendingImageUrl);
  });

  if (bodyEl) {
    bodyEl.scrollTop = bodyEl.scrollHeight;
  }
}
