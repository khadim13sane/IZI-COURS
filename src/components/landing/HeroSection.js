import { renderLandingIcon } from './ui.js';
import { INITIAL_CLASSES, INITIAL_SUBJECTS } from '../../data/curriculum.js';

const HERO_PHRASES_BY_LEVEL = {
  college: ['dans ta poche.', 'prêt pour le BFEM.', 'même hors ligne.'],
  lycee: ['dans ta poche.', 'prêt pour le BAC.', 'même hors ligne.']
};
const HERO_PAUSE_MS = 3000;
const HERO_FADE_MS = 340;

const LEVELS = {
  college: { label: 'Collège', classIds: ['6eme', '5eme', '4eme', '3eme'] },
  lycee: { label: 'Lycée', classIds: ['seconde', 'premiere', 'terminale'] }
};

const CLASS_LABELS = {
  '6eme': '6e',
  '5eme': '5e',
  '4eme': '4e',
  '3eme': '3e (BFEM)',
  seconde: '2nde',
  premiere: '1ère',
  terminale: 'Tle (BAC)'
};

const GOALS = [
  { id: 'cours', label: 'Cours & fiches' },
  { id: 'exercices', label: 'Exercices corrigés' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'annales', label: 'Annales' }
];

let heroRotateTimer = null;

export function clearLandingHeroTimer() {
  if (heroRotateTimer) {
    clearTimeout(heroRotateTimer);
    heroRotateTimer = null;
  }
}

function levelOfClass(classId) {
  return LEVELS.lycee.classIds.includes(classId) ? 'lycee' : 'college';
}

function classOptionsHtml(levelKey, selectedId) {
  return LEVELS[levelKey].classIds
    .map((id) => `<option value="${id}"${id === selectedId ? ' selected' : ''}>${CLASS_LABELS[id] || id}</option>`)
    .join('');
}

function subjectOptionsHtml(classId) {
  const cls = INITIAL_CLASSES.find((c) => c.id === classId);
  const ids = cls?.subjects || [];
  const opts = ids
    .map((sid) => {
      const subj = INITIAL_SUBJECTS.find((s) => s.id === sid);
      return subj ? `<option value="${subj.id}">${subj.name}</option>` : '';
    })
    .join('');
  return `<option value="">Toutes les matières</option>${opts}`;
}

/** Route hash existante de l'app selon classe / matière / objectif. */
export function buildHeroRoute({ classId, subjectId, goal }) {
  const cls = encodeURIComponent(classId);
  if (!subjectId) {
    if (goal === 'annales') return '#/annales';
    if (goal === 'quiz') return '#/recherche?cat=quiz';
    if (goal === 'exercices') return '#/recherche?cat=exercices';
    return `#/classe/${cls}`;
  }
  return `#/classe/${cls}/${encodeURIComponent(subjectId)}/${encodeURIComponent(goal)}`;
}

export function renderHeroSection(store) {
  const activeClassId = store.getState().profile?.classId || '3eme';
  const levelKey = levelOfClass(activeClassId);
  const selectedClass = LEVELS[levelKey].classIds.includes(activeClassId)
    ? activeClassId
    : LEVELS[levelKey].classIds[0];

  return `
    <section class="ld-hx" id="ld-hero">
      <div class="ld-hx-glow ld-hx-glow--coral" aria-hidden="true"></div>
      <div class="ld-hx-glow ld-hx-glow--gold" aria-hidden="true"></div>

      <div class="ld-hx-inner">
        <h1 class="ld-hx-title">
          <span class="ld-hx-line1">Tout ton programme</span>
          <span class="ld-hx-line2"><span class="ld-hx-rotator" id="ld-hero-rotator">${HERO_PHRASES_BY_LEVEL.college[0]}</span></span>
        </h1>

        <p class="ld-hx-sub">
          Retrouve tes leçons de la 6ème à la Terminale, des exercices corrigés étape par étape et des quiz d’entraînement dans un espace clair, adapté au mobile et enrichi progressivement.
        </p>

        <div class="ld-hx-toggle" role="tablist" aria-label="Choisir ton cycle">
          ${Object.entries(LEVELS)
            .map(
              ([key, lvl]) => `
            <button type="button" role="tab" class="ld-hx-toggle-btn${key === levelKey ? ' is-active' : ''}" data-hx-level="${key}" aria-selected="${key === levelKey}">${lvl.label}</button>`
            )
            .join('')}
        </div>

        <form class="ld-hx-finder" id="ld-hero-finder" aria-label="Trouver mes ressources">
          <label class="ld-hx-field">
            <span class="ld-hx-field-label">Classe</span>
            <select id="ld-hx-class" name="classe" class="ld-hx-select">${classOptionsHtml(levelKey, selectedClass)}</select>
          </label>
          <label class="ld-hx-field">
            <span class="ld-hx-field-label">Matière</span>
            <select id="ld-hx-subject" name="matiere" class="ld-hx-select">${subjectOptionsHtml(selectedClass)}</select>
          </label>
          <label class="ld-hx-field">
            <span class="ld-hx-field-label">Objectif</span>
            <select id="ld-hx-goal" name="objectif" class="ld-hx-select">
              ${GOALS.map((g) => `<option value="${g.id}">${g.label}</option>`).join('')}
            </select>
          </label>
          <button type="submit" class="ld-hx-cta" id="ld-hero-cta-primary">
            <span>Commencer</span>${renderLandingIcon('arrowRight', 18, 'ld-hx-cta-arrow')}
          </button>
        </form>
      </div>
    </section>

    <div class="ld-hx-frieze" aria-hidden="true"></div>
  `;
}

export function bindHeroSection(container) {
  clearLandingHeroTimer();

  const classSel = container.querySelector('#ld-hx-class');
  const subjSel = container.querySelector('#ld-hx-subject');
  const goalSel = container.querySelector('#ld-hx-goal');
  const form = container.querySelector('#ld-hero-finder');
  const toggleBtns = container.querySelectorAll('[data-hx-level]');

  const el = container.querySelector('#ld-hero-rotator');
  const activeBtn = container.querySelector('[data-hx-level].is-active');
  let level = activeBtn?.dataset.hxLevel === 'lycee' ? 'lycee' : 'college';
  let phrases = HERO_PHRASES_BY_LEVEL[level];
  let idx = 0;

  const refreshSubjects = () => {
    if (subjSel && classSel) subjSel.innerHTML = subjectOptionsHtml(classSel.value);
  };

  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.hxLevel;
      level = key;
      phrases = HERO_PHRASES_BY_LEVEL[key] || phrases;
      if (el) {
        // Mot de l'autre examen à l'écran : remplacé immédiatement par celui du cycle choisi
        const found = phrases.indexOf(el.textContent);
        if (found < 0) {
          idx = 1;
          el.textContent = phrases[idx];
          el.classList.remove('is-leaving', 'is-entering');
        } else {
          idx = found;
        }
      }
      toggleBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (classSel) {
        classSel.innerHTML = classOptionsHtml(key, LEVELS[key].classIds[LEVELS[key].classIds.length - 1]);
        refreshSubjects();
      }
    });
  });

  classSel?.addEventListener('change', refreshSubjects);

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    window.location.hash = buildHeroRoute({
      classId: classSel?.value || '3eme',
      subjectId: subjSel?.value || '',
      goal: goalSel?.value || 'cours'
    });
  });

  // Rotation de mots (fondu-glissé), désactivée si prefers-reduced-motion
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (!el || reducedMotion) return;

  const next = () => {
    if (!document.body.contains(el)) return;
    el.classList.add('is-leaving');
    heroRotateTimer = setTimeout(() => {
      idx = (idx + 1) % phrases.length;
      el.textContent = phrases[idx];
      el.classList.remove('is-leaving');
      el.classList.add('is-entering');
      void el.offsetWidth; // reflow : démarre la transition d'entrée
      el.classList.remove('is-entering');
      heroRotateTimer = setTimeout(next, HERO_PAUSE_MS);
    }, HERO_FADE_MS);
  };
  heroRotateTimer = setTimeout(next, HERO_PAUSE_MS);
}
