import { renderLandingBadge, renderLandingButton, renderLandingIcon } from './ui.js';

const HERO_PHRASES = [
  'révise tes cours facilement',
  'réussis ton BFEM et ton BAC',
  'progresse à ton rythme',
  'apprends même hors ligne'
];

const MOCKUP_LEVELS = {
  '3eme': {
    countdown: 'J-62 BFEM',
    xp: '1 420 XP · Série 7j',
    barClass: 'ld-progress-fill--74',
    barValue: 74,
    subject: 'Mathématiques · Chapitre 4',
    title: 'Théorème de Thalès & configurations',
    exo: 'TD n°2 : Soit ABC un triangle avec (MN) // (BC). Calculer AN sachant AM = 4 cm, AB = 10 cm et AC = 15 cm.',
    solution:
      '<strong>Corrigé :</strong> D’après Thalès, AM/AB = AN/AC ⇒ 4/10 = AN/15 ⇒ <strong>AN = 6 cm</strong>.'
  },
  tle: {
    countdown: 'J-48 BAC S2',
    xp: '2 180 XP · Série 12j',
    barClass: 'ld-progress-fill--86',
    barValue: 86,
    subject: 'Physique-Chimie · Annale 2024',
    title: 'Cinétique chimique & temps de demi-réaction',
    exo: 'Exercice 1 (BAC S2) : Déterminer t1/2 graphiquement puis calculer la vitesse volumique à t = 10 min.',
    solution:
      '<strong>Corrigé :</strong> À t1/2, [A] = [A]0 / 2, soit <strong>t1/2 = 14 min</strong>. La tangente donne v = 3,2 × 10⁻³ mol·L⁻¹·min⁻¹.'
  }
};

let heroTypingTimer = null;

export function clearLandingHeroTimer() {
  if (heroTypingTimer) {
    clearTimeout(heroTypingTimer);
    heroTypingTimer = null;
  }
}

export function renderHeroSection(store) {
  const activeClassId = store.getState().profile?.classId || '3eme';
  const initial = MOCKUP_LEVELS['3eme'];

  return `
    <section class="ld-hero">
      <div class="ld-container ld-hero-grid">
        <div class="ld-hero-copy">
          <div class="ld-hero-badges">
            ${renderLandingBadge({ text: 'Collège et Lycée · Sénégal', variant: 'lavender' })}
            ${renderLandingBadge({ text: 'Conforme au programme officiel · Sénégal', variant: 'peach' })}
          </div>

          <h1 class="ld-hero-title ld-hero-title-animated">
            <span class="ld-hero-fixed">Daraji : </span>
            <span class="ld-hero-dynamic-text" id="ld-hero-typed">${HERO_PHRASES[0]}</span><span class="ld-hero-cursor" aria-hidden="true"></span>
          </h1>

          <p class="ld-hero-sub">
            Retrouve tes leçons de la 6ème à la Terminale, des exercices corrigés étape par étape et des quiz d’entraînement dans un espace clair, adapté au mobile et enrichi progressivement.
          </p>

          <div class="ld-hero-ctas">
            ${renderLandingButton({
              label: 'Commencer gratuitement',
              href: `#/classe/${activeClassId}`,
              variant: 'cta-hero',
              iconRight: 'arrowRight',
              attrs: 'id="ld-hero-cta-primary"'
            })}
            ${renderLandingButton({
              label: 'Voir un aperçu de cours',
              variant: 'secondary',
              iconLeft: 'play',
              attrs: 'data-open-preview'
            })}
          </div>
        </div>

        <div class="ld-mockup-wrap">
          <div class="ld-mockup-frame">
            <div class="ld-float-badge ld-float-badge--top">
              ${renderLandingIcon('wifiOff', 15)}
              <span>PWA · 4,2 Mo · Hors-ligne</span>
            </div>

            <div class="ld-mockup-card">
              <div class="ld-mockup-topbar">
                <div class="ld-level-tabs" role="tablist" aria-label="Choisir un aperçu de niveau">
                  <button type="button" class="ld-level-tab is-active" data-ld-level="3eme" aria-selected="true">3ème · BFEM</button>
                  <button type="button" class="ld-level-tab" data-ld-level="tle" aria-selected="false">Tle S2 · BAC</button>
                </div>
                <span class="ld-badge ld-badge--gold" id="ld-mockup-countdown">${initial.countdown}</span>
              </div>

              <div class="ld-xp-box">
                <div class="ld-xp-row">
                  <span class="ld-xp-label">Progression hebdo</span>
                  <span class="ld-xp-value" id="ld-mockup-xp">${initial.xp}</span>
                </div>
                <div
                  class="ld-progress-track"
                  id="ld-mockup-track"
                  role="progressbar"
                  aria-valuenow="${initial.barValue}"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-label="Progression du chapitre"
                >
                  <div class="ld-progress-fill ${initial.barClass}" id="ld-mockup-bar"></div>
                </div>
              </div>

              <div class="ld-td-preview">
                <div class="ld-td-head">
                  <div>
                    <span class="ld-td-subject" id="ld-mockup-subject">${initial.subject}</span>
                    <h2 class="ld-td-title" id="ld-mockup-title">${initial.title}</h2>
                  </div>
                  ${renderLandingBadge({ text: 'Hors-ligne', variant: 'success' })}
                </div>

                <p class="ld-td-exo" id="ld-mockup-exo">${initial.exo}</p>

                <div class="ld-td-actions">
                  <button type="button" class="ld-unlock-pill" id="ld-mockup-unlock-btn" aria-expanded="false">
                    ${renderLandingIcon('lock', 14)}
                    <span id="ld-mockup-unlock-label">Corrigé verrouillé (chercher d’abord)</span>
                  </button>
                  <button type="button" class="ld-text-link" data-open-preview>Tester le quiz →</button>
                </div>

                <div class="ld-td-solution" id="ld-mockup-solution" hidden>
                  ${initial.solution}
                </div>
              </div>
            </div>

            <div class="ld-float-badge ld-float-badge--bottom">
              ${renderLandingIcon('award', 20)}
              <div class="ld-float-badge-text">
                <span class="ld-float-badge-title">Annales 2020–2025</span>
                <span class="ld-float-badge-sub">BFEM &amp; BAC corrigés</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function bindHeroSection(container) {
  clearLandingHeroTimer();

  // Typewriter organique sur le titre Hero (respecte prefers-reduced-motion)
  const typedEl = container.querySelector('#ld-hero-typed');
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  if (typedEl && !reducedMotion) {
    let phraseIdx = 0;
    let charIdx = HERO_PHRASES[0].length;
    let deleting = false;

    const tick = () => {
      if (!document.body.contains(typedEl)) return;
      const current = HERO_PHRASES[phraseIdx];
      if (!deleting) {
        if (charIdx < current.length) {
          charIdx += 1;
          typedEl.textContent = current.slice(0, charIdx);
          heroTypingTimer = setTimeout(tick, 42 + Math.floor(Math.random() * 28));
        } else {
          deleting = true;
          heroTypingTimer = setTimeout(tick, 2200);
        }
      } else if (charIdx > 0) {
        charIdx -= 1;
        typedEl.textContent = current.slice(0, charIdx);
        heroTypingTimer = setTimeout(tick, 24);
      } else {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % HERO_PHRASES.length;
        heroTypingTimer = setTimeout(tick, 220);
      }
    };

    heroTypingTimer = setTimeout(() => {
      deleting = true;
      tick();
    }, 2000);
  }

  // Bascule interactive 3ème · BFEM / Tle S2 · BAC
  const tabs = container.querySelectorAll('[data-ld-level]');
  const countdownEl = container.querySelector('#ld-mockup-countdown');
  const xpEl = container.querySelector('#ld-mockup-xp');
  const barEl = container.querySelector('#ld-mockup-bar');
  const trackEl = container.querySelector('#ld-mockup-track');
  const subjectEl = container.querySelector('#ld-mockup-subject');
  const titleEl = container.querySelector('#ld-mockup-title');
  const exoEl = container.querySelector('#ld-mockup-exo');
  const solEl = container.querySelector('#ld-mockup-solution');
  const unlockBtn = container.querySelector('#ld-mockup-unlock-btn');
  const unlockLabel = container.querySelector('#ld-mockup-unlock-label');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.ldLevel;
      const data = MOCKUP_LEVELS[key];
      if (!data) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (countdownEl) countdownEl.textContent = data.countdown;
      if (xpEl) xpEl.textContent = data.xp;
      if (barEl) {
        barEl.classList.remove('ld-progress-fill--74', 'ld-progress-fill--86');
        barEl.classList.add(data.barClass);
      }
      trackEl?.setAttribute('aria-valuenow', String(data.barValue));
      if (subjectEl) subjectEl.textContent = data.subject;
      if (titleEl) titleEl.textContent = data.title;
      if (exoEl) exoEl.textContent = data.exo;
      if (solEl) {
        solEl.innerHTML = data.solution;
        solEl.hidden = true;
      }
      if (unlockLabel) unlockLabel.textContent = 'Corrigé verrouillé (chercher d’abord)';
      unlockBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  unlockBtn?.addEventListener('click', () => {
    if (!solEl) return;
    const willShow = solEl.hidden;
    solEl.hidden = !willShow;
    if (unlockLabel) {
      unlockLabel.textContent = willShow ? 'Masquer le corrigé' : 'Corrigé verrouillé (chercher d’abord)';
    }
    unlockBtn.setAttribute('aria-expanded', String(willShow));
  });
}
