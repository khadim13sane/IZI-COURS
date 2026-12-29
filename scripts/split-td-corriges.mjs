#!/usr/bin/env node
/**
 * Sépare les corrigés des TD des énoncés.
 *
 * Entrées : src/data/lessons.source.js (TD construits à partir des exercices des leçons),
 *           src/data/td-sources/ (TD du dossier et TD rédigé à la main, corrigés compris).
 * Sorties :
 *  - src/data/td-publics.generated.js : les TD du dossier et le TD rédigé à la main, sans corrigés
 *    (corrigesServeur = true). Les TD construits à partir des leçons n'y figurent pas : ils sont
 *    construits à l'exécution, puis dépouillés de leur corrigé par stripTdSolutions (tdData.js).
 *  - frontend/src/lib/server/corriges/td/<classe>__<matiere>.json : { <idTd>: { "A1": "...", "B7": "..." } }
 *    lu uniquement par le serveur (GET /api/daraji/corriges/td/:id, Pass exigé).
 *  - frontend/src/lib/server/corriges/td/index.generated.ts : idTd → groupe, groupe → chargeur.
 *
 * Priorité d'un id de TD (comme getTdDocument) : dossier, puis rédigé à la main, puis leçon.
 *
 * À relancer après toute modification d'une leçon (exercices) ou d'un fichier de td-sources/ :
 *   node scripts/split-td-corriges.mjs          (écrit les fichiers)
 *   node scripts/split-td-corriges.mjs --check  (échoue si les fichiers générés sont périmés)
 */
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  TD_SOLUTION_PLACEHOLDERS,
  buildTdFromLesson,
  lessonExerciseKey,
  normalizeFolderTd
} from '../src/data/tdBuild.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_OUT = join(ROOT, 'src/data/td-publics.generated.js');
const PRIVATE_DIR = join(ROOT, 'frontend/src/lib/server/corriges/td');

const fakeStore = { getClassById: () => null, getSubjectById: () => null };

/** { "A1": texte, ... } : seulement les vrais corrigés (pas les textes d'attente). */
export function solutionsOf(doc) {
  const out = {};
  for (const [part, list] of [
    ['A', doc.partAExercises],
    ['B', doc.partBExercises]
  ]) {
    for (const ex of list || []) {
      if (typeof ex.solution === 'string' && ex.solution && !TD_SOLUTION_PLACEHOLDERS.includes(ex.solution)) {
        out[`${part}${ex.num}`] = ex.solution;
      }
    }
  }
  return out;
}

function stripFolderRaw(raw) {
  const { corrigesA, corrigesB, ...rest } = raw; // eslint-disable-line no-unused-vars
  return { ...rest, corrigesServeur: true };
}

function stripCurated(doc) {
  const strip = (list) => (list || []).map(({ solution, ...ex }) => ex); // eslint-disable-line no-unused-vars
  return {
    ...doc,
    partAExercises: strip(doc.partAExercises),
    partBExercises: strip(doc.partBExercises),
    corrigesServeur: true
  };
}

export function buildOutputs({ lessons, folderDocs, curatedDocs }) {
  /** idTd → { group, solutions } ; les entrées plus prioritaires écrasent les moins prioritaires. */
  const byId = new Map();
  const put = (tdId, classId, subjectId, doc) => {
    const solutions = solutionsOf(doc);
    if (Object.keys(solutions).length === 0) {
      byId.delete(tdId);
      return;
    }
    // « maths » et « mathematiques » désignent la même matière : un seul fichier par classe.
    const subject = subjectId === 'maths' ? 'mathematiques' : subjectId;
    byId.set(tdId, { group: `${classId}__${subject}`, solutions });
  };

  for (const lesson of lessons) {
    if (!Array.isArray(lesson.exercises) || lesson.exercises.length === 0) continue;
    put(lesson.id, lesson.classId, lesson.subjectId, buildTdFromLesson(fakeStore, lesson));
  }
  for (const raw of curatedDocs) put(raw.lessonId || raw.id, raw.classId, raw.subjectId, raw);
  for (const raw of folderDocs) {
    put(raw.lessonId || raw.id, raw.classId || '6eme', raw.subjectId || 'mathematiques', normalizeFolderTd(raw));
  }

  // Corrections des exercices DANS la leçon (lessonView) : elles ne sont plus dans les leçons
  // publiques. Quand le TD d'un même id vient d'un autre document (dossier ou TD rédigé à la main),
  // ses clés A1/B1… ne correspondent pas aux exercices de la leçon : on ajoute alors des clés
  // « L1 », « L2 »… (exercice n de la leçon). Sinon A/B suffisent (lessonExerciseKey, tdBuild.js).
  for (const lesson of lessons) {
    const exs = Array.isArray(lesson.exercises) ? lesson.exercises : [];
    exs.forEach((ex, j) => {
      const text = ex?.solution;
      if (typeof text !== 'string' || !text || TD_SOLUTION_PLACEHOLDERS.includes(text)) return;
      let entry = byId.get(lesson.id);
      if (entry?.solutions[lessonExerciseKey(exs.length, j)] === text) return;
      if (!entry) {
        entry = { group: `${lesson.classId}__${lesson.subjectId}`, solutions: {} };
        byId.set(lesson.id, entry);
      }
      entry.solutions[`L${j + 1}`] = text;
    });
  }

  const groups = new Map();
  const groupOf = {};
  for (const tdId of [...byId.keys()].sort()) {
    const { group, solutions } = byId.get(tdId);
    if (!groups.has(group)) groups.set(group, {});
    groups.get(group)[tdId] = Object.fromEntries(
      Object.entries(solutions).sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
    );
    groupOf[tdId] = group;
  }

  const publicJs =
    '// FICHIER GÉNÉRÉ par scripts/split-td-corriges.mjs : ne pas éditer à la main.\n' +
    '// TD du dossier et TD rédigé à la main, sans corrigés : ceux-ci sont servis par izikit\n' +
    '// (GET /api/daraji/corriges/td/:id, Pass actif exigé).\n' +
    `export const TD_FOLDER_DOCUMENTS = ${JSON.stringify(folderDocs.map(stripFolderRaw), null, 1)};\n\n` +
    `export const CURATED_TD_DOCUMENTS = ${JSON.stringify(curatedDocs.map(stripCurated), null, 1)};\n`;

  const groupNames = [...groups.keys()].sort();
  const indexTs =
    '// FICHIER GÉNÉRÉ par scripts/split-td-corriges.mjs : ne pas éditer à la main.\n' +
    "// idTd → groupe, et chargeurs des corrigés de TD (import dynamique : un JSON par classe et matière).\n" +
    `export const TD_CORRIGES_GROUP: Record<string, string> = ${JSON.stringify(groupOf, null, 2)};\n\n` +
    'export const TD_CORRIGES_LOADERS: Record<\n  string,\n  () => Promise<{ default: Record<string, Record<string, string>> }>\n> = {\n' +
    groupNames.map((g) => `  ${JSON.stringify(g)}: () => import(${JSON.stringify(`./${g}.json`)}),`).join('\n') +
    '\n};\n';

  const privateJson = new Map(groupNames.map((g) => [g, JSON.stringify(groups.get(g)) + '\n']));
  return { publicJs, indexTs, privateJson, groupNames, tdCount: byId.size };
}

async function main() {
  const check = process.argv.includes('--check');
  const url = (rel) => pathToFileURL(join(ROOT, rel)).href;
  const { INITIAL_LESSONS } = await import(url('src/data/lessons.source.js'));
  const { TD_FOLDER_DOCUMENTS } = await import(url('src/data/td-sources/index.js'));
  const { CURATED_TD_DOCUMENTS } = await import(url('src/data/td-sources/curated.js'));
  const out = buildOutputs({
    lessons: INITIAL_LESSONS,
    folderDocs: TD_FOLDER_DOCUMENTS,
    curatedDocs: CURATED_TD_DOCUMENTS
  });

  const expected = new Map([
    [PUBLIC_OUT, out.publicJs],
    [join(PRIVATE_DIR, 'index.generated.ts'), out.indexTs],
    ...[...out.privateJson].map(([g, text]) => [join(PRIVATE_DIR, `${g}.json`), text])
  ]);

  if (check) {
    const stale = [];
    for (const [file, text] of expected) {
      if (!existsSync(file) || readFileSync(file, 'utf8') !== text) stale.push(file);
    }
    if (existsSync(PRIVATE_DIR)) {
      for (const f of readdirSync(PRIVATE_DIR)) {
        if (!expected.has(join(PRIVATE_DIR, f))) stale.push(join(PRIVATE_DIR, f));
      }
    }
    if (stale.length) {
      console.error(`Fichiers générés périmés (${stale.length}) : relancer node scripts/split-td-corriges.mjs`);
      process.exit(1);
    }
    console.log('Fichiers générés à jour.');
    return;
  }

  mkdirSync(PRIVATE_DIR, { recursive: true });
  for (const f of readdirSync(PRIVATE_DIR)) {
    if (f.endsWith('.json')) rmSync(join(PRIVATE_DIR, f));
  }
  for (const [file, text] of expected) writeFileSync(file, text);
  console.log(`TD avec corrigés privés : ${out.tdCount}, répartis en ${out.groupNames.length} fichiers.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
