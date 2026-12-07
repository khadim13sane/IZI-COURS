import { renderIcon } from './icons.js';
import { showToast } from './toast.js';
import { escapeHtml } from '../utils/dom.js';

let activeAudioCleanup = null;

export function stopLessonAudio() {
  if (typeof activeAudioCleanup === 'function') {
    try {
      activeAudioCleanup();
    } catch {
      // Ignore cleanup errors
    }
    activeAudioCleanup = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speechSynthesis cancel errors
    }
  }
  if (typeof document !== 'undefined') {
    document.querySelectorAll('.is-audio-reading').forEach((el) => {
      el.classList.remove('is-audio-reading');
    });
  }
}

function cleanSpeechText(raw) {
  return String(raw || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 sur $2')
    .replace(/\\sqrt\{([^}]+)\}/g, 'racine carrée de $1')
    .replace(/\\times/g, ' fois ')
    .replace(/\\div/g, ' divisé par ')
    .replace(/\\le/g, ' inférieur ou égal à ')
    .replace(/\\ge/g, ' supérieur ou égal à ')
    .replace(/\\neq/g, ' différent de ')
    .replace(/\\approx/g, ' environ égal à ')
    .replace(/\\(|\\)|\\\[|\\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildLessonAudioSegments(lesson) {
  const segments = [];
  const intro = cleanSpeechText(`${lesson.title}. ${lesson.description || ''}`);
  if (intro) {
    segments.push({
      label: 'Résumé de la leçon',
      targetId: 'lesson-paper-header',
      text: intro
    });
  }

  if (Array.isArray(lesson.objectives) && lesson.objectives.length) {
    const objText = cleanSpeechText(`Objectifs à retenir : ${lesson.objectives.join('. ')}`);
    if (objText) {
      segments.push({
        label: 'Objectifs de la leçon',
        targetId: 'bloc-objectifs',
        text: objText
      });
    }
  }

  if (Array.isArray(lesson.memo) && lesson.memo.length) {
    lesson.memo.forEach((item, idx) => {
      const txt = cleanSpeechText(item);
      if (txt) {
        segments.push({
          label: `Fiche mémo (${idx + 1}/${lesson.memo.length})`,
          targetId: 'bloc-memo',
          text: txt
        });
      }
    });
  } else if (Array.isArray(lesson.sections) && lesson.sections.length) {
    const firstSec = lesson.sections[0];
    const secText = cleanSpeechText(`${firstSec.title}. ${(firstSec.paragraphs || []).slice(0, 2).join(' ')}`);
    if (secText) {
      segments.push({
        label: firstSec.title || 'Essentiel du cours',
        targetId: firstSec.id || 'lesson-paper',
        text: secText
      });
    }
  }

  return segments;
}

function formatAudioTime(seconds) {
  const s = Math.max(0, Math.floor(seconds || 0));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function renderLessonAudioPlayer(lesson) {
  const hasMp3 = Boolean(lesson.audioUrl);
  const engineLabel = hasMp3 ? 'Audio MP3 léger' : 'Synthèse vocale FR · 0 data';

  return `
    <section class="lesson-audio-bar" id="lesson-audio-player" aria-label="Mode Écoute Audio">
      <div class="lesson-audio-top">
        <div class="cluster">
          <span class="lesson-audio-icon" aria-hidden="true">${renderIcon('headphones', { size: 18 })}</span>
          <div>
            <strong style="font-size:0.95rem;">Écouter l’essentiel (2 min)</strong>
            <div class="muted" id="audio-active-label" style="font-size:0.8rem;">
              Prêt à écouter : résumé, objectifs et fiche mémo
            </div>
          </div>
        </div>
        <span class="badge ${hasMp3 ? 'badge-violet' : 'badge-indigo'}">${engineLabel}</span>
      </div>

      <div class="lesson-audio-controls">
        <button type="button" id="audio-play-btn" class="btn btn-primary btn-sm" aria-pressed="false">
          ${renderIcon('play', { size: 15 })}
          <span id="audio-play-label">Écouter</span>
        </button>

        <button type="button" id="audio-rewind-btn" class="btn btn-outline btn-sm" aria-label="Reculer de 10 secondes">
          ${renderIcon('rewind', { size: 14 })}
          <span>-10s</span>
        </button>

        <div class="lesson-audio-progress-wrap" aria-label="Progression de la lecture">
          <div class="lesson-audio-progress-track" id="audio-progress-track">
            <div class="lesson-audio-progress-fill" id="audio-progress-fill" style="width:0%;"></div>
          </div>
          <span class="lesson-audio-time" id="audio-time-label">${hasMp3 ? '0:00 / 2:00' : '0 / 0'}</span>
        </div>

        <div class="cluster" role="group" aria-label="Vitesse de lecture" style="gap:0.25rem;">
          <button type="button" class="btn btn-primary btn-sm audio-rate-btn" data-audio-rate="1">1x</button>
          <button type="button" class="btn btn-outline btn-sm audio-rate-btn" data-audio-rate="1.25">1.25x</button>
          <button type="button" class="btn btn-outline btn-sm audio-rate-btn" data-audio-rate="1.5">1.5x</button>
        </div>
      </div>

      ${hasMp3 ? `<audio id="lesson-html5-audio" preload="metadata" src="${escapeHtml(lesson.audioUrl)}"></audio>` : ''}
    </section>
  `;
}

export function bindLessonAudioPlayer(container, lesson) {
  stopLessonAudio();

  const root = container.querySelector('#lesson-audio-player');
  if (!root) return;

  const playBtn = root.querySelector('#audio-play-btn');
  const playLabel = root.querySelector('#audio-play-label');
  const rewindBtn = root.querySelector('#audio-rewind-btn');
  const fillEl = root.querySelector('#audio-progress-fill');
  const timeEl = root.querySelector('#audio-time-label');
  const activeLabel = root.querySelector('#audio-active-label');
  const rateBtns = root.querySelectorAll('[data-audio-rate]');
  const htmlAudio = root.querySelector('#lesson-html5-audio');

  let currentRate = 1;

  const setRateButtons = (rate) => {
    currentRate = rate;
    rateBtns.forEach((btn) => {
      const isActive = Number(btn.dataset.audioRate) === rate;
      btn.className = `btn btn-sm audio-rate-btn ${isActive ? 'btn-primary' : 'btn-outline'}`;
    });
  };

  const setPlayingUI = (playing) => {
    if (!playBtn || !playLabel) return;
    playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    playLabel.textContent = playing ? 'Pause' : 'Écouter';
    const svg = playBtn.querySelector('svg');
    if (svg) {
      svg.outerHTML = renderIcon(playing ? 'pause' : 'play', { size: 15 });
    }
  };

  const highlightTarget = (targetId) => {
    container.querySelectorAll('.is-audio-reading').forEach((el) => el.classList.remove('is-audio-reading'));
    if (!targetId) return;
    const el = container.querySelector(`#${targetId}`);
    if (el) el.classList.add('is-audio-reading');
  };

  if (htmlAudio) {
    htmlAudio.addEventListener('timeupdate', () => {
      const dur = htmlAudio.duration || 120;
      const cur = htmlAudio.currentTime || 0;
      const pct = Math.min(100, Math.max(0, (cur / dur) * 100));
      if (fillEl) fillEl.style.width = `${pct}%`;
      if (timeEl) timeEl.textContent = `${formatAudioTime(cur)} / ${formatAudioTime(dur)}`;
    });

    htmlAudio.addEventListener('ended', () => {
      setPlayingUI(false);
      if (activeLabel) activeLabel.textContent = 'Lecture terminée.';
      highlightTarget(null);
    });

    playBtn?.addEventListener('click', () => {
      if (htmlAudio.paused) {
        htmlAudio.playbackRate = currentRate;
        htmlAudio.play().catch(() => showToast('Lecture audio impossible pour le moment.'));
        setPlayingUI(true);
        if (activeLabel) activeLabel.textContent = 'Lecture audio MP3 en cours...';
      } else {
        htmlAudio.pause();
        setPlayingUI(false);
        if (activeLabel) activeLabel.textContent = 'Lecture en pause';
      }
    });

    rewindBtn?.addEventListener('click', () => {
      htmlAudio.currentTime = Math.max(0, (htmlAudio.currentTime || 0) - 10);
    });

    rateBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const rate = Number(btn.dataset.audioRate) || 1;
        setRateButtons(rate);
        htmlAudio.playbackRate = rate;
      });
    });

    activeAudioCleanup = () => {
      htmlAudio.pause();
      htmlAudio.currentTime = 0;
    };
    return;
  }

  // Moteur Synthèse vocale (window.speechSynthesis fr-FR)
  const segments = buildLessonAudioSegments(lesson);
  if (timeEl) timeEl.textContent = `0 / ${segments.length}`;

  let currentIdx = 0;
  let isPlaying = false;
  let isPaused = false;
  let runToken = 0;

  const pickFrenchVoice = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return voices.find((v) => /^fr[-_]?FR/i.test(v.lang)) || voices.find((v) => /^fr/i.test(v.lang)) || null;
  };

  const speakSegment = (idx) => {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      showToast('Synthèse vocale non prise en charge sur ce navigateur.');
      setPlayingUI(false);
      return;
    }
    if (idx >= segments.length) {
      isPlaying = false;
      isPaused = false;
      currentIdx = 0;
      setPlayingUI(false);
      if (fillEl) fillEl.style.width = '100%';
      if (activeLabel) activeLabel.textContent = 'Écoute de l’essentiel terminée.';
      highlightTarget(null);
      return;
    }

    const token = ++runToken;
    currentIdx = idx;
    const seg = segments[idx];

    if (fillEl) fillEl.style.width = `${Math.round(((idx + 1) / segments.length) * 100)}%`;
    if (timeEl) timeEl.textContent = `${idx + 1} / ${segments.length}`;
    if (activeLabel) activeLabel.textContent = `En cours : ${seg.label}`;
    highlightTarget(seg.targetId);

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(seg.text);
    utterance.lang = 'fr-FR';
    utterance.rate = currentRate;
    const frVoice = pickFrenchVoice();
    if (frVoice) utterance.voice = frVoice;

    utterance.onend = () => {
      if (token !== runToken || !isPlaying || isPaused) return;
      speakSegment(idx + 1);
    };
    utterance.onerror = () => {
      if (token !== runToken) return;
      isPlaying = false;
      setPlayingUI(false);
      highlightTarget(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  playBtn?.addEventListener('click', () => {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      showToast('Synthèse vocale non disponible sur ce navigateur.');
      return;
    }
    if (!segments.length) {
      showToast('Aucun texte à lire pour cette leçon.');
      return;
    }

    if (isPlaying && !isPaused) {
      isPaused = true;
      window.speechSynthesis.pause();
      setPlayingUI(false);
      if (activeLabel) activeLabel.textContent = 'Lecture en pause';
    } else if (isPlaying && isPaused) {
      isPaused = false;
      window.speechSynthesis.resume();
      setPlayingUI(true);
      if (activeLabel) activeLabel.textContent = `En cours : ${segments[currentIdx]?.label || ''}`;
    } else {
      isPlaying = true;
      isPaused = false;
      setPlayingUI(true);
      speakSegment(currentIdx);
    }
  });

  rewindBtn?.addEventListener('click', () => {
    if (!segments.length) return;
    const prevIdx = Math.max(0, currentIdx - 1);
    currentIdx = prevIdx;
    if (isPlaying) {
      isPaused = false;
      setPlayingUI(true);
      speakSegment(prevIdx);
    } else {
      if (fillEl) fillEl.style.width = `${Math.round((prevIdx / segments.length) * 100)}%`;
      if (timeEl) timeEl.textContent = `${prevIdx} / ${segments.length}`;
    }
  });

  rateBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const rate = Number(btn.dataset.audioRate) || 1;
      setRateButtons(rate);
      if (isPlaying && !isPaused) {
        speakSegment(currentIdx);
      }
    });
  });

  activeAudioCleanup = () => {
    runToken += 1;
    isPlaying = false;
    isPaused = false;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    highlightTarget(null);
  };
}
