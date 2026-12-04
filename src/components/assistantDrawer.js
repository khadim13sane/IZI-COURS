import { escapeHtml } from '../utils/dom.js';
import { renderIcon } from './icons.js';

function generateAssistantReply(question, store, currentLessonId) {
  const q = question.toLowerCase();
  const lesson = currentLessonId ? store.getLessonById(currentLessonId) : null;

  if (q.includes('thalès') || q.includes('thales')) {
    return 'Pour le théorème de Thalès : 1) vérifie l’alignement des points depuis le sommet commun ; 2) vérifie le parallélisme des deux droites ; 3) écris AM/AB = AN/AC = MN/BC en gardant toujours le petit triangle en haut. Tu veux qu’on fasse l’exercice 1 ensemble ?';
  }
  if (q.includes('bfem')) {
    return 'Pour bien préparer le BFEM (3ème) : commence par les fiches de révision et les sujets blancs de Mathématiques et de Français. Enregistre tes leçons clés pour les relire hors connexion le soir.';
  }
  if (q.includes('bac') || q.includes('dissertation') || q.includes('philo')) {
    return 'Pour la dissertation au Bac (Philosophie ou Français) : une introduction réussie suit 4 temps — amorce, définition des termes du sujet, formulation du problème (tension), et annonce du plan en 2 ou 3 parties.';
  }
  if (q.includes('indice') || q.includes('exercice') || q.includes('aide')) {
    if (lesson && lesson.exercises?.length) {
      return `Sur « ${lesson.title} », commence par relire les données chiffrées de « ${lesson.exercises[0].title} », écris la formule ou propriété adaptée au brouillon, puis vérifie avec la correction détaillée en bas de page.`;
    }
    return 'Astuce méthode : souligne les mots-clés de l’énoncé, note ce que l’on cherche et écris la propriété du cours correspondante avant tout calcul.';
  }
  if (q.includes('hors') || q.includes('connexion') || q.includes('offline')) {
    return 'Dans n’importe quelle leçon, clique sur le bouton « Hors connexion » dans la barre du lecteur. La ressource sera gardée dans ton espace élève et accessible même sans réseau.';
  }

  if (lesson) {
    return `Nous sommes sur la fiche « ${lesson.title} » (${lesson.chapter}). Je te conseille de vérifier les objectifs en haut de page, puis de tester tes acquis avec le quiz d’auto-évaluation. Pose-moi une question précise sur une étape ou une formule !`;
  }

  return 'Je suis l’assistant Daraji (mode démonstration pédagogique). Tu peux me demander une méthode (Thalès, dissertation, mise en équation), un conseil pour le BFEM ou le Bac, ou de l’aide sur un exercice.';
}

export function renderAssistantShell(store, isOpen) {
  const { assistantHistory } = store.getState();

  return `
    <button
      type="button"
      id="assistant-fab"
      class="assistant-fab"
      aria-expanded="${isOpen ? 'true' : 'false'}"
      aria-controls="assistant-drawer"
    >
      ${renderIcon('sparkles', { size: 18 })}
      <span>Assistant Daraji</span>
    </button>

    <section
      id="assistant-drawer"
      class="assistant-drawer"
      role="dialog"
      aria-label="Assistant d'étude Daraji"
      ${isOpen ? '' : 'hidden'}
    >
      <header class="assistant-header">
        <div>
          <strong style="display:block;font-size:0.98rem;">Assistant d’étude Daraji</strong>
          <span style="font-size:0.78rem;color:#FFB4A8;">Aide méthodologique (démo locale)</span>
        </div>
        <button type="button" id="assistant-close-btn" class="btn btn-sm" style="background:rgba(255,255,255,0.14);color:#FFF;" aria-label="Fermer l'assistant">
          ${renderIcon('close', { size: 16 })}
        </button>
      </header>

      <div class="assistant-messages" id="assistant-messages">
        ${assistantHistory
          .map(
            (msg) => `
            <div class="chat-bubble ${msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}">
              ${escapeHtml(msg.text)}
            </div>
          `
          )
          .join('')}
      </div>

      <div class="assistant-suggestions">
        <button type="button" class="btn btn-outline btn-sm assistant-chip" data-prompt="Explique-moi le théorème de Thalès">Thalès</button>
        <button type="button" class="btn btn-outline btn-sm assistant-chip" data-prompt="Donne-moi un indice pour l'exercice">Indice exercice</button>
        <button type="button" class="btn btn-outline btn-sm assistant-chip" data-prompt="Comment préparer le BFEM ?">Préparer le BFEM</button>
      </div>

      <form id="assistant-form" class="assistant-form">
        <label for="assistant-input" class="sr-only">Pose ta question à l'assistant Daraji</label>
        <input id="assistant-input" class="assistant-input" type="text" placeholder="Pose ta question ou demande un indice…" required />
        <button type="submit" class="btn btn-primary btn-sm">Envoyer</button>
      </form>
    </section>
  `;
}

export function bindAssistantEvents(root, store, getCurrentLessonId) {
  const fab = root.querySelector('#assistant-fab');
  const drawer = root.querySelector('#assistant-drawer');
  const closeBtn = root.querySelector('#assistant-close-btn');
  const form = root.querySelector('#assistant-form');
  const input = root.querySelector('#assistant-input');
  const messagesEl = root.querySelector('#assistant-messages');

  if (!fab || !drawer) return;

  const setOpen = (open) => {
    drawer.hidden = !open;
    fab.setAttribute('aria-expanded', open ? 'true' : 'false');
    window.__darajiAssistantOpen = open;
    if (open && messagesEl) {
      messagesEl.scrollTop = messagesEl.scrollHeight;
      input?.focus();
    }
  };

  fab.addEventListener('click', () => setOpen(drawer.hidden));
  closeBtn?.addEventListener('click', () => setOpen(false));

  const submitQuestion = (text) => {
    const clean = text.trim();
    if (!clean) return;
    store.addAssistantMessage('user', clean);
    const reply = generateAssistantReply(clean, store, getCurrentLessonId());
    store.addAssistantMessage('bot', reply);

    const { assistantHistory } = store.getState();
    messagesEl.innerHTML = assistantHistory
      .map(
        (msg) => `
        <div class="chat-bubble ${msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}">
          ${escapeHtml(msg.text)}
        </div>
      `
      )
      .join('');
    messagesEl.scrollTop = messagesEl.scrollHeight;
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
