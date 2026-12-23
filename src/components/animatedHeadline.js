import { escapeHtml } from '../utils/dom.js';

const DEFAULT_PHRASES = [
  'révise tes cours facilement',
  'réussis ton BFEM et ton BAC',
  'progresse à ton rythme',
  'apprends même hors ligne'
];

let activeTimers = [];

export function clearAnimatedHeadline() {
  activeTimers.forEach((id) => window.clearTimeout(id));
  activeTimers = [];
}

export function renderAnimatedHeadline({
  prefix = 'DaradjiSN : ',
  phrases = DEFAULT_PHRASES,
  id = 'hero-animated-headline'
} = {}) {
  const initialPhrase = phrases[0] || '';
  return `
    <h1 class="hero-headline" id="${escapeHtml(id)}" data-phrases="${escapeHtml(JSON.stringify(phrases))}">
      <span class="hero-headline-prefix">${escapeHtml(prefix)}</span><span class="hero-headline-dynamic" aria-live="polite"><span class="hero-headline-text">${escapeHtml(initialPhrase)}</span><span class="hero-headline-cursor" aria-hidden="true"></span></span>
    </h1>
  `;
}

export function bindAnimatedHeadline(container, { id = 'hero-animated-headline', startDelayMs = 250 } = {}) {
  clearAnimatedHeadline();

  const root = container.querySelector(`#${id}`);
  if (!root) return;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const isDataSaver =
    typeof document !== 'undefined' && document.documentElement.dataset.dataSaver === '1';
  if (prefersReduced || isDataSaver) return;

  let phrases = DEFAULT_PHRASES;
  try {
    const parsed = JSON.parse(root.dataset.phrases || '[]');
    if (Array.isArray(parsed) && parsed.length) phrases = parsed;
  } catch {
    // keep default phrases
  }

  const dynamicEl = root.querySelector('.hero-headline-dynamic');
  const textEl = root.querySelector('.hero-headline-text');
  if (!dynamicEl || !textEl || phrases.length < 2) return;

  let phraseIdx = 0;

  const schedule = (fn, ms) => {
    const t = window.setTimeout(() => {
      if (!document.body.contains(root)) return;
      fn();
    }, ms);
    activeTimers.push(t);
  };

  const typePhrase = (targetText, charIndex = 0) => {
    textEl.textContent = targetText.slice(0, charIndex);
    if (charIndex < targetText.length) {
      // Vitesse légèrement variable pour un rendu organique
      const jitter = 34 + ((charIndex * 17) % 24);
      schedule(() => typePhrase(targetText, charIndex + 1), jitter);
    } else {
      schedule(() => transitionToNext(), 2400);
    }
  };

  const transitionToNext = () => {
    dynamicEl.classList.add('is-exiting');
    schedule(() => {
      phraseIdx = (phraseIdx + 1) % phrases.length;
      textEl.textContent = '';
      dynamicEl.classList.remove('is-exiting');
      dynamicEl.classList.add('is-entering');
      schedule(() => {
        dynamicEl.classList.remove('is-entering');
        typePhrase(phrases[phraseIdx], 1);
      }, 60);
    }, 280);
  };

  // Laisser la première phrase lisible après l'entrée du logo, puis lancer le cycle
  schedule(() => {
    transitionToNext();
  }, startDelayMs + 2200);
}
