import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { buildQuestionPool } from '../components/quizWidget.js';
import { renderIcon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { escapeHtml } from '../utils/dom.js';
import { formatMathInline } from '../utils/mathFormat.js';

let challengeTimerId = null;

function clearChallengeTimer() {
  if (challengeTimerId) {
    window.clearInterval(challengeTimerId);
    challengeTimerId = null;
  }
}

function formatSec(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function resolveChallengeQuestions(lesson, store, idsParam) {
  const pool = buildQuestionPool(lesson, store, 15);
  if (!idsParam) return pool.slice(0, 5);
  const indices = String(idsParam)
    .split(',')
    .map((v) => Number(v.trim()))
    .filter((n) => Number.isInteger(n) && n >= 0 && n < pool.length);
  if (!indices.length) return pool.slice(0, 5);
  return indices.map((idx) => pool[idx]).slice(0, 5);
}

export function buildChallengeUrl(lesson, { challenger, score, total, indices }) {
  const base =
    typeof window !== 'undefined' && window.location
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://daradjisn.vercel.app/';
  const query = new URLSearchParams({
    classe: lesson.classId,
    matiere: lesson.subjectId,
    lecon: lesson.id,
    challenger,
    score: String(score),
    total: String(total),
    ids: (indices || [0, 1, 2, 3, 4]).join(',')
  });
  return `${base}#/defi?${query.toString()}`;
}

export function renderChallengeView(store, params = {}) {
  clearChallengeTimer();
  const lessonId = params.lecon || '';
  const lesson = lessonId ? store.getLessonById(lessonId) : null;

  if (!lesson) {
    return `
      <div class="container section">
        <div class="card">
          <h1>Défi introuvable</h1>
          <p class="muted">Ce lien de défi est incomplet ou la leçon demandée n’existe pas.</p>
          <a href="#/" class="btn btn-primary" style="align-self:flex-start;">Retour à l’accueil</a>
        </div>
      </div>
    `;
  }

  const challenger = String(params.challenger || 'Un ami').trim() || 'Un ami';
  const questions = resolveChallengeQuestions(lesson, store, params.ids);
  const total = Math.max(1, Number(params.total) || questions.length);
  const targetScore = Math.min(total, Math.max(0, Number(params.score) || 0));
  const cls = store.getClassById(lesson.classId);
  const subj = store.getSubjectById(lesson.subjectId);
  const defaultPlayer = store.getState().profile?.firstName || '';

  return `
    <div class="container">
      ${renderBreadcrumb(
        [
          { label: 'Accueil', href: '#/' },
          { label: cls?.name || lesson.classId, href: `#/classe/${encodeURIComponent(lesson.classId)}` },
          { label: 'Défi entre amis' }
        ],
        {
          title: `DaradjiSN — Défi de ${challenger}`,
          text: `${challenger} te défie sur ${lesson.title} (${targetScore}/${total})`
        }
      )}

      <section class="section" style="padding-top:0.75rem;">
        <article class="card challenge-hero-card" id="challenge-intro-card">
          <div class="cluster">
            <span class="badge badge-coral">Défi WhatsApp</span>
            <span class="badge badge-violet">${escapeHtml(cls?.name || '')} · ${escapeHtml(subj?.name || '')}</span>
          </div>
          <h1>${escapeHtml(challenger)} te défie sur « ${escapeHtml(lesson.title)} »</h1>
          <p class="muted" style="font-size:1.02rem;">
            Score à battre : <strong style="color:var(--indigo-900);">${targetScore} / ${total}</strong> · ${questions.length} question${questions.length > 1 ? 's' : ''} · aucune inscription requise.
          </p>

          <div class="form-field" style="max-width:340px;">
            <label for="challenge-player-name">Ton prénom</label>
            <input
              id="challenge-player-name"
              type="text"
              class="input"
              placeholder="Ex. Moussa, Fatou..."
              value="${escapeHtml(defaultPlayer === 'Awa' ? '' : defaultPlayer)}"
            />
          </div>

          <div class="cluster">
            <button type="button" id="challenge-start-btn" class="btn btn-primary">
              Relever le défi maintenant
            </button>
            <a href="#/lecon/${encodeURIComponent(lesson.id)}" class="btn btn-outline btn-sm">Lire la leçon d’abord</a>
          </div>
        </article>

        <article class="card" id="challenge-play-card" hidden>
          <div class="cluster" style="justify-content:space-between;">
            <strong id="challenge-progress-text">Question 1 / ${questions.length}</strong>
            <span class="badge badge-indigo" id="challenge-chrono">00:00</span>
          </div>
          <div class="progress-track">
            <div id="challenge-progress-fill" class="progress-fill" style="width:0%;"></div>
          </div>

          <div id="challenge-questions-list" style="margin-top:0.5rem;">
            ${questions
              .map(
                (q, qIdx) => `
              <div class="quiz-question-card" data-q-index="${qIdx}">
                <p class="quiz-question-text">${qIdx + 1}. ${formatMathInline(q.question)}</p>
                <div class="quiz-options" role="group" aria-label="Choix pour la question ${qIdx + 1}">
                  ${q.options
                    .map(
                      (opt, oIdx) => `
                    <button type="button" class="quiz-option" data-q-index="${qIdx}" data-opt-index="${oIdx}">
                      <span class="quiz-option-letter" aria-hidden="true">${String.fromCharCode(65 + oIdx)}</span>
                      <span class="quiz-option-text">${formatMathInline(opt)}</span>
                    </button>
                  `
                    )
                    .join('')}
                </div>
                <div class="quiz-feedback" id="challenge-fb-${qIdx}" hidden></div>
              </div>
            `
              )
              .join('')}
          </div>
        </article>

        <article class="card challenge-result-card" id="challenge-result-card" hidden></article>
      </section>
    </div>
  `;
}

export function bindChallengeView(container, store, params = {}) {
  bindBreadcrumbShare(container, {
    title: 'DaradjiSN — Défi entre amis',
    text: 'Relève ce défi de quiz sur DaradjiSN sans rien télécharger !'
  });

  const lesson = params.lecon ? store.getLessonById(params.lecon) : null;
  if (!lesson) return;

  const challenger = String(params.challenger || 'Un ami').trim() || 'Un ami';
  const questions = resolveChallengeQuestions(lesson, store, params.ids);
  const total = questions.length;
  const targetScore = Math.min(total, Math.max(0, Number(params.score) || 0));

  const introCard = container.querySelector('#challenge-intro-card');
  const playCard = container.querySelector('#challenge-play-card');
  const resultCard = container.querySelector('#challenge-result-card');
  const nameInput = container.querySelector('#challenge-player-name');
  const startBtn = container.querySelector('#challenge-start-btn');
  const chronoEl = container.querySelector('#challenge-chrono');
  const progressText = container.querySelector('#challenge-progress-text');
  const progressFill = container.querySelector('#challenge-progress-fill');

  let playerName = 'Toi';
  let elapsedSeconds = 0;
  const answers = new Map();

  startBtn?.addEventListener('click', () => {
    playerName = String(nameInput?.value || '').trim() || 'Toi';
    if (introCard) introCard.hidden = true;
    if (playCard) playCard.hidden = false;
    elapsedSeconds = 0;
    clearChallengeTimer();
    challengeTimerId = window.setInterval(() => {
      elapsedSeconds += 1;
      if (chronoEl) chronoEl.textContent = formatSec(elapsedSeconds);
    }, 1000);
  });

  playCard?.addEventListener('click', (e) => {
    const optBtn = e.target.closest('.quiz-option');
    if (!optBtn) return;

    const qIdx = Number(optBtn.dataset.qIndex);
    const oIdx = Number(optBtn.dataset.optIndex);
    const q = questions[qIdx];
    if (!q || answers.has(qIdx)) return;

    const isRight = oIdx === q.correctIndex;
    answers.set(qIdx, isRight);

    const card = playCard.querySelector(`.quiz-question-card[data-q-index="${qIdx}"]`);
    card.querySelectorAll('.quiz-option').forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) btn.classList.add('is-correct');
      else if (idx === oIdx && !isRight) btn.classList.add('is-wrong');
    });

    const fb = card.querySelector(`#challenge-fb-${qIdx}`);
    if (fb) {
      fb.hidden = false;
      fb.className = `quiz-feedback is-open ${isRight ? 'is-right' : 'is-wrong'}`;
      fb.innerHTML = `<strong>${isRight ? 'Bonne réponse !' : 'Mauvaise réponse.'}</strong> ${formatMathInline(q.explanation || '')}`;
    }

    const answered = answers.size;
    if (progressText) {
      progressText.textContent = `Question ${Math.min(answered + 1, total)} / ${total} · ${answered} répondue${answered > 1 ? 's' : ''}`;
    }
    if (progressFill) {
      progressFill.style.width = `${Math.round((answered / total) * 100)}%`;
    }

    if (answered >= total) {
      clearChallengeTimer();
      let myScore = 0;
      answers.forEach((v) => {
        if (v) myScore += 1;
      });
      const verdict =
        myScore > targetScore
          ? 'Victoire !'
          : myScore === targetScore
          ? 'Égalité !'
          : 'Bien tenté !';
      const verdictClass =
        myScore > targetScore ? 'badge-success' : myScore === targetScore ? 'badge-violet' : 'badge-coral';

      const returnUrl = buildChallengeUrl(lesson, {
        challenger: playerName === 'Toi' ? 'Ton ami(e)' : playerName,
        score: myScore,
        total,
        indices: params.ids ? String(params.ids).split(',').map(Number) : questions.map((_, i) => i)
      });
      const waMessage = `${playerName === 'Toi' ? 'J’ai' : `${playerName} a`} fait ${myScore}/${total} sur « ${lesson.title} » sur DaradjiSN ! Peux-tu battre ce score en 1 min sans rien télécharger ? ${returnUrl}`;

      if (resultCard) {
        resultCard.hidden = false;
        resultCard.innerHTML = `
          <div class="cluster" style="justify-content:space-between;">
            <h2>Résultat du face-à-face</h2>
            <span class="badge ${verdictClass}">${verdict}</span>
          </div>
          <div class="challenge-versus-box">
            <strong>${escapeHtml(playerName)} : ${myScore}/${total}</strong>
            <span class="muted">vs</span>
            <strong>${escapeHtml(challenger)} : ${targetScore}/${total}</strong>
          </div>
          <p class="muted">Temps réalisé : ${formatSec(elapsedSeconds)} · Leçon : ${escapeHtml(lesson.title)}</p>
          <div class="cluster">
            <a
              href="https://wa.me/?text=${encodeURIComponent(waMessage)}"
              target="_blank"
              rel="noopener"
              class="btn btn-whatsapp"
              id="challenge-return-wa"
            >
              ${renderIcon('share', { size: 16 })}
              <span>Renvoyer mon score sur WhatsApp</span>
            </a>
            <a href="#/lecon/${encodeURIComponent(lesson.id)}" class="btn btn-outline">Voir la leçon complète</a>
          </div>
        `;
        resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      showToast(`Défi terminé : ${myScore}/${total} !`);
    }
  });
}
