/**
 * Applique normalizeChapterFormatting à des chapitres générés existants (sans appel API).
 * Usage : node scripts/normalize-existing-chapters.mjs --niveau 3eme --matiere physique-chimie [--dry-run]
 * --dry-run : n'écrit rien, liste uniquement les mots transformés.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeChapterFormatting } from './enrich-from-curriculum.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (n) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : ''; };
const dry = process.argv.includes('--dry-run');
const dir = path.join(root, 'src/data/generated', arg('--niveau'), arg('--matiere'));

const files = (await fs.readdir(dir)).filter((f) => f.endsWith('.json')).sort();
const words = new Map();
let changed = 0;

for (const f of files) {
  const raw = await fs.readFile(path.join(dir, f), 'utf-8');
  const before = JSON.parse(raw);
  const after = normalizeChapterFormatting(before, { matiere: arg('--matiere') });
  const out = JSON.stringify(after, null, 2);
  if (out === JSON.stringify(before, null, 2)) continue;
  changed += 1;
  // Mots passés en gras minuscule : comparer les chaînes feuille à feuille
  (function walk(a, b) {
    if (typeof a === 'string' && typeof b === 'string') {
      if (a === b) return;
      for (const m of a.matchAll(/(?<![\p{L}\p{M}\p{N}_])\p{Lu}{4,}(?![\p{L}\p{M}\p{N}_])/gu)) {
        if (b.includes(`**${m[0].toLowerCase()}**`)) words.set(m[0], (words.get(m[0]) || 0) + 1);
      }
    } else if (a && typeof a === 'object') {
      for (const k of Object.keys(a)) walk(a[k], b?.[k]);
    }
  })(before, after);
  if (!dry) await fs.writeFile(path.join(dir, f), out, 'utf-8');
}

console.log(`${dry ? '[DRY-RUN] ' : ''}${changed}/${files.length} fichiers modifiés`);
console.log([...words.entries()].sort().map(([w, n]) => `${w} (${n})`).join('\n'));
