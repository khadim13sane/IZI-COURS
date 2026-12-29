#!/usr/bin/env node
/**
 * Sépare les corrigés des annales PAYANTES (isFree absent ou faux) des sujets.
 *
 * Entrée  : src/data/annales.source.js (sources complètes, corrigés compris)
 * Sorties :
 *  - src/data/annales-publiques.generated.js : épreuves servies à l'app. Pour une épreuve
 *    payante, les champs de corrigé de chaque exercice sont retirés (paper.corrigesServeur = true).
 *  - frontend/src/lib/server/corriges/annales/<id>.json : corrigés des épreuves payantes,
 *    un tableau aligné sur paper.exercises (même ordre), lu uniquement par le serveur.
 *  - frontend/src/lib/server/corriges/annales/index.generated.ts : table id → import du JSON.
 *
 * À relancer après toute modification d'un fichier d'annales (comme generated/index.js) :
 *   node scripts/split-annales-corriges.mjs          (écrit les fichiers)
 *   node scripts/split-annales-corriges.mjs --check  (échoue si les fichiers générés sont périmés)
 */
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_OUT = join(ROOT, 'src/data/annales-publiques.generated.js');
const PRIVATE_DIR = join(ROOT, 'frontend/src/lib/server/corriges/annales');

/** Champs d'un exercice qui appartiennent au corrigé (rendus par renderCorrectionExerciseBlock). */
export const CORRECTION_FIELDS = [
  'qcmCorrection',
  'solutionTable',
  'dissertationCorrection',
  'inkSolution',
  'erratum',
  'docInterpretation',
  'solutionSteps',
  'grammarNotes',
  'modelEssays',
  'solution',
  'synthesisBox',
  'finalResult'
];

/** Sépare une épreuve payante en { publique, corriges }. Pure : ne modifie pas l'entrée. */
export function splitPaper(paper) {
  const corriges = [];
  const exercises = (paper.exercises || []).map((ex) => {
    const kept = {};
    const secret = {};
    for (const [key, value] of Object.entries(ex)) {
      if (CORRECTION_FIELDS.includes(key)) secret[key] = value;
      else kept[key] = value;
    }
    corriges.push(secret);
    return kept;
  });
  return { publique: { ...paper, exercises, corrigesServeur: true }, corriges };
}

export function buildOutputs(papers) {
  const publicPapers = [];
  const privateFiles = new Map();
  for (const paper of papers) {
    if (paper.isFree && !paper.corrigesTranscritsPayants) {
      publicPapers.push(paper);
      continue;
    }
    const { publique, corriges } = splitPaper(paper);
    publicPapers.push(publique);
    const hasContent = corriges.some((c) => Object.keys(c).length > 0);
    if (hasContent) privateFiles.set(paper.id, corriges);
    else publique.corrigesServeur = false;
  }

  const publicJs =
    '// FICHIER GÉNÉRÉ par scripts/split-annales-corriges.mjs : ne pas éditer à la main.\n' +
    '// Épreuves publiques ; les corrigés des épreuves payantes sont servis par izikit\n' +
    '// (GET /api/daraji/corriges/annale/:id, Pass actif exigé).\n' +
    `export const ANNALES_PAPERS = ${JSON.stringify(publicPapers, null, 1)};\n`;

  const ids = [...privateFiles.keys()].sort();
  const indexTs =
    '// FICHIER GÉNÉRÉ par scripts/split-annales-corriges.mjs : ne pas éditer à la main.\n' +
    '// Chargeurs des corrigés d\'annales payantes (import dynamique : un JSON par épreuve).\n' +
    'export const ANNALE_CORRIGES_LOADERS: Record<string, () => Promise<{ default: unknown[] }>> = {\n' +
    ids.map((id) => `  ${JSON.stringify(id)}: () => import(${JSON.stringify(`./${id}.json`)}),`).join('\n') +
    '\n};\n';

  const privateJson = new Map(ids.map((id) => [id, JSON.stringify(privateFiles.get(id)) + '\n']));
  return { publicJs, indexTs, privateJson, publicPapers, ids };
}

async function main() {
  const check = process.argv.includes('--check');
  const { ANNALES_PAPERS } = await import(pathToFileURL(join(ROOT, 'src/data/annales.source.js')).href);
  const out = buildOutputs(ANNALES_PAPERS);

  const expected = new Map([
    [PUBLIC_OUT, out.publicJs],
    [join(PRIVATE_DIR, 'index.generated.ts'), out.indexTs],
    ...[...out.privateJson].map(([id, text]) => [join(PRIVATE_DIR, `${id}.json`), text])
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
      console.error(`Fichiers générés périmés (${stale.length}) : relancer node scripts/split-annales-corriges.mjs`);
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
  const free = ANNALES_PAPERS.filter((p) => p.isFree).length;
  console.log(
    `Épreuves : ${ANNALES_PAPERS.length} (gratuites ${free}, payantes ${ANNALES_PAPERS.length - free}) ; ` +
      `corrigés privés écrits : ${out.ids.length}.`
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
