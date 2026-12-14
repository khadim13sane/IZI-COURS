#!/usr/bin/env node
/**
 * Téléchargement automatique des PDF officiels du Sénégal (DEMSG / ADEM / SENPROF)
 * dans `scripts/pdfs/` avec vérification stricte (> 50 Ko et en-tête `%PDF`).
 *
 * Usage :
 *   node scripts/download-pdfs.mjs
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PDF_DIR = path.join(__dirname, 'pdfs');

const DIRECT_PDFS = [
  {
    name: 'guide_usage_maths_college.pdf',
    label: 'Guide officiel DEMSG Mathématiques Collège (6e-3e)',
    url: 'https://www.apams.gouv.sn/sites/default/files/Guide%20d%27usage%20Mathematiques.pdf',
    niveau: 'college',
    matiere: 'mathematiques',
    insecureTls: true
  },
  {
    name: 'math_6e.pdf',
    label: 'Fascicule ADEM Mathématiques 6ème',
    url: 'https://senprof.education.sn/ADEM/Math%C3%A9matiques%206e/res/math_6e.pdf',
    niveau: '6eme',
    matiere: 'mathematiques',
    insecureTls: true
  },
  {
    name: 'svt_6e.pdf',
    label: 'Fascicule ADEM SVT 6ème',
    url: 'https://senprof.education.sn/ADEM/SVT%206e/res/SVT-6e.pdf',
    niveau: '6eme',
    matiere: 'svt',
    insecureTls: true
  },
  {
    name: 'svt_4e.pdf',
    label: 'Fascicule ADEM SVT 4ème',
    url: 'https://senprof.education.sn/ADEM/SVT%204e/res/SVT-4e.pdf',
    niveau: '4eme',
    matiere: 'svt',
    insecureTls: true
  },
  {
    name: 'pc_4e.pdf',
    label: 'Fascicule ADEM Physique-Chimie 4ème',
    url: 'https://senprof.education.sn/ADEM/Physique-chimie%203e/res/ADEM_FASCICULE_PC_4eme_v10_17.pdf',
    niveau: '4eme',
    matiere: 'physique-chimie',
    insecureTls: true
  }
];

const SENPROF_3EME_PAGE =
  'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/Fascicule/';

async function validatePdfFile(filePath) {
  const stat = await fs.stat(filePath);
  const fh = await fs.open(filePath, 'r');
  try {
    const buf = Buffer.alloc(5);
    await fh.read(buf, 0, 5, 0);
    const header = buf.toString('utf-8');
    const isPdf = header.startsWith('%PDF');
    const sizeKb = Math.round(stat.size / 1024);
    return { valid: isPdf && stat.size > 50 * 1024, isPdf, sizeKb, bytes: stat.size };
  } finally {
    await fh.close();
  }
}

async function downloadWithCurl(url, destPath, { insecureTls = false } = {}) {
  const args = [
    '-fL',
    '--silent',
    '--show-error',
    '--connect-timeout',
    '20',
    '--max-time',
    '120',
    '-A',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) DaradjiSN-Fetcher/1.0',
    '-o',
    destPath
  ];
  if (insecureTls) args.unshift('-k');
  args.push(url);
  await execFileAsync('curl', args);
}

async function resolveMath3eUrl() {
  try {
    const { stdout: html } = await execFileAsync('curl', [
      '-fL',
      '--silent',
      '--connect-timeout',
      '20',
      '--max-time',
      '40',
      '-A',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) DaradjiSN-Fetcher/1.0',
      SENPROF_3EME_PAGE
    ]);
    const matches = [...html.matchAll(/href=["']([^"']*math[^"']*3[^"']*\.pdf[^"']*)["']/gi)];
    if (matches.length > 0) {
      const rawHref = matches[0][1].replace(/&amp;/g, '&');
      return new URL(rawHref, SENPROF_3EME_PAGE).toString();
    }
    // Fallback : n'importe quel lien .pdf contenant math_3e
    const anyPdf = [...html.matchAll(/(https?:\/\/[^\s"'<>]*math_3e\.pdf)/gi)];
    if (anyPdf.length > 0) return anyPdf[0][1];
  } catch (err) {
    console.warn(`[WARN] Impossible de lire la page SENPROF 3ème : ${err.message}`);
  }
  // Fallback direct probable sur senprof / senprof2
  return 'https://senprof.education.sn/ADEM/Math%C3%A9matiques%203e/res/math_3e.pdf';
}

async function main() {
  await fs.mkdir(PDF_DIR, { recursive: true });
  console.log('=== DaradjiSN · Téléchargement des PDF officiels du Sénégal ===\n');

  const math3eUrl = await resolveMath3eUrl();
  const targets = [
    ...DIRECT_PDFS,
    {
      name: 'math_3e.pdf',
      label: 'Fascicule officiel Maths 3ème (SENPROF / ADEM)',
      url: math3eUrl,
      niveau: '3eme',
      matiere: 'mathematiques',
      insecureTls: true
    }
  ];

  const manifest = [];

  for (const item of targets) {
    const dest = path.join(PDF_DIR, item.name);
    let ok = false;

    // Vérifie si déjà présent et valide
    try {
      const existing = await validatePdfFile(dest);
      if (existing.valid) {
        console.log(`[DÉJÀ PRÉSENT] ${item.name} (${existing.sizeKb} Ko · %PDF valide)`);
        manifest.push({ ...item, file: `scripts/pdfs/${item.name}`, sizeKb: existing.sizeKb, valid: true });
        continue;
      }
    } catch {
      // pas encore présent
    }

    console.log(`[TÉLÉCHARGEMENT] ${item.label}`);
    console.log(`   URL : ${item.url}`);
    try {
      await downloadWithCurl(item.url, dest, { insecureTls: item.insecureTls });
      const check = await validatePdfFile(dest);
      if (check.valid) {
        ok = true;
        console.log(`   -> OK : ${item.name} (${check.sizeKb} Ko · %PDF valide)`);
        manifest.push({ ...item, file: `scripts/pdfs/${item.name}`, sizeKb: check.sizeKb, valid: true });
      } else {
        console.warn(`   -> INVALIDE : ${item.name} (${check.sizeKb} Ko, isPdf=${check.isPdf}) — fichier supprimé`);
        await fs.unlink(dest).catch(() => {});
      }
    } catch (err) {
      console.warn(`   -> ÉCHEC (${item.name}) : ${err.message}`);
      await fs.unlink(dest).catch(() => {});
    }

    if (!ok) {
      manifest.push({ ...item, file: `scripts/pdfs/${item.name}`, sizeKb: 0, valid: false });
    }
  }

  await fs.writeFile(path.join(PDF_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf-8');
  const validCount = manifest.filter((m) => m.valid).length;
  console.log(`\n=== Bilan : ${validCount}/${manifest.length} PDF valides dans scripts/pdfs/ ===`);
}

main().catch((err) => {
  console.error('[ERREUR FATALE]', err.message || err);
  process.exit(1);
});
