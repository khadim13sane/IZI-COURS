import { renderIcon } from './icons.js';
import { escapeHtml } from '../utils/dom.js';
import { openAuthModal } from './authModal.js';
import { isClassLocked } from '../lib/classAccess.js';

export const ONBOARDING_CLASS_OPTIONS = [
  { id: '6eme', classId: '6eme', seriesId: '', label: '6ème', shortLabel: '6ème', cycle: 'Collège' },
  { id: '5eme', classId: '5eme', seriesId: '', label: '5ème', shortLabel: '5ème', cycle: 'Collège' },
  { id: '4eme', classId: '4eme', seriesId: '', label: '4ème', shortLabel: '4ème', cycle: 'Collège' },
  { id: '3eme', classId: '3eme', seriesId: '', label: '3ème', shortLabel: '3ème', cycle: 'Collège' },
  { id: 'seconde-s', classId: 'seconde', seriesId: 'S', label: 'Seconde S', shortLabel: '2nde S', cycle: 'Lycée' },
  { id: 'seconde-l', classId: 'seconde', seriesId: 'L', label: 'Seconde L', shortLabel: '2nde L', cycle: 'Lycée' },
  { id: 'premiere-s', classId: 'premiere', seriesId: 'S', label: 'Première S', shortLabel: '1ère S', cycle: 'Lycée' },
  { id: 'premiere-l', classId: 'premiere', seriesId: 'L', label: 'Première L', shortLabel: '1ère L', cycle: 'Lycée' },
  { id: 'premiere-g', classId: 'premiere', seriesId: 'G', label: 'Première STEG', shortLabel: '1ère STEG', cycle: 'Lycée' },
  { id: 'terminale-s1', classId: 'terminale', seriesId: 'S1', label: 'Terminale S1', shortLabel: 'Tle S1', cycle: 'Lycée' },
  { id: 'terminale-s2', classId: 'terminale', seriesId: 'S2', label: 'Terminale S2', shortLabel: 'Tle S2', cycle: 'Lycée' },
  { id: 'terminale-l1', classId: 'terminale', seriesId: 'L1', label: 'Terminale L1', shortLabel: 'Tle L1', cycle: 'Lycée' },
  { id: 'terminale-l2', classId: 'terminale', seriesId: 'L2', label: 'Terminale L2', shortLabel: 'Tle L2', cycle: 'Lycée' },
  { id: 'terminale-g', classId: 'terminale', seriesId: 'G', label: 'Terminale STEG', shortLabel: 'Tle STEG', cycle: 'Lycée' }
];

const OBJECTIVE_OPTIONS = [
  {
    id: 'Reussir le BFEM / BAC (avec mention)',
    title: 'Réussir le BFEM / BAC',
    subtitle: 'Viser la mention avec les annales et exercices types.',
    iconKey: 'graduation'
  },
  {
    id: 'Remonter ma moyenne',
    title: 'Remonter ma moyenne',
    subtitle: 'Combler mes lacunes et réussir mes prochains devoirs.',
    iconKey: 'chart'
  },
  {
    id: 'Réviser mes cours chaque semaine',
    title: 'Réviser mes cours chaque semaine',
    subtitle: 'Avancer régulièrement à mon rythme avec les quiz.',
    iconKey: 'target'
  }
];

export function shouldShowOnboarding(store) {
  // La classe d'un compte élève est fixée à l'inscription : rien à choisir ici.
  if (isClassLocked()) return false;
  if (typeof window !== 'undefined' && window.__darajiForceOnboarding) {
    return true;
  }
  const profile = store.getState().profile;
  if (profile?.onboardingDone) return false;
  try {
    return localStorage.getItem('daraji:onboardingDone') !== '1';
  } catch {
    return true;
  }
}

export function renderOnboardingModal(store) {
  if (!shouldShowOnboarding(store)) return '';

  const profile = store.getState().profile || {};
  const collegeOpts = ONBOARDING_CLASS_OPTIONS.filter((o) => o.cycle === 'Collège');
  const lyceeOpts = ONBOARDING_CLASS_OPTIONS.filter((o) => o.cycle === 'Lycée');
  const defaultOptionId =
    ONBOARDING_CLASS_OPTIONS.find(
      (o) => o.classId === profile.classId && (!profile.seriesId || o.seriesId === profile.seriesId)
    )?.id || '3eme';

  return `
    <div class="onboarding-backdrop" id="onboarding-modal" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
      <div class="onboarding-card">
        <div class="onboarding-topbar">
          <span class="badge badge-violet" id="onboarding-step-badge">Étape 1 / 2</span>
          <button type="button" id="onboarding-skip-btn" class="btn btn-outline btn-sm">Passer</button>
        </div>

        <div id="onboarding-step-1" class="stack-md">
          <div>
            <h2 id="onboarding-title">Quelle est ta classe ?</h2>
            <p class="muted">Nous adaptons tes matières, tes exercices et ton suivi au programme du Sénégal.</p>
          </div>

          <div class="form-field">
            <label for="onboarding-firstname">Ton prénom (optionnel)</label>
            <input
              id="onboarding-firstname"
              type="text"
              class="input"
              placeholder="Ex. Moussa, Fatou, Awa..."
              value="${escapeHtml(profile.firstName === 'Awa' && !profile.onboardingDone ? '' : profile.firstName || '')}"
              autocomplete="given-name"
            />
          </div>

          <div class="stack-sm">
            <strong style="font-size:0.86rem;color:var(--indigo-700);">Collège</strong>
            <div class="onboarding-class-grid">
              ${collegeOpts
                .map(
                  (opt) => `
                <button
                  type="button"
                  class="onboarding-choice-card ${opt.id === defaultOptionId ? 'is-selected' : ''}"
                  data-class-opt="${escapeHtml(opt.id)}"
                  aria-pressed="${opt.id === defaultOptionId ? 'true' : 'false'}"
                >
                  <strong>${escapeHtml(opt.label)}</strong>
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="stack-sm">
            <strong style="font-size:0.86rem;color:var(--indigo-700);">Lycée (Séries S, L, STEG)</strong>
            <div class="onboarding-class-grid">
              ${lyceeOpts
                .map(
                  (opt) => `
                <button
                  type="button"
                  class="onboarding-choice-card ${opt.id === defaultOptionId ? 'is-selected' : ''}"
                  data-class-opt="${escapeHtml(opt.id)}"
                  aria-pressed="${opt.id === defaultOptionId ? 'true' : 'false'}"
                >
                  <strong>${escapeHtml(opt.label)}</strong>
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="cluster" style="justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
            <button type="button" id="onboarding-login-link" class="btn btn-outline btn-sm">
              J’ai déjà un compte
            </button>
            <button type="button" id="onboarding-next-btn" class="btn btn-primary">Continuer →</button>
          </div>
        </div>

        <div id="onboarding-step-2" class="stack-md" hidden>
          <div>
            <h2>Quel est ton objectif cette année ?</h2>
            <p class="muted">Choisis ton objectif prioritaire pour personnaliser ton accueil.</p>
          </div>

          <div class="stack-sm">
            ${OBJECTIVE_OPTIONS.map(
              (obj, idx) => `
              <button
                type="button"
                class="onboarding-goal-card ${idx === 0 ? 'is-selected' : ''}"
                data-goal-value="${escapeHtml(obj.id)}"
                aria-pressed="${idx === 0 ? 'true' : 'false'}"
              >
                <span class="resource-icon-box" aria-hidden="true">${renderIcon(obj.iconKey, { size: 20 })}</span>
                <span style="text-align:left;">
                  <strong style="display:block;color:var(--indigo-900);">${escapeHtml(obj.title)}</strong>
                  <span class="muted" style="font-size:0.86rem;">${escapeHtml(obj.subtitle)}</span>
                </span>
              </button>
            `
            ).join('')}
          </div>

          <div class="cluster" style="justify-content:space-between;">
            <button type="button" id="onboarding-back-btn" class="btn btn-outline btn-sm">← Retour</button>
            <button type="button" id="onboarding-finish-btn" class="btn btn-primary">C’est parti →</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function bindOnboardingModal(root, store, rerender) {
  const modal = root.querySelector('#onboarding-modal');
  if (!modal) return;

  const stepBadge = modal.querySelector('#onboarding-step-badge');
  const step1 = modal.querySelector('#onboarding-step-1');
  const step2 = modal.querySelector('#onboarding-step-2');
  const nameInput = modal.querySelector('#onboarding-firstname');

  let selectedClassId =
    modal.querySelector('.onboarding-choice-card.is-selected')?.dataset.classOpt || '3eme';
  let selectedGoal =
    modal.querySelector('.onboarding-goal-card.is-selected')?.dataset.goalValue || OBJECTIVE_OPTIONS[0].id;

  const closeAndPersist = (saveChoice) => {
    if (saveChoice) {
      const opt =
        ONBOARDING_CLASS_OPTIONS.find((o) => o.id === selectedClassId) || ONBOARDING_CLASS_OPTIONS[3];
      const typedName = String(nameInput?.value || '').trim();
      store.updateProfile({
        firstName: typedName || store.getState().profile?.firstName || 'Élève',
        classId: opt.classId,
        seriesId: opt.seriesId,
        seriesLabel: opt.shortLabel,
        examGoal: selectedGoal,
        onboardingDone: true
      });
    } else {
      store.updateProfile({ onboardingDone: true });
    }
    try {
      localStorage.setItem('daraji:onboardingDone', '1');
    } catch {
      // ignore storage errors
    }
    if (typeof window !== 'undefined') {
      window.__darajiForceOnboarding = false;
    }
    rerender();
  };

  modal.querySelectorAll('[data-class-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedClassId = btn.dataset.classOpt || '3eme';
      modal.querySelectorAll('[data-class-opt]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    });
  });

  modal.querySelectorAll('[data-goal-value]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedGoal = btn.dataset.goalValue || OBJECTIVE_OPTIONS[0].id;
      modal.querySelectorAll('[data-goal-value]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    });
  });

  modal.querySelector('#onboarding-next-btn')?.addEventListener('click', () => {
    if (step1) step1.hidden = true;
    if (step2) step2.hidden = false;
    if (stepBadge) stepBadge.textContent = 'Étape 2 / 2';
  });

  modal.querySelector('#onboarding-back-btn')?.addEventListener('click', () => {
    if (step2) step2.hidden = true;
    if (step1) step1.hidden = false;
    if (stepBadge) stepBadge.textContent = 'Étape 1 / 2';
  });

  modal.querySelector('#onboarding-login-link')?.addEventListener('click', () => {
    closeAndPersist(false);
    openAuthModal({ mode: 'login' });
  });

  modal.querySelector('#onboarding-skip-btn')?.addEventListener('click', () => closeAndPersist(false));
  modal.querySelector('#onboarding-finish-btn')?.addEventListener('click', () => closeAndPersist(true));
}
