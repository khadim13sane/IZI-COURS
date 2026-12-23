import { renderIcon } from './icons.js';
import { showToast } from './toast.js';
import { escapeHtml } from '../utils/dom.js';
import {
  signInWithGoogle,
  signInWithEmail,
  signUpWithEmail,
  syncLocalToSupabase,
  getCurrentUser
} from '../lib/supabase.js';

const SOFT_PROMPT_DISMISS_KEY = 'daraji_soft_auth_dismiss_until_v1';
const FORTY_EIGHT_HOURS_MS = 48 * 60 * 60 * 1000;

let authModalOpen = false;
let authModalOptions = {
  title: 'Sauvegarde ta progression sur DaradjiSN',
  subtitle: 'Connecte-toi en 1 clic pour retrouver tes cours, tes XP, tes scores de quiz et tes TD sur tous tes téléphones.',
  requiredForPass: false,
  onSuccess: null
};
let activeStoreRef = null;
let activeRerenderRef = null;

export function shouldShowSoftQuizPrompt() {
  if (getCurrentUser()) return false;
  try {
    if (typeof localStorage === 'undefined') return true;
    const until = Number(localStorage.getItem(SOFT_PROMPT_DISMISS_KEY) || 0);
    return !until || Date.now() > until;
  } catch {
    return true;
  }
}

export function dismissSoftQuizPrompt48h() {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SOFT_PROMPT_DISMISS_KEY, String(Date.now() + FORTY_EIGHT_HOURS_MS));
    }
  } catch {
    // ignore
  }
}

export function openAuthModal(options = {}) {
  authModalOpen = true;
  authModalOptions = {
    title: options.title || 'Sauvegarde ta progression sur DaradjiSN',
    subtitle:
      options.subtitle ||
      'Connecte-toi en 1 clic pour retrouver tes cours, tes XP, tes scores de quiz et tes TD sur tous tes téléphones.',
    requiredForPass: Boolean(options.requiredForPass),
    onSuccess: typeof options.onSuccess === 'function' ? options.onSuccess : null
  };

  if (typeof document !== 'undefined') {
    const existing = document.getElementById('daraji-auth-modal-root');
    if (existing && activeStoreRef) {
      existing.innerHTML = renderAuthModalInner(activeStoreRef);
      bindAuthModalEvents(existing, activeStoreRef, activeRerenderRef || (() => {}));
      return;
    }
  }
  if (typeof activeRerenderRef === 'function') {
    activeRerenderRef();
  }
}

export function closeAuthModal() {
  authModalOpen = false;
  if (typeof document !== 'undefined') {
    const existing = document.getElementById('daraji-auth-modal-root');
    if (existing) existing.innerHTML = '';
  }
}

function renderGoogleLogoSvg() {
  return `
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"/>
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.09A12 12 0 0 0 12 24z"/>
      <path fill="#FBBC05" d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.28a12 12 0 0 0 0 10.76l4-3.09z"/>
      <path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.62l4 3.09c.95-2.84 3.6-4.95 6.72-4.95z"/>
    </svg>
  `;
}

function renderAuthModalInner(store) {
  if (!authModalOpen) return '';
  const { profile, classes } = store.getState();
  const safeFirstName = profile?.firstName && profile.firstName !== 'Awa' ? profile.firstName : '';
  const activeClassId = profile?.classId || '3eme';

  return `
    <div class="auth-modal-backdrop" id="auth-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
      <div class="auth-modal-card stack-md">
        <div class="cluster" style="justify-content:space-between;align-items:flex-start;">
          <span class="badge badge-violet">${authModalOptions.requiredForPass ? 'Pass Daradji · Compte requis' : 'Compte Daradji gratuit'}</span>
          <button type="button" id="auth-modal-close" class="btn btn-outline btn-sm" aria-label="Fermer la fenêtre de connexion">
            ${renderIcon('close', { size: 15 })}
          </button>
        </div>

        <div class="stack-sm">
          <h2 id="auth-modal-title" style="margin:0;font-size:1.3rem;">${escapeHtml(authModalOptions.title)}</h2>
          <p class="muted" style="margin:0;font-size:0.9rem;line-height:1.5;">
            ${escapeHtml(authModalOptions.subtitle)}
          </p>
        </div>

        <button type="button" id="auth-google-btn" class="btn auth-google-btn">
          ${renderGoogleLogoSvg()}
          <span>Continuer avec Google</span>
        </button>

        <p class="muted" style="margin:0;font-size:0.78rem;text-align:center;">
          Collecte minimale (respect des mineurs) : uniquement ton prénom et ta classe/série. Tes progrès invités sont transférés automatiquement.
        </p>

        <details class="auth-email-details" id="auth-email-details">
          <summary class="auth-email-summary">Ou continuer par Email et mot de passe</summary>
          <form id="auth-email-form" class="stack-sm" style="margin-top:0.85rem;">
            <div class="grid grid-2" style="gap:0.55rem;">
              <div class="form-field">
                <label for="auth-first-name">Prénom</label>
                <input
                  id="auth-first-name"
                  name="firstName"
                  type="text"
                  class="input"
                  value="${escapeHtml(safeFirstName)}"
                  placeholder="Ex. Moussa, Fatou..."
                  autocomplete="given-name"
                />
              </div>
              <div class="form-field">
                <label for="auth-class-select">Classe / Série</label>
                <select id="auth-class-select" name="classId" class="select">
                  ${(classes || [])
                    .map(
                      (c) =>
                        `<option value="${escapeHtml(c.id)}" ${c.id === activeClassId ? 'selected' : ''}>${escapeHtml(c.name)}</option>`
                    )
                    .join('')}
                </select>
              </div>
            </div>

            <div class="form-field">
              <label for="auth-email-input">Adresse email</label>
              <input id="auth-email-input" name="email" type="email" class="input" required placeholder="eleve@exemple.sn" autocomplete="email" />
            </div>

            <div class="form-field">
              <label for="auth-password-input">Mot de passe (6+ caractères)</label>
              <input id="auth-password-input" name="password" type="password" minlength="6" class="input" required placeholder="••••••••" autocomplete="current-password" />
            </div>

            <div class="cluster" style="justify-content:space-between;flex-wrap:wrap;margin-top:0.25rem;">
              <button type="submit" id="auth-email-login-btn" data-auth-mode="login" class="btn btn-primary btn-sm">Se connecter</button>
              <button type="button" id="auth-email-signup-btn" class="btn btn-soft btn-sm">Créer un compte</button>
            </div>
          </form>
        </details>

        ${
          !authModalOptions.requiredForPass
            ? `<div style="text-align:center;">
                <button type="button" id="auth-modal-later-btn" class="btn btn-outline btn-sm">Continuer en invité pour l’instant</button>
              </div>`
            : ''
        }
      </div>
    </div>
  `;
}

export function renderAuthModal(store) {
  activeStoreRef = store;
  return `<div id="daraji-auth-modal-root">${renderAuthModalInner(store)}</div>`;
}

function bindAuthModalEvents(scope, store, rerender) {
  const closeBtn = scope.querySelector('#auth-modal-close');
  const laterBtn = scope.querySelector('#auth-modal-later-btn');
  const backdrop = scope.querySelector('#auth-modal-backdrop');

  const handleClose = () => closeAuthModal();
  closeBtn?.addEventListener('click', handleClose);
  laterBtn?.addEventListener('click', handleClose);
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) handleClose();
  });

  scope.querySelector('#auth-google-btn')?.addEventListener('click', async () => {
    const btn = scope.querySelector('#auth-google-btn');
    if (btn) btn.disabled = true;
    const res = await signInWithGoogle();
    if (!res.ok) {
      if (btn) btn.disabled = false;
      showToast(res.error || 'Connexion Google indisponible. Essaie par email ci-dessous.');
      const details = scope.querySelector('#auth-email-details');
      if (details) details.open = true;
    } else {
      showToast('Redirection vers Google...');
    }
  });

  const handleEmailAuth = async (mode) => {
    const form = scope.querySelector('#auth-email-form');
    const email = (form?.querySelector('#auth-email-input')?.value || '').trim();
    const password = form?.querySelector('#auth-password-input')?.value || '';
    const firstName = (form?.querySelector('#auth-first-name')?.value || '').trim();
    const classId = form?.querySelector('#auth-class-select')?.value || '';

    if (!email || password.length < 6) {
      showToast('Saisis un email valide et un mot de passe d’au moins 6 caractères.');
      return;
    }

    // Sauvegarde locale minimale (Prénom + Classe) avant la fusion Supabase
    if (firstName || classId) {
      const cls = store.getClassById(classId);
      store.updateProfile({
        ...(firstName ? { firstName } : {}),
        ...(classId ? { classId, seriesLabel: cls?.name || classId } : {})
      });
    }

    const res =
      mode === 'signup'
        ? await signUpWithEmail(email, password, firstName)
        : await signInWithEmail(email, password);

    if (!res.ok) {
      showToast(res.error || 'Échec de connexion. Vérifie tes identifiants.');
      return;
    }

    await syncLocalToSupabase(store);
    const cb = authModalOptions.onSuccess;
    closeAuthModal();
    showToast(
      mode === 'signup'
        ? 'Compte créé et progression fusionnée sur DaradjiSN !'
        : 'Connecté ! Ta progression est synchronisée.'
    );
    rerender();
    if (typeof cb === 'function') {
      cb();
    }
  };

  scope.querySelector('#auth-email-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    handleEmailAuth('login');
  });

  scope.querySelector('#auth-email-signup-btn')?.addEventListener('click', () => {
    handleEmailAuth('signup');
  });
}

export function bindAuthModal(container, store, rerender) {
  activeStoreRef = store;
  activeRerenderRef = rerender;
  const root = container.querySelector('#daraji-auth-modal-root');
  if (root && authModalOpen) {
    bindAuthModalEvents(root, store, rerender);
  }
}
