import { renderIcon } from '../icons.js';
import { escapeHtml } from '../../utils/dom.js';

const MOCKUP_LEVELS = {
  '3eme': {
    countdown: 'J-62 BFEM',
    xp: '1 420 XP · Série 7j',
    barPct: 74,
    subject: 'Mathématiques · Chapitre 4',
    title: 'Théorème de Thalès & configurations',
    exo: 'TD n°2 : Soit ABC un triangle avec (MN) // (BC). Calculer AN sachant AM = 4 cm, AB = 10 cm et AC = 15 cm.',
    solutionPrefix: 'Corrigé :',
    solutionText: 'D’après Thalès, AM/AB = AN/AC ⇒ 4/10 = AN/15 ⇒ AN = 6 cm.'
  },
  tle: {
    countdown: 'J-48 BAC S2',
    xp: '2 180 XP · Série 12j',
    barPct: 86,
    subject: 'Physique-Chimie · Annale 2024',
    title: 'Cinétique chimique & temps de demi-réaction',
    exo: 'Exercice 1 (BAC S2) : Déterminer t1/2 graphiquement puis calculer la vitesse volumique à t = 10 min.',
    solutionPrefix: 'Corrigé :',
    solutionText: 'À t1/2, [A] = [A]0 / 2, soit t1/2 = 14 min. La tangente donne v = 3,2 × 10⁻³ mol·L⁻¹·min⁻¹.'
  }
};

/**
 * Composant réutilisable HeroMockupCard
 * Affiche l'aperçu interactif Daraji avec badges flottants animés, sélecteur 3ème/Tle et TD verrouillé.
 */
export function renderHeroMockupCard() {
  const initial = MOCKUP_LEVELS['3eme'];

  return `
    <div class="landing-mockup-stage">
      <div class="landing-mockup-frame">
        <div class="landing-float-badge landing-float-badge--top" aria-label="Application légère hors ligne">
          <span class="landing-float-badge__icon" aria-hidden="true">${renderIcon('sparkles', { size: 15 })}</span>
          <span>PWA · 4,2 Mo · Hors-ligne</span>
        </div>

        <div class="landing-mockup-card">
          <div class="landing-mockup-topbar">
            <div class="landing-mockup-tabs" role="tablist" aria-label="Aperçu par niveau">
              <button type="button" class="landing-level-tab is-active" data-mockup-level="3eme" role="tab" aria-selected="true">
                3ème · BFEM
              </button>
              <button type="button" class="landing-level-tab" data-mockup-level="tle" role="tab" aria-selected="false">
                Tle S2 · BAC
              </button>
            </div>
            <span class="landing-pill landing-pill--gold" id="landing-mockup-countdown">${escapeHtml(initial.countdown)}</span>
          </div>

          <div class="landing-mockup-progress">
            <div class="landing-mockup-progress__row">
              <span class="landing-mockup-progress__label">Progression hebdo</span>
              <span class="landing-mockup-progress__xp" id="landing-mockup-xp">${escapeHtml(initial.xp)}</span>
            </div>
            <div class="landing-mockup-track" role="progressbar" aria-valuenow="${initial.barPct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progression hebdomadaire">
              <div class="landing-mockup-fill landing-mockup-fill--74" id="landing-mockup-bar"></div>
            </div>
          </div>

          <div class="landing-mockup-lesson">
            <div class="landing-mockup-lesson__head">
              <div>
                <span class="landing-mockup-subject" id="landing-mockup-subject">${escapeHtml(initial.subject)}</span>
                <h2 class="landing-mockup-title" id="landing-mockup-title">${escapeHtml(initial.title)}</h2>
              </div>
              <span class="landing-pill landing-pill--success">Hors-ligne</span>
            </div>

            <p class="landing-mockup-exo" id="landing-mockup-exo">${escapeHtml(initial.exo)}</p>

            <div class="landing-mockup-actions">
              <button type="button" id="landing-mockup-unlock-btn" class="landing-mockup-lock-btn">
                ${renderIcon('lock', { size: 14 })}
                <span id="landing-mockup-unlock-label">Corrigé verrouillé (chercher d’abord)</span>
              </button>
              <button type="button" data-open-landing-preview class="landing-mockup-quiz-link">
                <span>Tester le quiz</span>
                ${renderIcon('arrowRight', { size: 14 })}
              </button>
            </div>

            <div id="landing-mockup-solution" class="landing-mockup-solution" hidden>
              <strong>${escapeHtml(initial.solutionPrefix)}</strong>
              <span id="landing-mockup-solution-text">${escapeHtml(initial.solutionText)}</span>
            </div>
          </div>
        </div>

        <div class="landing-float-badge landing-float-badge--bottom">
          <span class="landing-float-badge__laurel" aria-hidden="true">${renderIcon('award', { size: 22 })}</span>
          <div class="landing-float-badge__text">
            <strong>Annales 2020–2025</strong>
            <span>BFEM &amp; BAC corrigés</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function bindHeroMockupCard(container) {
  const tabs = container.querySelectorAll('[data-mockup-level]');
  const countdownEl = container.querySelector('#landing-mockup-countdown');
  const xpEl = container.querySelector('#landing-mockup-xp');
  const barEl = container.querySelector('#landing-mockup-bar');
  const subjectEl = container.querySelector('#landing-mockup-subject');
  const titleEl = container.querySelector('#landing-mockup-title');
  const exoEl = container.querySelector('#landing-mockup-exo');
  const solBox = container.querySelector('#landing-mockup-solution');
  const solText = container.querySelector('#landing-mockup-solution-text');
  const unlockBtn = container.querySelector('#landing-mockup-unlock-btn');
  const unlockLabel = container.querySelector('#landing-mockup-unlock-label');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.mockupLevel;
      const data = MOCKUP_LEVELS[key];
      if (!data) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      if (countdownEl) countdownEl.textContent = data.countdown;
      if (xpEl) xpEl.textContent = data.xp;
      if (barEl) {
        barEl.classList.toggle('landing-mockup-fill--74', key === '3eme');
        barEl.classList.toggle('landing-mockup-fill--86', key === 'tle');
      }
      if (subjectEl) subjectEl.textContent = data.subject;
      if (titleEl) titleEl.textContent = data.title;
      if (exoEl) exoEl.textContent = data.exo;
      if (solText) solText.textContent = data.solutionText;
      if (solBox) solBox.hidden = true;
      if (unlockLabel) unlockLabel.textContent = 'Corrigé verrouillé (chercher d’abord)';
    });
  });

  unlockBtn?.addEventListener('click', () => {
    if (!solBox) return;
    const willShow = solBox.hidden;
    solBox.hidden = !willShow;
    if (unlockLabel) {
      unlockLabel.textContent = willShow ? 'Masquer le corrigé' : 'Corrigé verrouillé (chercher d’abord)';
    }
  });
}
