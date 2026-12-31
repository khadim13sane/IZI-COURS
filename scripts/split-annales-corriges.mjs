#!/usr/bin/env node
/**
 * Retire des fichiers publics TOUT le contenu des annales (énoncés, corrigés, liens PDF) : il faut un
 * Pass (ou un rôle admin) pour le lire. Seul le catalogue (titre, année, matière, durée) reste public.
 *
 * Entrée  : src/data/annales.source.js (sources complètes, corrigés compris)
 * Sorties :
 *  - src/data/annales-publiques.generated.js : épreuves servies à l'app. Chaque exercice ne garde
 *    que { id, title, points } ; les champs de sujet à la racine (liens PDF, en-tête, textes support)
 *    sont retirés (paper.corrigesServeur = true, paper.hasSubjectPdf / hasCorrectionPdf).
 *  - frontend/src/lib/server/corriges/annales/<id>.json : { exercises, meta }, lu uniquement par le
 *    serveur. exercises est aligné sur paper.exercises (même ordre) et contient tout ce qui n'est pas
 *    id/title/points (énoncé et corrigé) ; meta contient les champs racine retirés.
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

/** Champs d'un exercice qui restent publics (catalogue et alignement) ; le reste part côté serveur. */
export const PUBLIC_EXERCISE_FIELDS = ['id', 'title', 'points'];

/** Champs racine d'une épreuve qui appartiennent au sujet (liens PDF, en-tête, textes support). */
export const META_FIELDS = [
  'subjectPdfUrl',
  'correctionPdfUrl',
  'correctionPdfs',
  'officialHeader',
  'supportText',
  'readingText',
  'sourceUrl'
];

/** Sépare une épreuve en { publique, contenu }. Pure : ne modifie pas l'entrée. */
export function splitPaper(paper) {
  const secretExercises = [];
  const exercises = (paper.exercises || []).map((ex) => {
    const kept = {};
    const secret = {};
    for (const [key, value] of Object.entries(ex)) {
      if (PUBLIC_EXERCISE_FIELDS.includes(key)) kept[key] = value;
      else secret[key] = value;
    }
    secretExercises.push(secret);
    return kept;
  });
  const meta = {};
  const rest = {};
  for (const [key, value] of Object.entries(paper)) {
    if (key === 'exercises') continue;
    if (META_FIELDS.includes(key)) meta[key] = value;
    else rest[key] = value;
  }
  const hasSubjectPdf = Boolean(paper.subjectPdfUrl);
  const hasCorrectionPdf = Boolean(paper.correctionPdfUrl) || (Array.isArray(paper.correctionPdfs) && paper.correctionPdfs.length > 0);
  const publique = { ...rest, exercises, corrigesServeur: true };
  if (hasSubjectPdf) publique.hasSubjectPdf = true;
  if (hasCorrectionPdf) publique.hasCorrectionPdf = true;
  return { publique, contenu: { exercises: secretExercises, meta } };
}

export function buildOutputs(papers) {
  const publicPapers = [];
  const privateFiles = new Map();
  for (const paper of papers) {
    const { publique, contenu } = splitPaper(paper);
    publicPapers.push(publique);
    const hasContent =
      contenu.exercises.some((c) => Object.keys(c).length > 0) || Object.keys(contenu.meta).length > 0;
    if (hasContent) privateFiles.set(paper.id, contenu);
    else publique.corrigesServeur = false;
  }

  const publicJs =
    '// FICHIER GÉNÉRÉ par scripts/split-annales-corriges.mjs : ne pas éditer à la main.\n' +
    '// Catalogue public ; énoncés, corrigés et liens PDF sont servis par izikit\n' +
    '// (GET /api/daraji/corriges/annale/:id, Pass actif exigé).\n' +
    `export const ANNALES_PAPERS = ${JSON.stringify(publicPapers, null, 1)};\n`;

  const ids = [...privateFiles.keys()].sort();
  const indexTs =
    '// FICHIER GÉNÉRÉ par scripts/split-annales-corriges.mjs : ne pas éditer à la main.\n' +
    '// Chargeurs du contenu des annales (import dynamique : un JSON par épreuve).\n' +
    'export const ANNALE_CORRIGES_LOADERS: Record<string, () => Promise<{ default: { exercises: unknown[]; meta: Record<string, unknown> } }>> = {\n' +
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
  console.log(`Épreuves : ${ANNALES_PAPERS.length} ; contenus privés écrits : ${out.ids.length}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
