#!/usr/bin/env node
/**
 * Convertit une transcription (sortie de transcribe-annale-pdf.mjs, relue) au format des annales
 * de l'application et l'écrit dans src/data/annales/bac/bac-official-transcriptions.js.
 *
 * Usage : node scripts/import-transcription.mjs --id bac-s1-maths-2023-official-pdf --json fichier.json [--json ...]
 * (un --id pour chaque --json, dans le même ordre). Le fichier de sortie est entièrement réécrit à partir
 * de ceux déjà présents + ceux fournis ; relancer ensuite `node scripts/split-annales-corriges.mjs`.
 *
 * Format produit par exercice : { id, title, points, intro, questions:[{num,text,bareme}], solution, finalResult }.
 * `solution` et `finalResult` sont des champs de corrigé : ils sont retirés de l'app publique et servis par izikit
 * (Pass exigé) pour les épreuves marquées `corrigesTranscritsPayants`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src/data/annales/bac/bac-official-transcriptions.js');

/** « PARTIE A 2. a. » / « 1.1.1- » / « 2) a) » / « b. » : numéro de la question, séparé de son texte. */
const LABEL = /^\s*((?:(?:PARTIE|Partie)\s+[A-Z]\s*[-:]?\s*)?(?:\d+(?:\.\d+)*\s*[-.)]\s*)*(?:\d+(?:\.\d+)*\s*[-.)]\s*)?(?:[a-z]\s*[.)]\s*)?)/;

export function splitLabel(text) {
  const s = String(text || '');
  const m = s.match(LABEL);
  const raw = m ? m[1] : '';
  const rest = s.slice(raw.length).trim();
  const num = raw.replace(/\s*[-:]\s*$/, '').replace(/\s+/g, ' ').trim();
  if (!num || !rest) return { num: '', text: s.trim() };
  return { num, text: rest };
}

export function convertExercise(ex, paperId, index) {
  const questions = (ex.questions || []).map((q) => ({ ...splitLabel(q.text), ...(q.bareme ? { bareme: String(q.bareme).trim() } : {}) }));
  // Corrigé : une section par sous-question, avec son numéro.
  const solution = (ex.questions || [])
    .map((q, i) => {
      const c = String(q.correction || '').trim();
      if (!c) return '';
      const label = questions[i].num || `Question ${i + 1}`;
      return `${label} : ${c}`;
    })
    .filter(Boolean)
    .join('\n\n');
  // Le premier élément doit porter un numéro pour que le lecteur utilise la liste « sujet officiel ».
  if (questions.length && !questions[0].num) questions[0].num = '1';
  return {
    id: `${paperId.replace(/-official-pdf$/, '')}-ex${index + 1}`,
    title: String(ex.title || `Exercice ${index + 1}`).trim(),
    points: ex.points,
    intro: String(ex.intro || '').trim(),
    questions: questions.map((q) => ({ ...q, num: q.num || '–' })),
    ...(solution ? { solution } : {}),
    ...(ex.finalResult ? { finalResult: String(ex.finalResult).trim() } : {})
  };
}

async function loadExisting() {
  if (!fs.existsSync(OUT)) return {};
  const mod = await import(pathToFileURL(OUT).href);
  return mod.BAC_OFFICIAL_TRANSCRIPTIONS || {};
}

async function main() {
  const ids = [];
  const jsons = [];
  process.argv.forEach((a, i) => {
    if (a === '--id') ids.push(process.argv[i + 1]);
    if (a === '--json') jsons.push(process.argv[i + 1]);
  });
  if (!ids.length || ids.length !== jsons.length) {
    console.error('Usage : --id <idAnnale> --json <fichier> (répétable, mêmes nombres)');
    process.exit(1);
  }
  const all = await loadExisting();
  ids.forEach((id, k) => {
    const data = JSON.parse(fs.readFileSync(jsons[k], 'utf8'));
    all[id] = {
      exercises: (data.exercices || []).map((ex, i) => convertExercise(ex, id, i)),
      notTranscribed: data.elementsNonTranscrits || []
    };
  });
  const body =
    '/**\n' +
    ' * Exercices transcrits (sujet + corrigé officiels, Office du Bac) de sujets au format `official-pdf`.\n' +
    ' * Produits par scripts/transcribe-annale-pdf.mjs puis scripts/import-transcription.mjs ; à relire avant publication.\n' +
    ' * `solution` / `finalResult` sont servis par izikit (Pass exigé), jamais dans l\'app publique.\n' +
    ' * Les figures et courbes ne sont pas transcrites : le PDF officiel reste affiché au-dessus.\n' +
    ' */\n' +
    `export const BAC_OFFICIAL_TRANSCRIPTIONS = ${JSON.stringify(all, null, 2)};\n`;
  fs.writeFileSync(OUT, body);
  for (const id of ids) {
    const e = all[id].exercises;
    console.log(`${id} : ${e.length} exercices, ${e.reduce((n, x) => n + x.questions.length, 0)} questions, ${e.filter((x) => x.solution).length} corrigés`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
