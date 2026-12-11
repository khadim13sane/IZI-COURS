import { escapeHtml } from '../utils/dom.js';
import { formatMathInline } from '../utils/mathFormat.js';
import { renderIcon } from './icons.js';
import { showToast } from './toast.js';

export function buildFlashcardsForLesson(lesson) {
  if (Array.isArray(lesson.flashcards) && lesson.flashcards.length) {
    return lesson.flashcards
      .map((fc, idx) => ({
        id: fc.id || `fc-${idx}`,
        tag: fc.tag || 'Révision Express',
        front: fc.front || fc.recto || '',
        back: fc.back || fc.verso || ''
      }))
      .filter((c) => c.front && c.back);
  }

  const cards = [];

  (lesson.vocabulaire || []).forEach((entry, idx) => {
    const mot = entry.mot || entry.term || '';
    const sens = entry.sens || entry.def || entry.definition || '';
    if (mot && sens) {
      cards.push({
        id: `voc-${idx}`,
        tag: 'Vocabulaire',
        front: `Définis la notion : « ${mot} »`,
        back: sens
      });
    }
  });

  (lesson.lexicon || []).forEach((entry, idx) => {
    const def = entry.def || entry.definition || '';
    if (entry.term && def) {
      cards.push({
        id: `lex-${idx}`,
        tag: 'Lexique',
        front: `Que signifie : « ${entry.term} » ?`,
        back: def
      });
    }
  });

  (lesson.sections || []).forEach((sec, idx) => {
    if (sec.formula) {
      cards.push({
        id: `form-${idx}`,
        tag: 'Formule clé',
        front: `Formule / propriété — ${sec.title}`,
        back: sec.formula
      });
    }
    (sec.callouts || []).forEach((c, cIdx) => {
      if (c.body && cards.length < 10) {
        cards.push({
          id: `trap-${idx}-${cIdx}`,
          tag: c.title || 'Point de vigilance',
          front: `Piège à éviter : ${sec.title}`,
          back: c.body
        });
      }
    });
  });

  (lesson.memo || []).forEach((m, idx) => {
    if (m && cards.length < 12) {
      cards.push({
        id: `memo-${idx}`,
        tag: 'Fiche mémo',
        front: `Point essentiel #${idx + 1} (${lesson.chapter || lesson.title})`,
        back: m
      });
    }
  });

  if (!cards.length) {
    cards.push({
      id: 'default-1',
      tag: 'Essentiel',
      front: `Quel est l’objectif principal de « ${lesson.title} » ?`,
      back: lesson.description || (lesson.objectives && lesson.objectives[0]) || 'Maîtriser les notions clés du chapitre.'
    });
  }

  return cards.slice(0, 10);
}

function formatElapsed(seconds) {
  const s = Math.max(1, Math.round(seconds));
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  const r = s % 60;
  return r ? `${m} min ${r} s` : `${m} min`;
}

export function renderFlashcardsSection(lesson) {
  const cards = buildFlashcardsForLesson(lesson);
  return `
    <section class="lesson-section" id="bloc-flashcards">
      <div class="cluster" style="justify-content:space-between;">
        <h2 class="cluster" style="gap:0.5rem;">${renderIcon('layers', { size: 22 })} <span>Flashcards · Révision Express</span></h2>
        <span class="badge badge-violet" id="flashcards-count-badge">0 / ${cards.length} maîtrisées</span>
      </div>
      <p class="muted" style="margin-top:0.35rem;">Retourne chaque carte pour vérifier tes connaissances. Swipe à gauche (« À revoir ») ou à droite (« Je maîtrise ») sur mobile.</p>

      <div id="flashcards-widget" class="flashcards-engine" style="margin-top:0.9rem;">
        <div class="progress-track">
          <div id="flashcards-progress-fill" class="progress-fill" style="width:0%;"></div>
        </div>

        <div id="flashcards-stage">
          <div class="flashcard-scene">
            <button type="button" id="flashcard-flip-btn" class="flashcard-card" aria-pressed="false" aria-label="Retourner la carte de révision">
              <span class="flashcard-face flashcard-front">
                <span class="badge badge-indigo" id="flashcard-tag">${escapeHtml(cards[0].tag)}</span>
                <strong class="flashcard-text" id="flashcard-front-text">${formatMathInline(cards[0].front)}</strong>
                <span class="muted" style="font-size:0.82rem;">Touche pour voir la réponse</span>
              </span>
              <span class="flashcard-face flashcard-back">
                <span class="badge badge-coral">Réponse</span>
                <span class="flashcard-text" id="flashcard-back-text">${formatMathInline(cards[0].back)}</span>
              </span>
            </button>
          </div>

          <div class="flashcards-actions" id="flashcards-actions" hidden>
            <button type="button" id="flashcard-review-btn" class="btn btn-coral">À revoir</button>
            <button type="button" id="flashcard-master-btn" class="btn btn-primary">
              ${renderIcon('check', { size: 16 })}
              <span>Je maîtrise</span>
            </button>
          </div>
        </div>

        <div id="flashcards-summary" class="quiz-summary-card" hidden></div>
      </div>
    </section>
  `;
}

export function bindFlashcardsWidget(container, lesson, store) {
  const widget = container.querySelector('#flashcards-widget');
  if (!widget) return;

  const initialCards = buildFlashcardsForLesson(lesson);
  let queue = [...initialCards];
  let masteredIds = new Set();
  let missedCardsMap = new Map();
  let isFlipped = false;
  let startedAt = Date.now();
  let touchStartX = 0;

  const countBadge = container.querySelector('#flashcards-count-badge');
  const progressFill = widget.querySelector('#flashcards-progress-fill');
  const stageEl = widget.querySelector('#flashcards-stage');
  const flipBtn = widget.querySelector('#flashcard-flip-btn');
  const tagEl = widget.querySelector('#flashcard-tag');
  const frontEl = widget.querySelector('#flashcard-front-text');
  const backEl = widget.querySelector('#flashcard-back-text');
  const actionsEl = widget.querySelector('#flashcards-actions');
  const summaryEl = widget.querySelector('#flashcards-summary');

  const renderCurrentCard = () => {
    const total = initialCards.length;
    const mastered = masteredIds.size;
    if (countBadge) countBadge.textContent = `${mastered} / ${total} maîtrisées`;
    if (progressFill) progressFill.style.width = `${Math.round((mastered / total) * 100)}%`;

    if (!queue.length) {
      if (stageEl) stageEl.hidden = true;
      if (summaryEl) {
        const elapsed = formatElapsed((Date.now() - startedAt) / 1000);
        const missedList = [...missedCardsMap.values()];
        if (typeof store?.addXp === 'function') {
          store.addXp(15);
        }
        summaryEl.hidden = false;
        summaryEl.innerHTML = `
          <div class="quiz-summary-header">
            <h3>Révision Express terminée !</h3>
            <span class="badge badge-coral">+15 XP</span>
          </div>
          <p><strong>${mastered} / ${total} cartes maîtrisées</strong> en ${elapsed}.</p>
          <div class="cluster">
            ${
              missedList.length
                ? `<button type="button" id="flashcards-retry-missed" class="btn btn-coral btn-sm">Revoir les cartes ratées (${missedList.length})</button>`
                : ''
            }
            <button type="button" id="flashcards-restart" class="btn btn-outline btn-sm">Recommencer la série</button>
          </div>
        `;
      }
      showToast('Révision Express terminée ! +15 XP');
      return;
    }

    const card = queue[0];
    isFlipped = false;
    flipBtn?.classList.remove('is-flipped');
    flipBtn?.setAttribute('aria-pressed', 'false');
    if (actionsEl) actionsEl.hidden = true;
    if (tagEl) tagEl.textContent = card.tag;
    if (frontEl) frontEl.innerHTML = formatMathInline(card.front);
    if (backEl) backEl.innerHTML = formatMathInline(card.back);
  };

  const setFlipped = (val) => {
    isFlipped = val;
    flipBtn?.classList.toggle('is-flipped', val);
    flipBtn?.setAttribute('aria-pressed', val ? 'true' : 'false');
    if (actionsEl) actionsEl.hidden = !val;
  };

  const handleReview = () => {
    if (!queue.length) return;
    const current = queue.shift();
    missedCardsMap.set(current.id, current);
    const insertAt = Math.min(queue.length, 2);
    queue.splice(insertAt, 0, current);
    renderCurrentCard();
  };

  const handleMaster = () => {
    if (!queue.length) return;
    const current = queue.shift();
    masteredIds.add(current.id);
    renderCurrentCard();
  };

  flipBtn?.addEventListener('click', () => setFlipped(!isFlipped));

  flipBtn?.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches?.[0]?.clientX || 0;
    },
    { passive: true }
  );
  flipBtn?.addEventListener(
    'touchend',
    (e) => {
      if (!isFlipped) return;
      const endX = e.changedTouches?.[0]?.clientX || 0;
      const dx = endX - touchStartX;
      if (dx < -55) handleReview();
      else if (dx > 55) handleMaster();
    },
    { passive: true }
  );

  widget.addEventListener('click', (e) => {
    if (e.target.closest('#flashcard-review-btn')) {
      handleReview();
    } else if (e.target.closest('#flashcard-master-btn')) {
      handleMaster();
    } else if (e.target.closest('#flashcards-retry-missed')) {
      const missedList = [...missedCardsMap.values()];
      queue = [...missedList];
      missedCardsMap.clear();
      missedList.forEach((c) => masteredIds.delete(c.id));
      startedAt = Date.now();
      if (summaryEl) summaryEl.hidden = true;
      if (stageEl) stageEl.hidden = false;
      renderCurrentCard();
    } else if (e.target.closest('#flashcards-restart')) {
      queue = [...initialCards];
      masteredIds = new Set();
      missedCardsMap.clear();
      startedAt = Date.now();
      if (summaryEl) summaryEl.hidden = true;
      if (stageEl) stageEl.hidden = false;
      renderCurrentCard();
    }
  });
}
