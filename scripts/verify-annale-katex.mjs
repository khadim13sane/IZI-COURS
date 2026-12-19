#!/usr/bin/env node
/**
 * Vérifie que toutes les formules KaTeX d'une annale structurée se compilent sans erreur
 * (aucun appel réseau ni API). KaTeX n'étant pas une dépendance du projet (chargé par CDN),
 * indiquer son emplacement :  KATEX_DIR=/chemin/vers/node_modules/katex
 *
 * Usage :
 *   KATEX_DIR=... node scripts/verify-annale-katex.mjs [id-annale]
 *   (par défaut : bac-s1-maths-2025-office-du-bac)
 */
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const katexDir = process.env.KATEX_DIR;
if (!katexDir) {
  console.error('Définir KATEX_DIR (dossier du paquet katex).');
  process.exit(2);
}
const katex = createRequire(path.join(katexDir, 'package.json'))('./');
const modUrl = pathToFileURL(path.resolve('src/data/annales/bac/index.js')).href;
const { BAC_STRUCTURED_PAPERS } = await import(modUrl);
const id = process.argv[2] || 'bac-s1-maths-2025-office-du-bac';
const paper = BAC_STRUCTURED_PAPERS.find((p) => p.id === id);
if (!paper) {
  console.error(`Annale introuvable : ${id}`);
  process.exit(2);
}

const strings = [];
(function walk(v, where) {
  if (typeof v === 'string') strings.push([where, v]);
  else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${where}[${i}]`));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, `${where}.${k}`);
})(paper, 'paper');

let formulas = 0;
let errors = 0;
for (const [where, text] of strings) {
  // $$...$$ d'abord, puis $...$ restants
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let m;
  while ((m = re.exec(text))) {
    const display = m[1] !== undefined;
    const tex = (m[1] ?? m[2]).trim();
    formulas += 1;
    try {
      katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: 'error' });
    } catch (err) {
      errors += 1;
      console.error(`ERREUR ${where}\n  ${tex.slice(0, 140)}\n  ${err.message}`);
    }
  }
  // Un nombre impair de $ trahit un délimiteur oublié
  const dollars = (text.replace(/\$\$/g, '').match(/\$/g) || []).length;
  if (dollars % 2 !== 0) {
    errors += 1;
    console.error(`DÉLIMITEUR $ DÉSÉQUILIBRÉ ${where}\n  ${text.slice(0, 140)}`);
  }
}
console.log(`${paper.id} : ${formulas} formules vérifiées, ${errors} erreur(s).`);
process.exit(errors ? 1 : 0);
