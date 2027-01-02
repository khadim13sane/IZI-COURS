import { renderIcon } from './icons.js';
import { showToast } from './toast.js';
import { escapeHtml } from '../utils/dom.js';
import {
  syncLocalToCloud,
  signInWithGoogle,
  signInWithEmail,
  signUpWithEmail,
  verifyEmail,
  resendVerification,
  requestPasswordReset,
  resetPassword,
  getCurrentUser
} from '../lib/cloud.js';
import { API_BASE } from '../lib/apiClient.js';

const SOFT_PROMPT_DISMISS_KEY = 'daraji_soft_auth_dismiss_until_v1';
const FORTY_EIGHT_HOURS_MS = 48 * 60 * 60 * 1000;
const PASSWORD_MIN_LENGTH = 10;
const VERIFY_CODE_LENGTH = 8;

let authModalOpen = false;
let authModalOptions = {
  context: '',
  requiredForPass: false,
  onSuccess: null
};
let authStep = 'form';
let authMode = 'login';
let pendingEmail = '';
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

/**
 * Adresse de la page de connexion d'izikit (même domaine en production grâce aux
 * réécritures de vercel.json), avec ?next= pour revenir sur la page actuelle.
 */
export function authPageUrl(options = {}, base = API_BASE, here = window.location.href) {
  const next = `next=${encodeURIComponent(here)}`;
  const email = typeof options.verifyEmail === 'string' ? options.verifyEmail.trim() : '';
  if (email) return `${base}/verify-email?email=${encodeURIComponent(email)}&${next}`;
  return `${base}/${options.mode === 'signup' ? 'signup' : 'login'}?${next}`;
}

/** Toute connexion passe par la page de connexion DaradjiSN, puis revient ici. */
export function openAuthModal(options = {}) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    showToast('Connecte-toi à internet pour te connecter à ton compte.');
    return;
  }
  if (typeof window !== 'undefined' && window.location) {
    window.location.assign(authPageUrl(options));
    return;
  }
  openAuthModalInPlace(options);
}

/** Ancienne fenêtre de connexion intégrée, conservée pour un retour arrière simple. */
function openAuthModalInPlace(options = {}) {
  authModalOpen = true;
  authModalOptions = {
    // Raison de l'ouverture (ex. score de quiz à sauvegarder), affichée sous le titre.
    context: typeof options.title === 'string' ? options.title : '',
    requiredForPass: Boolean(options.requiredForPass),
    onSuccess: typeof options.onSuccess === 'function' ? options.onSuccess : null
  };
  authMode = options.mode === 'signup' ? 'signup' : 'login';
  pendingEmail = typeof options.verifyEmail === 'string' ? options.verifyEmail.trim() : '';
  authStep = pendingEmail ? 'verify' : 'form';
  renderIntoRoot();
}

function renderIntoRoot() {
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
  authStep = 'form';
  authMode = 'login';
  pendingEmail = '';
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

function renderVerifyStep() {
  return `
    <div class="auth-modal-backdrop" id="auth-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
      <div class="auth-modal-card stack-md">
        <div class="cluster" style="justify-content:space-between;align-items:flex-start;">
          <span class="badge badge-violet">Vérification de l’email</span>
          <button type="button" id="auth-modal-close" class="btn btn-outline btn-sm" aria-label="Fermer la fenêtre de connexion">
            ${renderIcon('close', { size: 15 })}
          </button>
        </div>
        <div class="stack-sm">
          <h2 id="auth-modal-title" style="margin:0;font-size:1.3rem;">Code reçu par email</h2>
          <p class="muted" style="margin:0;font-size:0.9rem;line-height:1.5;">
            Nous avons envoyé un code de ${VERIFY_CODE_LENGTH} caractères à <strong>${escapeHtml(pendingEmail)}</strong>.
            Pense à regarder dans les spams. Si cette adresse a déjà un compte, tu reçois plutôt un email
            qui te le rappelle : reviens alors en arrière et choisis « Se connecter ».
          </p>
        </div>
        <form id="auth-verify-form" class="stack-sm">
          <div class="form-field">
            <label for="auth-verify-code">Code de vérification</label>
            <input
              id="auth-verify-code"
              name="code"
              type="text"
              class="input"
              required
              maxlength="12"
              autocomplete="one-time-code"
              autocapitalize="characters"
              spellcheck="false"
              placeholder="Ex. 7K2M9QXA"
              style="letter-spacing:0.18em;text-transform:uppercase;"
            />
          </div>
          <div class="cluster" style="justify-content:space-between;flex-wrap:wrap;margin-top:0.25rem;">
            <button type="submit" id="auth-verify-btn" class="btn btn-primary btn-sm">Valider</button>
            <button type="button" id="auth-resend-btn" class="btn btn-soft btn-sm">Renvoyer le code</button>
          </div>
        </form>
        <div style="text-align:center;">
          <button type="button" id="auth-verify-back-btn" class="btn btn-outline btn-sm">Retour</button>
        </div>
      </div>
    </div>
  `;
}

function renderStepShell(badge, title, intro, body) {
  return `
    <div class="auth-modal-backdrop" id="auth-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
      <div class="auth-modal-card stack-md">
        <div class="cluster" style="justify-content:space-between;align-items:flex-start;">
          <span class="badge badge-violet">${badge}</span>
          <button type="button" id="auth-modal-close" class="btn btn-outline btn-sm" aria-label="Fermer la fenêtre de connexion">
            ${renderIcon('close', { size: 15 })}
          </button>
        </div>
        <div class="stack-sm">
          <h2 id="auth-modal-title" style="margin:0;font-size:1.3rem;">${title}</h2>
          <p class="muted" style="margin:0;font-size:0.9rem;line-height:1.5;">${intro}</p>
        </div>
        ${body}
        <div style="text-align:center;">
          <button type="button" id="auth-forgot-back-btn" class="btn btn-outline btn-sm">Retour</button>
        </div>
      </div>
    </div>
  `;
}

function renderForgotEmailStep() {
  return renderStepShell(
    'Mot de passe oublié',
    'Recevoir un code',
    'Saisis l’adresse email de ton compte DaradjiSN : nous t’envoyons un code pour choisir un nouveau mot de passe.',
    `<form id="auth-forgot-form" class="stack-sm">
          <div class="form-field">
            <label for="auth-forgot-email">Adresse email</label>
            <input id="auth-forgot-email" name="email" type="email" class="input" required
              placeholder="eleve@exemple.sn" autocomplete="email" value="${escapeHtml(pendingEmail)}" />
          </div>
          <button type="submit" id="auth-forgot-btn" class="btn btn-primary btn-sm">Envoyer le code</button>
        </form>`
  );
}

function renderForgotCodeStep() {
  return renderStepShell(
    'Mot de passe oublié',
    'Nouveau mot de passe',
    `Si un compte existe pour <strong>${escapeHtml(pendingEmail)}</strong>, un code de ${VERIFY_CODE_LENGTH} caractères vient d’y être envoyé. Pense à regarder dans les spams.`,
    `<form id="auth-reset-form" class="stack-sm">
          <div class="form-field">
            <label for="auth-reset-code">Code reçu par email</label>
            <input id="auth-reset-code" name="code" type="text" class="input" required maxlength="12"
              autocomplete="one-time-code" autocapitalize="characters" spellcheck="false"
              placeholder="Ex. 7K2M9QXA" style="letter-spacing:0.18em;text-transform:uppercase;" />
          </div>
          <div class="form-field">
            <label for="auth-reset-password">Nouveau mot de passe (${PASSWORD_MIN_LENGTH} caractères minimum)</label>
            <input id="auth-reset-password" name="newPassword" type="password" class="input" required
              minlength="${PASSWORD_MIN_LENGTH}" placeholder="••••••••••" autocomplete="new-password" />
          </div>
          <div class="cluster" style="justify-content:space-between;flex-wrap:wrap;margin-top:0.25rem;">
            <button type="submit" id="auth-reset-btn" class="btn btn-primary btn-sm">Changer le mot de passe</button>
            <button type="button" id="auth-forgot-resend-btn" class="btn btn-soft btn-sm">Renvoyer le code</button>
          </div>
        </form>`
  );
}

function renderSignupExtraFields(store) {
  const { profile, classes } = store.getState();
  // Le profil de démonstration (Awa Ndiaye) ne doit pas pré-remplir l'inscription.
  const isDemoProfile = profile?.firstName === 'Awa';
  const safeFirstName = profile?.firstName && !isDemoProfile ? profile.firstName : '';
  const safeLastName = profile?.lastName && !isDemoProfile ? profile.lastName : '';
  const activeClassId = profile?.classId || '3eme';
  return `
            <div class="grid grid-2" style="gap:0.55rem;">
              <div class="form-field">
                <label for="auth-first-name">Prénom</label>
                <input id="auth-first-name" name="firstName" type="text" class="input" maxlength="80"
                  value="${escapeHtml(safeFirstName)}" placeholder="Ex. Moussa, Fatou..." autocomplete="given-name" />
              </div>
              <div class="form-field">
                <label for="auth-last-name">Nom</label>
                <input id="auth-last-name" name="lastName" type="text" class="input" maxlength="80"
                  value="${escapeHtml(safeLastName)}" placeholder="Ex. Diop, Ndiaye..." autocomplete="family-name" />
              </div>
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
            </div>`;
}

function renderAuthModalInner(store) {
  if (!authModalOpen) return '';
  if (authStep === 'verify') return renderVerifyStep();
  if (authStep === 'forgot-email') return renderForgotEmailStep();
  if (authStep === 'forgot-code') return renderForgotCodeStep();
  const isSignup = authMode === 'signup';
  const title = isSignup ? 'Créer un compte' : 'Connexion';
  const subtitle = isSignup
    ? 'Gratuit. Tes cours, tes XP et tes quiz te suivent sur tous tes téléphones.'
    : 'Content de te revoir.';

  return `
    <div class="auth-modal-backdrop" id="auth-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
      <div class="auth-modal-card stack-md">
        <div class="auth-header">
          <div class="stack-sm" style="min-width:0;">
            ${authModalOptions.requiredForPass ? '<span class="badge badge-violet">Pass Daradji · Compte requis</span>' : ''}
            <h2 id="auth-modal-title" class="auth-title">${title}</h2>
            <p class="muted auth-subtitle">${subtitle}</p>
          </div>
          <button type="button" id="auth-modal-close" class="btn btn-outline btn-sm" aria-label="Fermer la fenêtre de connexion">
            ${renderIcon('close', { size: 15 })}
          </button>
        </div>

        ${authModalOptions.context ? `<p class="auth-context">${escapeHtml(authModalOptions.context)}</p>` : ''}

        <button type="button" id="auth-google-btn" class="btn auth-google-btn">
          ${renderGoogleLogoSvg()}
          <span>Continuer avec Google</span>
        </button>

        <div class="auth-divider" role="separator"><span>OU</span></div>

        <form id="auth-email-form" class="stack-sm" data-auth-mode="${isSignup ? 'signup' : 'login'}">
          ${isSignup ? renderSignupExtraFields(store) : ''}
          <div class="form-field">
            <label for="auth-email-input">Email</label>
            <input id="auth-email-input" name="email" type="email" class="input" required
              placeholder="eleve@exemple.sn" autocomplete="email" value="${escapeHtml(pendingEmail)}" />
          </div>
          <div class="form-field">
            <label for="auth-password-input">Mot de passe${isSignup ? ` (${PASSWORD_MIN_LENGTH} caractères minimum)` : ''}</label>
            <input id="auth-password-input" name="password" type="password" class="input" required
              ${isSignup ? `minlength="${PASSWORD_MIN_LENGTH}"` : ''} placeholder="••••••••••"
              autocomplete="${isSignup ? 'new-password' : 'current-password'}" />
          </div>
          <button type="submit" id="auth-email-submit-btn" class="btn btn-primary auth-submit-btn">
            ${isSignup ? 'Créer mon compte' : 'Se connecter'}
          </button>
        </form>

        ${
          isSignup
            ? `<p class="muted auth-note">Collecte minimale (respect des mineurs) : uniquement ton prénom et ta classe. Tes progrès invités sont transférés automatiquement.</p>`
            : `<div class="auth-links"><a href="#" id="auth-forgot-link" class="auth-link">Mot de passe oublié ?</a></div>`
        }

        <div class="auth-links auth-switch">
          ${
            isSignup
              ? `Déjà un compte ? <a href="#" id="auth-switch-mode" class="auth-link" data-target-mode="login">Se connecter</a>`
              : `Pas encore de compte ? <a href="#" id="auth-switch-mode" class="auth-link" data-target-mode="signup">Créer un compte</a>`
          }
        </div>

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
      scope.querySelector('#auth-email-input')?.focus();
    } else {
      showToast('Redirection vers Google...');
    }
  });

  const handleEmailAuth = async (mode) => {
    const form = scope.querySelector('#auth-email-form');
    const email = (form?.querySelector('#auth-email-input')?.value || '').trim();
    const password = form?.querySelector('#auth-password-input')?.value || '';
    const firstName = (form?.querySelector('#auth-first-name')?.value || '').trim();
    const lastName = (form?.querySelector('#auth-last-name')?.value || '').trim();
    const classId = form?.querySelector('#auth-class-select')?.value || '';

    if (!email || !password) {
      showToast('Saisis ton email et ton mot de passe.');
      return;
    }
    if (mode === 'signup' && password.length < PASSWORD_MIN_LENGTH) {
      showToast(`Choisis un mot de passe d’au moins ${PASSWORD_MIN_LENGTH} caractères.`);
      return;
    }

    // Sauvegarde locale minimale (Prénom + Classe) avant la fusion avec le compte
    if (firstName || lastName || classId) {
      const cls = store.getClassById(classId);
      store.updateProfile({
        ...(firstName ? { firstName } : {}),
        ...(lastName ? { lastName } : {}),
        ...(classId ? { classId, seriesLabel: cls?.name || classId } : {})
      });
    }

    const res =
      mode === 'signup'
        ? await signUpWithEmail(email, password, firstName, lastName, classId)
        : await signInWithEmail(email, password);

    if (!res.ok) {
      if (res.code === 'EMAIL_NOT_VERIFIED') {
        await resendVerification(email);
        goToVerifyStep(email, store, rerender);
        showToast('Ton email n’est pas encore vérifié : un nouveau code vient de t’être envoyé.');
        return;
      }
      showToast(res.error || 'Échec de connexion. Vérifie tes identifiants.');
      return;
    }

    if (mode === 'signup') {
      goToVerifyStep(email, store, rerender);
      showToast('Compte créé. Saisis le code reçu par email pour l’activer.');
      return;
    }

    await finishSignedIn(store, rerender, 'Connecté ! Ta progression est synchronisée.');
  };

  scope.querySelector('#auth-email-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = scope.querySelector('#auth-email-submit-btn');
    if (btn) btn.disabled = true;
    try {
      await handleEmailAuth(authMode === 'signup' ? 'signup' : 'login');
    } finally {
      if (btn && btn.isConnected) btn.disabled = false;
    }
  });

  scope.querySelector('#auth-switch-mode')?.addEventListener('click', (e) => {
    e.preventDefault();
    pendingEmail = (scope.querySelector('#auth-email-input')?.value || '').trim();
    authMode = e.currentTarget.dataset.targetMode === 'signup' ? 'signup' : 'login';
    renderIntoRoot();
  });

  scope.querySelector('#auth-verify-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = scope.querySelector('#auth-verify-code');
    const code = (input?.value || '').replace(/[\s-]/g, '');
    if (code.length !== VERIFY_CODE_LENGTH) {
      showToast(`Le code fait ${VERIFY_CODE_LENGTH} caractères.`);
      return;
    }
    const btn = scope.querySelector('#auth-verify-btn');
    if (btn) btn.disabled = true;
    const res = await verifyEmail(pendingEmail, code);
    if (btn) btn.disabled = false;
    if (!res.ok) {
      showToast(res.error || 'Code invalide ou expiré.');
      return;
    }
    await finishSignedIn(store, rerender, 'Email vérifié, tu es connecté. Ta progression est sauvegardée.');
  });

  scope.querySelector('#auth-resend-btn')?.addEventListener('click', async () => {
    const res = await resendVerification(pendingEmail);
    showToast(res.ok ? 'Nouveau code envoyé. Regarde aussi dans les spams.' : res.error || 'Renvoi impossible.');
  });

  scope.querySelector('#auth-forgot-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    pendingEmail = (scope.querySelector('#auth-email-input')?.value || '').trim();
    authStep = 'forgot-email';
    renderIntoRoot();
  });

  scope.querySelector('#auth-forgot-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = (scope.querySelector('#auth-forgot-email')?.value || '').trim();
    if (!email) {
      showToast('Saisis ton adresse email.');
      return;
    }
    const btn = scope.querySelector('#auth-forgot-btn');
    if (btn) btn.disabled = true;
    const res = await requestPasswordReset(email);
    if (btn) btn.disabled = false;
    if (!res.ok) {
      showToast(res.error || 'Envoi du code impossible pour le moment.');
      return;
    }
    pendingEmail = email;
    authStep = 'forgot-code';
    renderIntoRoot();
  });

  scope.querySelector('#auth-reset-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const code = (scope.querySelector('#auth-reset-code')?.value || '').replace(/[\s-]/g, '');
    const newPassword = scope.querySelector('#auth-reset-password')?.value || '';
    if (code.length !== VERIFY_CODE_LENGTH) {
      showToast(`Le code fait ${VERIFY_CODE_LENGTH} caractères.`);
      return;
    }
    if (newPassword.length < PASSWORD_MIN_LENGTH) {
      showToast(`Choisis un mot de passe d’au moins ${PASSWORD_MIN_LENGTH} caractères.`);
      return;
    }
    const btn = scope.querySelector('#auth-reset-btn');
    if (btn) btn.disabled = true;
    const res = await resetPassword(pendingEmail, code, newPassword);
    if (btn) btn.disabled = false;
    if (!res.ok) {
      showToast(res.error || 'Réinitialisation impossible pour le moment.');
      return;
    }
    await finishSignedIn(store, rerender, 'Mot de passe changé, tu es connecté.');
  });

  scope.querySelector('#auth-forgot-resend-btn')?.addEventListener('click', async () => {
    const res = await requestPasswordReset(pendingEmail);
    showToast(res.ok ? 'Nouveau code envoyé. Regarde aussi dans les spams.' : res.error || 'Renvoi impossible.');
  });

  scope.querySelector('#auth-forgot-back-btn')?.addEventListener('click', () => {
    authStep = 'form';
    renderIntoRoot();
  });

  scope.querySelector('#auth-verify-back-btn')?.addEventListener('click', () => {
    authStep = 'form';
    renderIntoRoot();
  });
}

function goToVerifyStep(email, store, rerender) {
  pendingEmail = email;
  authStep = 'verify';
  activeStoreRef = store;
  activeRerenderRef = rerender;
  renderIntoRoot();
}

async function finishSignedIn(store, rerender, message) {
  await syncLocalToCloud(store);
  const cb = authModalOptions.onSuccess;
  closeAuthModal();
  showToast(message);
  rerender();
  if (typeof cb === 'function') {
    cb();
  }
}

export function bindAuthModal(container, store, rerender) {
  activeStoreRef = store;
  activeRerenderRef = rerender;
  const root = container.querySelector('#daraji-auth-modal-root');
  if (root && authModalOpen) {
    bindAuthModalEvents(root, store, rerender);
  }
}
