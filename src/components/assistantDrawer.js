import { escapeHtml } from '../utils/dom.js';
import { formatExerciseContent } from '../utils/mathFormat.js';
import { renderIcon } from './icons.js';

export function buildAssistantContext(store, routeInfo = {}) {
  const { lessonId, classId, subjectId } = routeInfo;
  const profile = store.getState().profile || {};
  const lesson = lessonId ? store.getLessonById(lessonId) : null;
  const activeClassId = lesson?.classId || classId || profile.classId || '3eme';
  const activeSubjectId = lesson?.subjectId || subjectId || '';
  const cls = store.getClassById(activeClassId);
  const subj = activeSubjectId ? store.getSubjectById(activeSubjectId) : null;

  let badgeLabel = `Contexte : ${cls?.name || '3ème'}`;
  if (lesson) {
    badgeLabel = `Contexte : ${lesson.title} (${cls?.name || activeClassId})`;
  } else if (subj) {
    badgeLabel = `Contexte : ${subj.name} (${cls?.name || activeClassId})`;
  }

  return {
    lesson,
    classId: activeClassId,
    className: cls?.name || activeClassId,
    subjectId: activeSubjectId,
    subjectName: subj?.name || '',
    badgeLabel
  };
}

export function generateAssistantReply(question, store, ctx, { coachMode = true, hasImage = false } = {}) {
  const q = question.toLowerCase();
  const lesson = ctx?.lesson;
  const chapterName = lesson?.title || ctx?.subjectName || ctx?.className || 'ton programme';

  if (hasImage) {
    return coachMode
      ? `J’ai bien reçu la photo de ton exercice sur « ${chapterName} » ! (La lecture automatique d’image nécessitera une IA distante.) Pour qu’on le résolve ensemble étape par étape : recopie la première ligne ou dis-moi ce que l’énoncé demande de calculer en premier.`
      : `Photo reçue pour « ${chapterName} ». La lecture automatique d’image sera activée avec le serveur IA : en attendant, tape la question ou la formule clé pour obtenir le corrigé détaillé.`;
  }

  if (q.includes('wolof')) {
    if (lesson) {
      return `Naka mu ngi ci « ${lesson.title} » (${ctx.className}) : Xoolal bu baax liñu la laaj ci njëlbéen gi, jëfandikool formule bi ci cours bi (ex. ${lesson.sections?.[0]?.formula || 'méthode du chapitre'}), te nga seet ndax sa unité yi dañu yem. Bëgg nga ma jox la ab misaal ?`;
    }
    return 'Naka ! Ci Daraji, soo bëggee jàng bu baax : tànnal sa classe, jàngal cours bi ndank-ndank, te nga jéemaat exercices yi ak quiz bi. Ban chapitre nga bëgg ñu waxtaane ci wolof ?';
  }

  if (q.includes('plus simplement') || q.includes('simple')) {
    if (lesson) {
      return coachMode
        ? `En mots simples pour « ${lesson.title} » : retiens d’abord l’idée centrale — ${lesson.description} Avant de continuer, quelle notion te semble encore floue dans ce chapitre ?`
        : `En résumé simple sur « ${lesson.title} » :\n${lesson.description}\nAstuce clé : ${lesson.memo?.[0] || 'Relis l’exemple résolu avant de passer aux exercices.'}`;
    }
    return 'Pour comprendre simplement : découpe toujours la leçon en 3 morceaux — 1) la définition, 2) la formule ou règle, 3) un petit exemple chiffré.';
  }

  if (q.includes('exercice type examen') || q.includes('examen')) {
    if (lesson && lesson.exercises?.length) {
      const ex = lesson.exercises[0];
      return coachMode
        ? `Voici un entraînement type examen sur « ${lesson.title} » :\n${ex.statement}\nÉtape 1 : quelle formule ou propriété du cours vas-tu utiliser en premier ?`
        : `Exercice type sur « ${lesson.title} » :\n${ex.statement}\nCorrection :\n${ex.solution}`;
    }
    return 'Astuce examen (BFEM / Bac) : va dans la rubrique « Annales » pour traiter un sujet complet de 2020 à 2025 sur 20 points avec le chronomètre !';
  }

  if (q.includes('indice') || q.includes('sans la réponse')) {
    if (lesson) {
      const formulaHint = lesson.sections?.find((s) => s.formula)?.formula;
      return `Indice sans te donner la réponse sur « ${lesson.title} » : relis les données de l’énoncé, vérifie les unités${
        formulaHint ? `, puis appuie-toi sur la relation : \\(${formulaHint.split('|')[0].trim()}\\)` : ''
      }. Quelle est la première étape que tu proposes ?`;
    }
    return 'Indice méthode : identifie d’abord ce qui est connu dans l’énoncé, puis écris la formule reliant ces données à l’inconnue.';
  }

  if (q.includes('thalès') || q.includes('thales')) {
    return coachMode
      ? 'Mode Coach (Thalès) : avant de calculer, deux conditions doivent être réunies. Peux-tu me citer laquelle concerne les droites, et écrire le rapport \\(\\frac{AM}{AB} = \\frac{AN}{AC}\\) ?'
      : 'Théorème de Thalès : si \\((MN) // (BC)\\) avec A, M, B et A, N, C alignés, alors \\(\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}\\).';
  }

  if (lesson) {
    return coachMode
      ? `Mode Coach actif sur « ${lesson.title} » (${ctx.className}) : dis-moi à quelle étape tu bloques (définition, formule ou calcul) et je te guiderai avec une question courte à la fois.`
      : `Sur « ${lesson.title} » (${ctx.className}), consulte les formules clés de la fiche puis teste-toi avec le quiz interactif en bas de leçon.`;
  }

  return coachMode
    ? `Mode Coach actif (${ctx.className}) : pose-moi une question sur un chapitre ou clique sur une action rapide ci-dessous, je te guiderai étape par étape.`
    : `Assistant Daraji (${ctx.className}) prêt : ouvre une leçon pour obtenir une aide ciblée sur ton chapitre.`;
}

export function renderMessageBubble(msg) {
  const isUser = msg.role === 'user';
  const imgHtml = msg.imageDataUrl
    ? `<img src="${escapeHtml(msg.imageDataUrl)}" alt="Photo d’exercice envoyée" class="chat-bubble-img" />`
    : '';
  const bodyHtml = isUser ? escapeHtml(msg.text) : formatExerciseContent(msg.text);
  return `
    <div class="chat-bubble ${isUser ? 'chat-bubble-user' : 'chat-bubble-bot'}">
      ${imgHtml}
      <div class="chat-bubble-content">${bodyHtml}</div>
    </div>
  `;
}

export function renderAssistantShell(store, isOpen, routeInfo = {}) {
  const { assistantHistory } = store.getState();
  const ctx = buildAssistantContext(store, routeInfo);
  const coachMode = typeof window !== 'undefined' && window.__darajiCoachMode !== undefined
    ? Boolean(window.__darajiCoachMode)
    : true;
  const collapseChips = assistantHistory.length > 2;

  return `
    <section
      id="assistant-drawer"
      class="assistant-drawer"
      role="dialog"
      aria-label="Assistant d'étude Daraji"
      ${isOpen ? '' : 'hidden'}
    >
      <header class="assistant-header">
        <div class="stack-sm" style="gap:0.25rem;min-width:0;">
          <strong class="assistant-title">Assistant d’étude Daraji</strong>
          <span class="assistant-context-badge" id="assistant-context-badge">${escapeHtml(ctx.badgeLabel)}</span>
          <label class="assistant-coach-toggle">
            <input type="checkbox" id="assistant-coach-toggle" ${coachMode ? 'checked' : ''} />
            <span>Mode Coach (indices étape par étape)</span>
          </label>
        </div>
        <div class="cluster" style="gap:0.35rem;">
          <a href="#/assistant" class="btn btn-outline btn-sm" style="font-size:0.75rem;padding:0.25rem 0.55rem;">Plein écran</a>
          <button type="button" id="assistant-close-btn" class="assistant-close-btn" aria-label="Fermer l'assistant">
            ${renderIcon('close', { size: 17 })}
          </button>
        </div>
      </header>

      <div class="assistant-messages" id="assistant-messages">
        ${assistantHistory.map((msg) => renderMessageBubble(msg)).join('')}
      </div>

      ${
        collapseChips
          ? `<div class="assistant-chips-bar">
              <button type="button" id="assistant-toggle-chips" class="assistant-chips-toggle" aria-expanded="false">
                Actions rapides ▾
              </button>
            </div>`
          : ''
      }

      <div class="assistant-suggestions" id="assistant-suggestions" role="group" aria-label="Actions rapides" ${collapseChips ? 'hidden' : ''}>
        <button type="button" class="btn btn-outline btn-sm assistant-chip" data-prompt="Explique plus simplement">Expliquer simplement</button>
        <button type="button" class="btn btn-outline btn-sm assistant-chip" data-prompt="Donne un exercice type examen">Exercice type examen</button>
        <button type="button" class="btn btn-outline btn-sm assistant-chip" data-prompt="Explique en wolof">Expliquer en wolof</button>
        <button type="button" class="btn btn-outline btn-sm assistant-chip" data-prompt="Donne-moi un indice (sans la réponse)">Donner un indice</button>
      </div>

      <div id="assistant-photo-preview" class="assistant-photo-preview" hidden>
        <img id="assistant-photo-thumb" src="" alt="Aperçu de l’exercice" />
        <span class="muted" style="font-size:0.8rem;flex:1;">Photo prête à l’envoi</span>
        <button type="button" id="assistant-photo-clear" class="btn btn-outline btn-sm" aria-label="Retirer la photo">×</button>
      </div>

      <form id="assistant-form" class="assistant-form">
        <input type="file" id="assistant-photo-input" accept="image/*" capture="environment" hidden />
        <button type="button" id="assistant-photo-btn" class="btn btn-outline btn-sm" aria-label="Importer ou photographier un exercice" title="Prendre en photo un exercice">
          ${renderIcon('camera', { size: 17 })}
        </button>
        <label for="assistant-input" class="sr-only">Pose ta question à l'assistant Daraji</label>
        <input id="assistant-input" class="assistant-input" type="text" placeholder="Pose ta question..." />
        <button type="submit" class="btn btn-primary btn-sm">Envoyer</button>
      </form>
    </section>
  `;
}

export function bindAssistantEvents(root, store, getRouteInfo) {
  const triggerBtn = root.querySelector('#header-assistant-btn');
  const drawer = root.querySelector('#assistant-drawer');
  const closeBtn = root.querySelector('#assistant-close-btn');
  const coachToggle = root.querySelector('#assistant-coach-toggle');
  const form = root.querySelector('#assistant-form');
  const input = root.querySelector('#assistant-input');
  const messagesEl = root.querySelector('#assistant-messages');
  const photoInput = root.querySelector('#assistant-photo-input');
  const photoBtn = root.querySelector('#assistant-photo-btn');
  const photoPreview = root.querySelector('#assistant-photo-preview');
  const photoThumb = root.querySelector('#assistant-photo-thumb');
  const photoClear = root.querySelector('#assistant-photo-clear');

  if (!drawer) return;

  let pendingImageUrl = '';
  let coachMode = coachToggle ? coachToggle.checked : true;

  const setOpen = (open) => {
    drawer.hidden = !open;
    triggerBtn?.setAttribute('aria-expanded', open ? 'true' : 'false');
    window.__darajiAssistantOpen = open;
    if (open && messagesEl) {
      messagesEl.scrollTop = messagesEl.scrollHeight;
      input?.focus();
    }
  };

  triggerBtn?.addEventListener('click', () => setOpen(drawer.hidden));
  closeBtn?.addEventListener('click', () => setOpen(false));

  const toggleChipsBtn = root.querySelector('#assistant-toggle-chips');
  const suggestionsBox = root.querySelector('#assistant-suggestions');
  toggleChipsBtn?.addEventListener('click', () => {
    if (!suggestionsBox) return;
    const willOpen = suggestionsBox.hidden;
    suggestionsBox.hidden = !willOpen;
    toggleChipsBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    toggleChipsBtn.textContent = willOpen ? 'Masquer actions rapides ▴' : 'Actions rapides ▾';
  });

  coachToggle?.addEventListener('change', () => {
    coachMode = coachToggle.checked;
    window.__darajiCoachMode = coachMode;
  });

  photoBtn?.addEventListener('click', () => photoInput?.click());
  photoInput?.addEventListener('change', () => {
    const file = photoInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      pendingImageUrl = String(reader.result || '');
      if (photoThumb) photoThumb.src = pendingImageUrl;
      if (photoPreview) photoPreview.hidden = !pendingImageUrl;
    };
    reader.readAsDataURL(file);
  });

  photoClear?.addEventListener('click', () => {
    pendingImageUrl = '';
    if (photoInput) photoInput.value = '';
    if (photoThumb) photoThumb.src = '';
    if (photoPreview) photoPreview.hidden = true;
  });

  const submitQuestion = (text) => {
    const clean = String(text || '').trim();
    const hasImage = Boolean(pendingImageUrl);
    if (!clean && !hasImage) return;

    const routeInfo = typeof getRouteInfo === 'function' ? getRouteInfo() : { lessonId: getRouteInfo };
    const ctx = buildAssistantContext(store, routeInfo);
    const userMsg = clean || 'Voici la photo de mon exercice.';

    store.addAssistantMessage('user', userMsg);
    const reply = generateAssistantReply(userMsg, store, ctx, { coachMode, hasImage });
    store.addAssistantMessage('bot', reply);

    const { assistantHistory } = store.getState();
    messagesEl.innerHTML = assistantHistory
      .map((msg, idx) => {
        if (hasImage && idx === assistantHistory.length - 2) {
          return renderMessageBubble({ ...msg, imageDataUrl: pendingImageUrl });
        }
        return renderMessageBubble(msg);
      })
      .join('');
    messagesEl.scrollTop = messagesEl.scrollHeight;

    pendingImageUrl = '';
    if (photoInput) photoInput.value = '';
    if (photoThumb) photoThumb.src = '';
    if (photoPreview) photoPreview.hidden = true;
  };

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    submitQuestion(input.value);
    input.value = '';
  });

  drawer.querySelectorAll('.assistant-chip').forEach((chip) => {
    chip.addEventListener('click', () => submitQuestion(chip.dataset.prompt || chip.textContent));
  });
}
