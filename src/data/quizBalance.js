/**
 * Équilibre la position de la bonne réponse des quiz.
 *
 * Les quiz générés plaçaient la bonne réponse en B dans ~65 % des cas (D : ~1 %),
 * ce qui permettait de réussir en répondant « B » sans connaître le cours.
 *
 * Mélange DÉTERMINISTE (graine = identifiant de la leçon et de la question) : la même
 * question affiche toujours les mêmes options dans le même ordre (aucun changement d'une
 * visite à l'autre), et la bonne réponse se répartit de façon uniforme dans chaque quiz
 * (12 questions : 3 par position). Les données sources ne sont pas modifiées.
 *
 * Les questions dont les options ou l'explication dépendent de leur position (« toutes les
 * réponses ci-dessus », « réponse B »…) gardent leur ordre d'origine.
 */

const POSITION_DEPENDENT_OPTION =
  /(toutes|tous) les (réponses|propositions)|aucune (des|de ces) (réponses|propositions)|toutes ces (réponses|propositions)|ci-dessus|ci-dessous/i;
const POSITION_DEPENDENT_EXPLANATION = /(réponse|option|proposition|choix)\s*\(?\s*[A-D]\b/;

/** FNV-1a 32 bits. */
function hash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** PRNG mulberry32. */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function isMovable(q) {
  if (!q || !Array.isArray(q.options) || q.options.length < 2) return false;
  if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= q.options.length) return false;
  if (q.options.some((o) => POSITION_DEPENDENT_OPTION.test(String(o)))) return false;
  if (POSITION_DEPENDENT_EXPLANATION.test(String(q.explanation || ''))) return false;
  return true;
}

function balanceList(questions, seedKey) {
  if (!Array.isArray(questions)) return questions;
  const base = hash(seedKey);
  return questions.map((q, i) => {
    if (!isMovable(q)) return q;
    const n = q.options.length;
    const target = (base + i) % n; // rotation : répartition uniforme dans le quiz
    const correct = q.options[q.correctIndex];
    const others = q.options.filter((_, idx) => idx !== q.correctIndex);
    const rand = rng(hash(`${seedKey}:${q.id ?? i}`));
    for (let k = others.length - 1; k > 0; k -= 1) {
      const j = Math.floor(rand() * (k + 1));
      [others[k], others[j]] = [others[j], others[k]];
    }
    const options = [...others.slice(0, target), correct, ...others.slice(target)];
    return { ...q, options, correctIndex: target };
  });
}

export function balanceQuizAnswers(lessons) {
  return lessons.map((lesson) => {
    if (!lesson?.quiz?.length && !lesson?.diagnosticQuiz?.length) return lesson;
    const next = { ...lesson };
    if (Array.isArray(lesson.quiz)) next.quiz = balanceList(lesson.quiz, `${lesson.id}:quiz`);
    if (Array.isArray(lesson.diagnosticQuiz)) next.diagnosticQuiz = balanceList(lesson.diagnosticQuiz, `${lesson.id}:diag`);
    return next;
  });
}
