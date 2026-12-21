#!/usr/bin/env node
/**
 * Catalogueur PrépaBFEM (SENPROF · MEN Sénégal — Licence CC BY-SA 4.0).
 * Inspecte https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/
 * et ses sous-pages 2020–2023 (Maths, PC, SVT, Français, Anglais ; vérifie aussi HG)
 * pour recenser les ressources (PDF éventuels ou activités HTML Scenari/MathJax).
 *
 * Usage :
 *   node scripts/download-prepabfem.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/';
const OUT_PATH = path.join(__dirname, 'prepabfem-catalog.json');
const TARGET_YEARS = new Set([2020, 2021, 2022, 2023]);
const UA = 'Mozilla/5.0 (compatible; DarajiPrepabfemIndexer/1.0)';

const CODE_TO_SUBJECT = {
  Maths: { matiere: 'maths', label: 'Mathématiques' },
  SP: { matiere: 'physique-chimie', label: 'Sciences Physiques' },
  SVT: { matiere: 'svt', label: 'SVT' },
  LV1: { matiere: 'anglais', label: 'Anglais (LV1)' },
  CF1: { matiere: 'francais', label: 'Français — Composition Française 1' },
  CF2: { matiere: 'francais', label: 'Français — Composition Française 2' },
  Orth: { matiere: 'francais', label: 'Français — Dictée / Orthographe' },
  TSQ: { matiere: 'francais', label: 'Français — Texte Suivi de Questions' }
};

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow' });
  const text = await res.text();
  return { status: res.status, finalUrl: res.url, contentType: res.headers.get('content-type') || '', text };
}

async function main() {
  const indexRes = await fetchText(BASE);
  if (indexRes.status !== 200) {
    throw new Error(`HTTP ${indexRes.status} sur ${BASE}`);
  }

  const linkRe = /<a[^>]+href="(activities\/B_([A-Za-z0-9]+)_(\d{4})\.html)"[^>]*>([\s\S]*?)<\/a>/gi;
  const seen = new Set();
  const entries = [];
  let match;

  while ((match = linkRe.exec(indexRes.text))) {
    const [, relHref, code, yearStr, rawTitle] = match;
    const year = Number(yearStr);
    if (!TARGET_YEARS.has(year)) continue;
    const subj = CODE_TO_SUBJECT[code];
    if (!subj) continue; // Ignore EPS / EOA (oral) hors périmètre écrit
    if (seen.has(relHref)) continue;
    seen.add(relHref);

    const wrapperUrl = new URL(relHref, BASE).href;
    const title = rawTitle.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const wrap = await fetchText(wrapperUrl);
    const iframeMatch = wrap.text.match(/sc\$\("iframe"\)\.src\s*=\s*"([^"]+)"/);
    const contentUrl = iframeMatch ? new URL(iframeMatch[1], wrapperUrl).href : wrapperUrl;

    let contentStatus = wrap.status;
    let sizeBytes = Buffer.byteLength(wrap.text, 'utf8');
    let pdfUrls = [...wrap.text.matchAll(/[^"'\s<>]+\.pdf/gi)].map((m) => new URL(m[0], wrapperUrl).href);

    if (contentUrl !== wrapperUrl) {
      const inner = await fetchText(contentUrl);
      contentStatus = inner.status;
      sizeBytes = Buffer.byteLength(inner.text, 'utf8');
      pdfUrls = [...new Set([...pdfUrls, ...[...inner.text.matchAll(/[^"'\s<>]+\.pdf/gi)].map((m) => new URL(m[0], contentUrl).href)])];
    }

    entries.push({
      annee: year,
      matiere: subj.matiere,
      codeEpreuve: code,
      type: 'sujet_et_corrige_html',
      format: pdfUrls.length ? 'pdf' : 'html-scenari',
      titre: `${subj.label} — BFEM ${year} (${title})`,
      url: wrapperUrl,
      contentUrl,
      pdfUrls,
      httpStatus: contentStatus,
      sizeBytes,
      source: 'PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)'
    });
  }

  entries.sort((a, b) => b.annee - a.annee || a.matiere.localeCompare(b.matiere) || a.codeEpreuve.localeCompare(b.codeEpreuve));
  await fs.writeFile(OUT_PATH, `${JSON.stringify(entries, null, 2)}\n`, 'utf8');

  const pdfTotal = entries.reduce((acc, e) => acc + e.pdfUrls.length, 0);
  const byYear = {};
  const byMat = {};
  for (const e of entries) {
    byYear[e.annee] = (byYear[e.annee] || 0) + 1;
    byMat[e.matiere] = (byMat[e.matiere] || 0) + 1;
  }
  console.log(`Catalogue écrit : ${path.relative(process.cwd(), OUT_PATH)}`);
  console.log(`Entrées 2020–2023 : ${entries.length} (format html-scenari : ${entries.filter((e) => e.format === 'html-scenari').length}, PDF trouvés : ${pdfTotal})`);
  console.log('Par année :', byYear);
  console.log('Par matière :', byMat);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
