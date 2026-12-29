import { escapeHtml } from '../utils/dom.js';
import { formatExerciseContent } from '../utils/mathFormat.js';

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
    return 'Naka ! Ci DaradjiSN, soo bëggee jàng bu baax : tànnal sa classe, jàngal cours bi ndank-ndank, te nga jéemaat exercices yi ak quiz bi. Ban chapitre nga bëgg ñu waxtaane ci wolof ?';
  }

  if (q.includes('plus simplement') || q.includes('simple')) {
    if (lesson) {
      return coachMode
        ? `En mots simples pour « ${lesson.title} » : retiens d’abord l’idée centrale — ${lesson.description} Avant de continuer, quelle notion te semble encore floue dans ce chapitre ?`
        : `En résumé simple sur « ${lesson.title} » :\n${lesson.description}\nAstuce clé : ${lesson.memo?.[0] || 'Relis l’exemple résolu avant de passer aux exercices.'}`;
    }
    return 'Pour comprendre simplement : découpe toujours la leçon en 3 morceaux — 1) la définition, 2) la formule ou règle, 3) un petit exemple chiffré.';
  }

  if (q.includes('exercice type examen') || q.includes('examen') || q.includes('réviser')) {
    if (lesson && lesson.exercises?.length) {
      const ex = lesson.exercises[0];
      return coachMode
        ? `Voici un entraînement type examen sur « ${lesson.title} » :\n${ex.statement}\nÉtape 1 : quelle formule ou propriété du cours vas-tu utiliser en premier ?`
        : `Exercice type sur « ${lesson.title} » :\n${ex.statement}\nEssaie de le résoudre, puis compare avec la correction détaillée de l’exercice dans la section « Exercices » du chapitre (Pass).`;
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
    : `Assistant Daradji (${ctx.className}) prêt : ouvre une leçon pour obtenir une aide ciblée sur ton chapitre.`;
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
