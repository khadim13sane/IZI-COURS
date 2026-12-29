/**
 * Leçons servies à l'app : sans les corrections d'exercices, qui sont servies par izikit
 * (Pass vérifié côté serveur). Source complète : lessons.source.js (non servie).
 * Régénérer après toute modification de leçon : node scripts/split-lessons-corriges.mjs
 */
import { PUBLIC_LESSONS } from './publicLessons.generated.js';
import { balanceQuizAnswers } from './quizBalance.js';

export const INITIAL_LESSONS = balanceQuizAnswers(PUBLIC_LESSONS);
