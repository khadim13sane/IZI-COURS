import { store } from './state/store.js';
import { renderAllMath } from './utils/mathFormat.js';
import { renderHeader, bindHeaderEvents, getActiveTheme, applyTheme, syncAssistantButton } from './components/header.js';
import { clearAnimatedHeadline } from './components/animatedHeadline.js';
import { stopLessonAudio } from './components/lessonAudioPlayer.js';
import { renderBottomNav } from './components/bottomNav.js';
import {
  isAssistantBlocked,
  releaseIfRouteLeft,
  setExamLockAdminCheck,
  subscribeExamFocusLock,
  ASSISTANT_PAUSED_MESSAGE,
  ASSISTANT_BACK_MESSAGE
} from './lib/examFocusLock.js';
import { renderClassSidebarShell, bindClassSidebar } from './components/classSidebar.js';
import { renderBackToTop, bindBackToTop } from './components/backToTop.js';
import { renderOnboardingModal, bindOnboardingModal, ONBOARDING_CLASS_OPTIONS } from './components/onboardingModal.js';
import { renderAuthModal, bindAuthModal, authPageUrl } from './components/authModal.js';
import { getSiteSettings, loadSiteSettings } from './lib/siteSettings.js';
import {
  renderPassPaywallModal,
  bindPassPaywallModal,
  openPassPaywallModal
} from './components/passPaywallModal.js';
import { hasActivePass } from './lib/passAccess.js';
import { getLockedClassId, getLockedSeriesId, guardRoute, lockedNotice } from './lib/classAccess.js';
import { ANNALES_PAPERS } from './data/annales.js';
import { renderHomeView, bindHomeEvents } from './views/homeView.js';
import { renderLandingView, bindLandingView } from './views/landingView.js';
import { renderDashboardView, bindDashboardView } from './views/dashboardView.js';
import { renderPassView, bindPassView } from './views/passView.js';
import { renderFaqView, bindFaqView } from './views/faqView.js';
import { renderPublicFooter } from './components/publicFooter.js';
import { CONTACT_EMAIL } from './lib/siteContact.js';
import { mountPaiementRetour } from './views/paiementRetourView.js';
import { clearLandingHeroTimer } from './components/landing/HeroSection.js';
import { renderClassView, bindClassView } from './views/classView.js';
import { renderSubjectView, bindSubjectView } from './views/subjectView.js';
import { renderCategoryView, bindCategoryView } from './views/categoryView.js';
import { renderLessonView, bindLessonView } from './views/lessonView.js';
import { renderSearchView, bindSearchView } from './views/searchView.js';
import { renderAccountView, bindAccountView } from './views/accountView.js';
import {
  renderAdminView,
  bindAdminView,
  isAdminMode,
  isAdminUnlockAll,
  setAdminUnlockAll
} from './views/adminView.js';
import { renderIcon } from './components/icons.js';
import { renderTrackerView, bindTrackerView } from './views/trackerView.js';
import {
  renderAnnalesHubView,
  renderSubjectAnnalesView,
  renderAnnaleDetailView,
  bindAnnalesView,
  classIdFromAnnalesParams,
  subjectIdForAnnales
} from './views/annalesView.js';
import { resolveAnnaleId, getAnnaleClassId } from './components/annalesReader.js';
import { renderMockExamView, bindMockExamView } from './views/mockExamView.js';
import { renderChallengeView, bindChallengeView } from './views/challengeView.js';
import { renderTeacherView, bindTeacherView, renderAssignmentView, bindAssignmentView } from './views/teacherView.js';
import { renderTdView, bindTdView } from './views/tdView.js';
import { renderAssistantPageView, bindAssistantPageView } from './views/assistantView.js';
import { renderMethodoView, bindMethodoView } from './views/methodoView.js';
import { registerOfflineWorker } from './utils/offline.js';
import {
  initCloud,
  onCloudAuthChange,
  refreshActiveSubscription,
  isCloudPassActive,
  syncLocalToCloud,
  scheduleCloudSync,
  fetchCloudFeaturedItems,
  isCloudAdmin
} from './lib/cloud.js';
import { showToast } from './components/toast.js';
import { updateDocumentSeo } from './utils/seo.js';

let isOnline = navigator.onLine;
let currentLessonId = null;
let currentClassId = null;
let currentSubjectId = null;

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const segments = path.split('/').filter(Boolean).map(decodeURIComponent);
  const params = Object.fromEntries(new URLSearchParams(queryPart || ''));
  return { path, segments, params };
}

/**
 * Un élève connecté dont le compte porte une classe n'a qu'elle : le profil local
 * (modifiable sur l'appareil) est aligné sur la classe du serveur, ce qui ferme aussi
 * tous les liens qui retombent sur `profile.classId`.
 */
function enforceLockedProfile() {
  const locked = getLockedClassId();
  if (!locked) return;
  const profile = store.getState().profile || {};
  const series = getLockedSeriesId();
  if (profile.classId === locked && (profile.seriesId || '') === series) return;
  const option = ONBOARDING_CLASS_OPTIONS.find((o) => o.classId === locked && o.seriesId === series);
  store.updateProfile({
    classId: locked,
    seriesId: series,
    seriesLabel: option?.shortLabel || store.getClassById(locked)?.name || locked
  });
}

/** Message à afficher une fois arrivé sur la classe de l'élève, après un accès refusé. */
let pendingLockNotice = '';

/** Annale (id ou ancien id) pour la garde de route. */
function findAnnaleForGuard(id) {
  const resolved = resolveAnnaleId(id);
  return ANNALES_PAPERS.find((p) => p.id === resolved);
}

function renderAdminBar() {
  if (!isAdminMode()) return '';
  const unlockOn = isAdminUnlockAll();
  return `
    <div class="admin-persistent-bar no-print" id="admin-persistent-bar" role="region" aria-label="Barre Mode Admin">
      <div class="container admin-bar-inner">
        <span class="admin-bar-status">
          ${renderIcon('shield', { size: 14 })}
          <strong>Mode Admin actif</strong>
        </span>
        <div class="admin-bar-actions">
          <a href="#/admin" class="admin-bar-btn">Tableau de bord Admin</a>
          <button
            type="button"
            id="admin-bar-unlock-toggle"
            class="admin-bar-btn ${unlockOn ? 'is-on' : ''}"
            aria-pressed="${unlockOn ? 'true' : 'false'}"
          >
            Tout débloquer : ${unlockOn ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>
    </div>
  `;
}

/** CGU, confidentialité et email de support renseignés par l'administration (rien s'ils sont vides). */
function renderSiteSettingsLinks() {
  const { cguUrl, privacyUrl, supportEmail } = getSiteSettings();
  const link = (url, label) =>
    url ? `<a href="${escAttr(url)}" ${url.startsWith('#') ? '' : 'target="_blank" rel="noopener noreferrer"'}>${label}</a>` : '';
  return `${link(cguUrl, 'Conditions d’utilisation')}${link(privacyUrl, 'Politique de confidentialité')}${
    supportEmail ? `<a href="mailto:${escAttr(supportEmail)}">Contacter le support</a>` : ''
  }`;
}

/** Mode maintenance : écran d'attente pour les élèves ; les administrateurs gardent l'accès. */
function renderMaintenanceOverlay() {
  document.getElementById('maintenance-overlay')?.remove();
  const { maintenance, supportEmail } = getSiteSettings();
  if (!maintenance || isAdminMode()) return;
  const overlay = document.createElement('div');
  overlay.id = 'maintenance-overlay';
  overlay.setAttribute('role', 'alertdialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'maintenance-title');
  overlay.style.cssText =
    'position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:1.5rem;background:var(--color-bg,#fff);text-align:center;';
  overlay.innerHTML = `<div style="max-width:28rem;">
    <h1 id="maintenance-title" style="font-size:1.5rem;margin:0 0 0.75rem;">DaradjiSN est en maintenance</h1>
    <p style="margin:0 0 1rem;">Nous améliorons la plateforme. Reviens dans quelques instants : tes progrès sont conservés.</p>
    ${supportEmail ? `<p style="margin:0 0 1rem;"><a href="mailto:${escAttr(supportEmail)}">${escAttr(supportEmail)}</a></p>` : ''}
    <p style="margin:0;"><a class="btn btn-outline btn-sm" href="${escAttr(authPageUrl())}">Accès administrateur</a></p>
  </div>`;
  document.body.appendChild(overlay);
}

function navigate(hash) {
  if (window.location.hash === hash) {
    renderApp();
  } else {
    window.location.hash = hash;
  }
}

function renderApp() {
  clearAnimatedHeadline();
  clearLandingHeroTimer();
  stopLessonAudio();
  const root = document.getElementById('app');
  if (!root) return;
  document.body.classList.toggle('has-admin-bar', isAdminMode());

  enforceLockedProfile();
  const { path, segments, params } = parseHash();
  // Sécurité : hors de la vue d'épreuve, l'Assistant Daradji n'est jamais laissé en pause.
  releaseIfRouteLeft(path);

  // Cloisonnement par classe : un élève connecté ne sort pas de sa classe, même en tapant l'adresse.
  const lockedId = getLockedClassId();
  if (lockedId) {
    const annalesHub = segments[0] === 'annales' && !segments[1];
    const blocked = annalesHub
      ? `#/classe/${encodeURIComponent(lockedId)}/annales`
      : guardRoute(segments, {
          resolveLesson: (id) => store.getLessonByIdRaw(id),
          resolveAnnale: findAnnaleForGuard
        });
    // Ancien lien de l'annuaire d'annales (?exam=BAC…) : simple renvoi vers les annales de sa classe, sans message.
    if (blocked && blocked !== window.location.hash) {
      if (!annalesHub) {
        pendingLockNotice = lockedNotice(store.getClassById(lockedId)?.name || lockedId);
      }
      window.location.replace(blocked);
      return;
    }
  }

  updateDocumentSeo(segments, (id) => store.getLessonById(id));
  currentLessonId = segments[0] === 'lecon' ? segments[1] : null;
  currentClassId = segments[0] === 'classe' ? segments[1] : null;
  currentSubjectId = segments[0] === 'classe' && segments.length >= 3 ? segments[2] : null;

  // Retour de paiement : page autonome (sans barre latérale), tenue à jour par le serveur.
  if (segments[0] === 'paiement' && segments[1] === 'retour') {
    mountPaiementRetour(root, params.commande || '');
    return;
  }

  const isLandingRoute = segments.length === 0 && !params.ancre;

  if (isLandingRoute) {
    root.innerHTML = `
      <a href="#main-content" class="skip-link">Aller au contenu principal</a>
      ${renderAdminBar()}
      ${renderLandingView(store)}
      ${renderAuthModal(store)}
      ${renderPassPaywallModal()}
    `;
    root.querySelector('#admin-bar-unlock-toggle')?.addEventListener('click', () => {
      const next = !isAdminUnlockAll();
      setAdminUnlockAll(next);
      showToast(next ? 'Mode Admin · Tout débloquer : ON' : 'Mode Admin · Tout débloquer : OFF (aperçu élève)');
      renderApp();
    });
    bindLandingView(root);
    bindAuthModal(root, store, renderApp);
    bindPassPaywallModal(root);
    window.scrollTo({ top: 0, behavior: 'instant' });
    // Arrivée depuis une autre page : #/?aller=comment-sinscrire ou #/?aller=tarifs
    if (params.aller && /^[a-z-]+$/.test(params.aller)) {
      window.setTimeout(() => {
        document.getElementById(params.aller)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
    return;
  }

  let mainHtml = '';
  let bindMain = () => {};
  let sidebarContext = null;

  if (segments[0] === 'faq') {
    mainHtml = renderFaqView();
    bindMain = (c) => bindFaqView(c);
  } else if (segments[0] === 'tarifs' || segments[0] === 'pass') {
    mainHtml = renderPassView();
    bindMain = (c) => bindPassView(c);
  } else if (segments.length === 0 || segments[0] === 'app') {
    const targetAncre = params.ancre || '';
    mainHtml = renderHomeView(store);
    bindMain = (c) => {
      bindHomeEvents(c);
      if (targetAncre) {
        window.setTimeout(() => {
          const target = document.getElementById(targetAncre);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            target.focus({ preventScroll: true });
          }
        }, 60);
      }
    };
  } else if (segments[0] === 'classe' && segments.length === 2) {
    const classId = segments[1];
    mainHtml = renderClassView(store, classId);
    bindMain = (c) => bindClassView(c, store, classId);
  } else if (segments[0] === 'classe' && segments.length === 3 && segments[2] === 'annales') {
    const classId = segments[1];
    sidebarContext = { classId, subjectId: '', activeSection: 'annales' };
    mainHtml = renderAnnalesHubView(store, classId);
    bindMain = (c) => bindAnnalesView(c, renderApp, null);
  } else if (segments[0] === 'classe' && segments.length === 3) {
    const [, classId, subjectId] = segments;
    sidebarContext = { classId, subjectId, activeSection: 'cours' };
    mainHtml = renderSubjectView(store, classId, subjectId);
    bindMain = (c) => bindSubjectView(c, store, classId, subjectId);
  } else if (segments[0] === 'classe' && segments.length === 4 && segments[3] === 'annales') {
    const [, classId, subjectId] = segments;
    sidebarContext = { classId, subjectId, activeSection: 'annales' };
    mainHtml = renderSubjectAnnalesView(store, classId, subjectId);
    bindMain = (c) => bindAnnalesView(c, renderApp, null);
  } else if (segments[0] === 'classe' && segments.length >= 4) {
    const [, classId, subjectId, categoryId] = segments;
    sidebarContext = { classId, subjectId, activeSection: categoryId };
    mainHtml = renderCategoryView(store, classId, subjectId, categoryId);
    bindMain = (c) => bindCategoryView(c, store, classId, subjectId, categoryId);
  } else if (segments[0] === 'lecon' && segments[1]) {
    const lessonId = segments[1];
    const activeLesson = store.getLessonById(lessonId);
    sidebarContext = {
      classId: activeLesson?.classId || store.getState().profile?.classId || '3eme',
      subjectId: activeLesson?.subjectId || '',
      activeSection: 'cours',
      lessonId
    };
    mainHtml = renderLessonView(store, lessonId);
    bindMain = (c) => {
      bindLessonView(c, store, lessonId);
      const vue = params.vue;
      const targetId =
        vue === 'exercices' || vue === 'td'
          ? 'bloc-exercices'
          : vue === 'quiz'
          ? 'bloc-quiz'
          : vue === 'fiches'
          ? 'bloc-memo'
          : null;
      if (targetId) {
        window.setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    };
  } else if (segments[0] === 'recherche') {
    mainHtml = renderSearchView(store, params);
    bindMain = (c) => bindSearchView(c, navigate);
  } else if (segments[0] === 'compte' && params.vue !== 'parametres') {
    // Espace élève : tableau de bord. Les réglages (compte, synchronisation, hors ligne) restent dans ?vue=parametres.
    mainHtml = renderDashboardView(store);
    bindMain = (c) => bindDashboardView(c);
  } else if (segments[0] === 'compte') {
    mainHtml = renderAccountView(store);
    bindMain = (c) => bindAccountView(c, store, renderApp);
  } else if (segments[0] === 'admin') {
    mainHtml = renderAdminView(store);
    bindMain = (c) => bindAdminView(c, store, renderApp);
  } else if (segments[0] === 'suivi') {
    mainHtml = renderTrackerView(store);
    bindMain = (c) => bindTrackerView(c, renderApp);
  } else if (segments[0] === 'annales' && segments[1]) {
    const paperId = resolveAnnaleId(segments[1]);
    if (paperId !== segments[1]) {
      // Ancien identifiant : on corrige l'URL sans recharger la vue.
      window.history.replaceState(null, '', `#/annales/${encodeURIComponent(paperId)}`);
    }
    // Une annale BAC s'ouvre toujours avec la barre latérale « Terminale » (BFEM : « 3ème »), quel que soit le profil.
    sidebarContext = {
      classId: getAnnaleClassId(paperId) || store.getState().profile?.classId || '3eme',
      subjectId: '',
      activeSection: 'annales'
    };
    mainHtml = renderAnnaleDetailView(paperId);
    bindMain = (c) => bindAnnalesView(c, renderApp, paperId);
  } else if (segments[0] === 'annales') {
    // Anciens liens (?exam=BFEM&matiere=…) : on range l'annale par classe puis par matière.
    const classId = classIdFromAnnalesParams(params);
    if (classId && params.matiere) {
      const subjectId = subjectIdForAnnales(store, classId, params.matiere);
      window.history.replaceState(null, '', `#/classe/${encodeURIComponent(classId)}/${encodeURIComponent(subjectId)}/annales`);
      sidebarContext = { classId, subjectId, activeSection: 'annales' };
      mainHtml = renderSubjectAnnalesView(store, classId, subjectId);
    } else {
      sidebarContext = { classId: classId || store.getState().profile?.classId || '3eme', subjectId: '', activeSection: 'annales' };
      mainHtml = renderAnnalesHubView(store, classId);
    }
    bindMain = (c) => bindAnnalesView(c, renderApp, null);
  } else if (segments[0] === 'examen-blanc') {
    mainHtml = renderMockExamView(store, params);
    bindMain = (c) => bindMockExamView(c, store, params, renderApp);
  } else if (segments[0] === 'defi') {
    mainHtml = renderChallengeView(store, params);
    bindMain = (c) => bindChallengeView(c, store, params);
  } else if (segments[0] === 'prof') {
    mainHtml = renderTeacherView(store, params);
    bindMain = (c) => bindTeacherView(c, store, params, renderApp);
  } else if (segments[0] === 'devoir') {
    mainHtml = renderAssignmentView(store, params);
    bindMain = (c) => bindAssignmentView(c, store, params);
  } else if (segments[0] === 'td') {
    const tdId = segments[1] || '3eme-maths-01-racine-carree';
    const tdLesson = store.getLessonById(tdId);
    sidebarContext = {
      classId: tdLesson?.classId || store.getState().profile?.classId || '3eme',
      subjectId: tdLesson?.subjectId || 'mathematiques',
      activeSection: 'td'
    };
    mainHtml = renderTdView(store, tdId);
    bindMain = (c) => bindTdView(c, store, tdId, renderApp);
  } else if (segments[0] === 'assistant') {
    mainHtml = renderAssistantPageView(store, params);
    bindMain = (c) => bindAssistantPageView(c, store, params, renderApp);
  } else if (segments[0] === 'methodo') {
    sidebarContext = {
      classId: params.classe || store.getState().profile?.classId || '3eme',
      subjectId: 'francais',
      activeSection: 'methodo'
    };
    mainHtml = renderMethodoView(store, params);
    bindMain = (c) => bindMethodoView(c, store, renderApp);
  } else {
    mainHtml = renderHomeView(store);
    bindMain = (c) => bindHomeEvents(c);
  }

  if (sidebarContext) {
    mainHtml = renderClassSidebarShell(store, sidebarContext, mainHtml);
  }

  root.innerHTML = `
    <a href="#main-content" class="skip-link">Aller au contenu principal</a>
    ${renderAdminBar()}
    ${renderHeader(store, path + (window.location.hash.includes('?') ? '?' + window.location.hash.split('?')[1] : ''), isOnline)}
    <main id="main-content" class="site-main" tabindex="-1">
      ${mainHtml}
    </main>
    ${renderPublicFooter({ ctaHref: `#/classe/${store.getState().profile?.classId || '3eme'}`, extraLinksHtml: renderSiteSettingsLinks() })}
    ${renderBottomNav(store, window.location.hash || '#/')}
    ${renderBackToTop()}
    ${renderOnboardingModal(store)}
    ${renderAuthModal(store)}
    ${renderPassPaywallModal()}
  `;

  root.querySelector('#admin-bar-unlock-toggle')?.addEventListener('click', () => {
    const next = !isAdminUnlockAll();
    setAdminUnlockAll(next);
    showToast(next ? 'Mode Admin · Tout débloquer : ON' : 'Mode Admin · Tout débloquer : OFF (aperçu élève)');
    renderApp();
  });



  bindHeaderEvents(root, store, navigate);
  root.querySelector('#header-assistant-btn')?.addEventListener('click', () => {
    if (isAssistantBlocked()) {
      showToast(ASSISTANT_PAUSED_MESSAGE, 6000);
      return;
    }
    if (!hasActivePass()) {
      openPassPaywallModal({ feature: 'l’Assistant Daradji' });
      return;
    }
    const queryParts = [];
    if (currentLessonId) queryParts.push(`lecon=${encodeURIComponent(currentLessonId)}`);
    if (currentClassId) queryParts.push(`classe=${encodeURIComponent(currentClassId)}`);
    if (currentSubjectId) queryParts.push(`matiere=${encodeURIComponent(currentSubjectId)}`);
    const suffix = queryParts.length ? `?${queryParts.join('&')}` : '';
    navigate(`#/assistant${suffix}`);
  });
  bindMain(root);
  if (sidebarContext) {
    bindClassSidebar(root);
  }
  bindBackToTop(root);
  bindOnboardingModal(root, store, renderApp);
  bindAuthModal(root, store, renderApp);
  bindPassPaywallModal(root);
  renderAllMath(root);

  renderMaintenanceOverlay();
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (pendingLockNotice) {
    showToast(pendingLockNotice, 8000);
    pendingLockNotice = '';
  }
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window.__darajiInstallPrompt = e;
});

window.addEventListener('hashchange', renderApp);

// Verrou d'épreuve : les administrateurs ne sont jamais bloqués ; le bouton suit le verrou en direct.
setExamLockAdminCheck(() => isCloudAdmin());
subscribeExamFocusLock((detail) => {
  syncAssistantButton(document);
  if (detail.finished) showToast(ASSISTANT_BACK_MESSAGE, 5000);
  // Sur la page de l'assistant, on bascule entre l'état verrouillé et le chat.
  if (/^#\/assistant(\/|\?|$)/.test(window.location.hash)) renderApp();
});
window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && String(e.key || '').toLowerCase() === 'a') {
    e.preventDefault();
    navigate('#/admin');
  }
});
/**
 * Retour de la page de paiement : Moneriz (/?paiement=moneriz&commande=…, ou
 * &annule=1 si l'élève abandonne) ou Moneroo (/?paiement=moneroo&commande=…).
 * Avec `commande`, on ouvre la page de retour (#/paiement/retour) et on renvoie null.
 * Sinon (abandon, ancienne adresse) : nettoie l'URL et renvoie le statut annoncé, ou null
 * si ce n'est pas un retour de paiement. Ce statut n'est qu'indicatif : seul le serveur
 * (webhook signé) active réellement le Pass.
 */
function consumePaymentReturn() {
  const params = new URLSearchParams(window.location.search);
  const provider = params.get('paiement');
  if (provider !== 'moneroo' && provider !== 'moneriz') return null;
  const cancelled = params.get('annule') === '1';
  const commande = params.get('commande');
  const status = cancelled
    ? 'cancelled'
    : String(params.get('paymentStatus') || params.get('status') || 'pending').toLowerCase();
  const abandoned = ['failed', 'cancelled', 'canceled', 'expired'].includes(status);
  // Retour d'une commande identifiée : page dédiée, qui relit le serveur pour CETTE commande.
  if (commande && !abandoned) {
    window.history.replaceState(null, '', `/#/paiement/retour?commande=${encodeURIComponent(commande)}`);
    return null;
  }
  // Abandon : retour sur les formules ; ancienne adresse sans commande : espace élève.
  window.history.replaceState(null, '', commande || cancelled ? '/#/pass' : '/#/compte');
  return status;
}

const AUTH_ERROR_MESSAGES = {
  GOOGLE_EMAIL_NOT_VERIFIED: 'Ton adresse Google n’est pas vérifiée. Vérifie-la chez Google ou connecte-toi par email.',
  OAUTH_PROVIDER_DISABLED: 'Connexion Google indisponible pour le moment. Connecte-toi par email.'
};

/** Erreur de connexion Google renvoyée par le serveur (#/compte?authError=CODE) : lue puis retirée de l'adresse. */
function consumeAuthError() {
  const { path, params } = parseHash();
  if (!params.authError) return null;
  const code = String(params.authError);
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${path}`);
  return AUTH_ERROR_MESSAGES[code] || 'La connexion Google n’a pas abouti. Réessaie.';
}

/** Attend l'activation du Pass par le webhook (quelques secondes) puis rafraîchit l'interface. */
async function confirmPassAfterPayment(returnStatus) {
  if (['failed', 'cancelled', 'canceled', 'expired'].includes(returnStatus)) {
    showToast('Paiement annulé ou échoué : aucun montant n’a été débité.');
    return;
  }
  showToast('Paiement reçu, activation de ton Pass en cours…');
  for (let attempt = 0; attempt < 8; attempt += 1) {
    await refreshActiveSubscription().catch(() => null);
    if (isCloudPassActive()) {
      showToast('Pass Daradji activé. Merci !');
      renderApp();
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 3000));
  }
  showToast('Ton paiement est en cours de validation. Ton Pass s’activera automatiquement sous quelques minutes.');
}

function bootApp() {
  const paymentReturnStatus = consumePaymentReturn();
  if (window.location.pathname === '/admin' && !window.location.hash) {
    window.history.replaceState(null, '', '/#/admin');
  }
  applyTheme(getActiveTheme(), { persist: false });
  document.documentElement.dataset.dataSaver = store.getState().dataSaver ? '1' : '0';
  registerOfflineWorker((online) => {
    isOnline = online;
    const badge = document.querySelector('.demo-banner .badge');
    if (badge) {
      badge.className = `badge ${online ? 'badge-violet' : 'badge-coral'}`;
      badge.textContent = online ? 'En ligne · Cache prêt' : 'Mode hors connexion actif';
    }
  });
  store.setCloudSyncHandler(() => scheduleCloudSync(store));
  onCloudAuthChange(() => renderApp());
  const authErrorMessage = consumeAuthError();
  renderApp();
  if (authErrorMessage) showToast(authErrorMessage);
  // Compte et Pass : serveur izikit (cookie de session). Hors ligne, l'app reste en invité.
  // Progrès de l'élève : synchronisés avec izikit dès que la session est connue.
  initCloud()
    .then(async (user) => {
      if (user) {
        renderApp();
        const syncRes = await syncLocalToCloud(store).catch(() => null);
        if (syncRes?.pulledProfile) renderApp();
      }
      if (paymentReturnStatus) return confirmPassAfterPayment(paymentReturnStatus);
      return null;
    })
    .catch(() => null);
  // Réglages du site (maintenance, support, liens légaux) : on redessine s'ils ont changé.
  loadSiteSettings()
    .then((changed) => {
      if (changed) renderApp();
    })
    .catch(() => null);
  // « À la une » : servi par izikit ; on redessine l'accueil quand les cartes arrivent.
  fetchCloudFeaturedItems()
    .then((cloudFeatured) => {
      const currentHash = window.location.hash || '#/';
      if (cloudFeatured && cloudFeatured.length && (currentHash === '#/' || currentHash === '' || currentHash.startsWith('#/compte'))) {
        renderApp();
      }
    })
    .catch(() => null);
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootApp, { once: true });
} else {
  bootApp();
}
