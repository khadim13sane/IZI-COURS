#!/usr/bin/env node
/**
 * Retire les corrections d'exercices des leçons servies à l'app.
 *
 * Entrée : src/data/lessons.source.js (toutes les leçons, corrections comprises).
 * Sortie : src/data/publicLessons.generated.js (mêmes leçons, sans `exercises[].solution`,
 *          avec `corrigesServeur: true` sur chaque leçon dont une correction a été retirée).
 *
 * Les corrections ne sont pas perdues : ce sont les mêmes que celles des TD, servies par
 * izikit (GET /api/daraji/corriges/td/:id, Pass vérifié) depuis
 * frontend/src/lib/server/corriges/td/ (voir scripts/split-td-corriges.mjs).
 *
 * À relancer après toute modification d'une leçon, DANS CET ORDRE :
 *   node scripts/split-td-corriges.mjs        (corrections → serveur)
 *   node scripts/split-lessons-corriges.mjs   (leçons publiques)
 * Option --check : échoue si le fichier généré est périmé (n'écrit rien).
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/data/publicLessons.generated.js');

export function stripLessonSolutions(lesson) {
  if (!Array.isArray(lesson.exercises) || lesson.exercises.length === 0) return lesson;
  let stripped = false;
  const exercises = lesson.exercises.map((ex) => {
    if (typeof ex?.solution !== 'string') return ex;
    stripped = true;
    const { solution, ...rest } = ex; // eslint-disable-line no-unused-vars
    return rest;
  });
  return stripped ? { ...lesson, exercises, corrigesServeur: true } : lesson;
}

/**
 * JSON.stringify écrit un « trou » ou un `undefined` de tableau (virgule en trop dans une source)
 * en `null`, que le code ne saurait pas ignorer comme `map`/`forEach` ignorent un trou : on les écarte.
 */
function dropEmptySlots(_key, value) {
  return Array.isArray(value) ? value.filter((x) => x !== undefined) : value;
}

export function renderPublicFile(lessons) {
  return (
    '// GÉNÉRÉ par scripts/split-lessons-corriges.mjs : ne pas éditer à la main.\n' +
    '// Leçons sans corrections d\'exercices (servies par izikit, Pass exigé). Source : lessons.source.js\n' +
    'export const PUBLIC_LESSONS = [\n' +
    lessons.map((l) => JSON.stringify(stripLessonSolutions(l), dropEmptySlots)).join(',\n') +
    '\n];\n'
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { INITIAL_LESSONS } = await import(pathToFileURL(join(ROOT, 'src/data/lessons.source.js')).href);
  const next = renderPublicFile(INITIAL_LESSONS);
  if (process.argv.includes('--check')) {
    const current = existsSync(OUT) ? readFileSync(OUT, 'utf8') : '';
    if (current !== next) {
      console.error('publicLessons.generated.js est périmé : relancer node scripts/split-lessons-corriges.mjs');
      process.exit(1);
    }
    console.log('publicLessons.generated.js à jour.');
  } else {
    writeFileSync(OUT, next);
    const n = INITIAL_LESSONS.reduce((a, l) => a + (l.exercises || []).filter((e) => typeof e.solution === 'string').length, 0);
    console.log(`${INITIAL_LESSONS.length} leçons écrites, ${n} corrections retirées (${(next.length / 1e6).toFixed(1)} Mo).`);
  }
}
