#!/usr/bin/env node
/**
 * Récupération des PDF officiels d'épreuves et de corrigés du Baccalauréat
 * publiés sur https://officedubac.sn/epreuves-corriges/ .
 *
 * Étapes :
 *  1. lit les pages « Epreuves » / « Corrigés » de chaque session,
 *  2. écrit le catalogue `scripts/officedubac-catalog.json`
 *     ({ session, type, titre, url, ... }),
 *  3. télécharge les PDF retenus dans `scripts/pdfs/officedubac/<session>/`
 *     (reprise : un fichier déjà présent et valide est sauté ; chaque fichier
 *     doit commencer par `%PDF`).
 *
 * Aucun appel d'API, aucune modification de `src/`.
 *
 * Usage :
 *   node scripts/download-officedubac.mjs                       # sessions 2025 et 2026, 1er groupe prioritaire
 *   node scripts/download-officedubac.mjs --sessions 2025
 *   node scripts/download-officedubac.mjs --catalog-only        # catalogue sans téléchargement
 *   node scripts/download-officedubac.mjs --all                 # télécharge aussi 2nd groupe et séries non prioritaires
 *   node scripts/download-officedubac.mjs --dry-run             # liste ce qui serait téléchargé
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'https://officedubac.sn';
const OUT_DIR = path.join(__dirname, 'pdfs', 'officedubac');
const CATALOG_PATH = path.join(__dirname, 'officedubac-catalog.json');
const UA = 'Mozilla/5.0 (compatible; DarajiPdfFetcher/1.0)';
const DELAY_MS = 350;

/** Pages publiques listant les PDF, par session. */
const SOURCES = {
  2020: [{ type: 'auto', path: '/2025/02/27/2020/' }],
  2021: [{ type: 'auto', path: '/2025/02/27/2021/' }],
  2022: [{ type: 'auto', path: '/2025/02/27/2022/' }],
  2023: [{ type: 'auto', path: '/2025/02/27/1251/' }],
  2024: [{ type: 'auto', path: '/2024/07/01/420/' }],
  2025: [
    { type: 'epreuve', path: '/2025/06/16/epreuves-2025/' },
    { type: 'corrige', path: '/2025/06/16/corriges-2025/' }
  ],
  2026: [
    { type: 'epreuve', path: '/2026/06/30/epreuves-bac-gen-2026/' },
    { type: 'corrige', path: '/2026/06/30/corriges-bac-gen-2026/' },
    { type: 'epreuve', path: '/2026/06/15/epreuves-bac-tech-2026/' },
    { type: 'corrige', path: '/2026/06/15/corriges-bac-tech-2026/' }
  ]
};

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const SESSIONS = opt('--sessions', '2025,2026').split(',').map((s) => s.trim()).filter(Boolean);
const CATALOG_ONLY = flag('--catalog-only');
const DOWNLOAD_ALL = flag('--all');
const DRY_RUN = flag('--dry-run');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function decodeEntities(s) {
  return s
    .replace(/&#0?38;|&amp;/g, '&')
    .replace(/&#8211;/g, '–')
    .replace(/&#8217;|&rsquo;/g, '’')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function stripAccents(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

async function fetchWithRetry(url, { binary = false, tries = 3 } = {}) {
  let lastErr;
  for (let attempt = 1; attempt <= tries; attempt += 1) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return binary ? Buffer.from(await res.arrayBuffer()) : await res.text();
    } catch (err) {
      lastErr = err;
      await sleep(800 * attempt);
    }
  }
  throw lastErr;
}

/** Extrait les liens PDF du contenu de l'article (avant les boutons de partage). */
function extractPdfLinks(html) {
  const start = html.indexOf('entry-content');
  if (start < 0) return [];
  let end = html.indexOf('whatsapp://', start);
  if (end < 0) end = html.indexOf('</article>', start);
  if (end < 0) end = html.length;
  const region = html.slice(start, end);
  const out = [];
  const re = /<a\s[^>]*href="([^"]+\.pdf)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(region))) {
    const url = m[1].trim();
    const titre = decodeEntities(m[2].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').replace(/^[\s/]+|[\s/]+$/g, '');
    out.push({ url, titre });
  }
  return out;
}

const SUBJECTS = [
  ['mathematiques', ['maths', 'math']],
  ['physique-chimie', ['scph', 'physique', 'sciences', 'phys']],
  ['svt', ['svt']],
  ['francais', ['fr', 'fran', 'francais']],
  ['philosophie', ['philo', 'phil', 'philosophie']],
  ['histoire-geographie', ['hg', 'histoire', 'geo', 'geographie']],
  ['anglais', ['ang', 'anglais', 'aang']]
];

function tokens(s) {
  return stripAccents(s).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

/** Déduit série, matière et groupe à partir de l'intitulé et du nom de fichier. */
function classify(titre, url) {
  const fileName = decodeURIComponent(url.split('/').pop() || '').replace(/\.pdf$/i, '');
  const labelTok = tokens(titre);
  const fileTok = tokens(fileName);

  let matiere = null;
  const economie = labelTok.some((t) => t.startsWith('eco') || t.startsWith('scieco') || t.startsWith('scieneco') || t === 'gcf' || t === 'droit' || t === 'mngt');
  for (const tk of [labelTok, fileTok]) {
    if (economie) break;
    for (const [id, keys] of SUBJECTS) {
      if (keys.some((k) => tk.includes(k))) {
        matiere = id;
        break;
      }
    }
    if (matiere) break;
  }

  if (economie) matiere = null;
  const series = [];
  const serieKeys = ['s1', 's2', 's3', 's1a', 's2a', 's4', 's5', 'l1', 'l2', 'steg', 'stidd', 'f6', 't1', 't2'];
  for (const k of serieKeys) if (labelTok.includes(k)) series.push(k.toUpperCase());
  if (!series.length) {
    if (labelTok.includes('s')) series.push('S');
    if (labelTok.includes('l')) series.push('L');
  }
  const arabisant = labelTok.some((t) => ['ar', 'lar', 'la', 'arab', 'arabe'].includes(t)) && !labelTok.includes('steg');
  const lv2 = labelTok.some((t) => ['lv2', 'lvii', 'lvii'].includes(t));

  const label = stripAccents(titre);
  let groupe = 'inconnu';
  if (/1\s*e?r/i.test(label)) groupe = '1er';
  else if (/2\s*(nd|e|eme)/i.test(label)) groupe = '2nd';
  else if (/gp1|1er|g1\b|1e-?gr|1-er/i.test(fileName)) groupe = '1er';
  else if (/gp2|2e-?gr|2nd|2e-?tour|2eme/i.test(fileName)) groupe = '2nd';

  const remplacement = /remp/i.test(titre) || /\/20\d\d\/10\//.test(url);

  const techniqueSeul = series.length > 0 && series.every((s) => ['STIDD', 'F6', 'T1', 'T2'].includes(s));
  const seriePrioritaire =
    !arabisant &&
    !lv2 &&
    !techniqueSeul &&
    (series.some((s) => ['S1', 'S2', 'S3', 'S', 'L', 'L1', 'L2', 'STEG'].includes(s)) ||
      (matiere === 'anglais' && (labelTok.includes('lv1') || labelTok.includes('lvi'))) ||
      // grilles de correction communes à toutes les séries (Français, Histoire-Géographie)
      (!series.length && ['francais', 'histoire-geographie'].includes(matiere) && /grille/i.test(titre)));

  return {
    matiere,
    serie: series.length ? series.join('/') : null,
    groupe,
    remplacement,
    prioritaire: Boolean(matiere && seriePrioritaire && groupe === '1er')
  };
}

function safeName(s) {
  return stripAccents(s).replace(/[^A-Za-z0-9._-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 120);
}

function targetFileName(entry) {
  const month = (entry.url.match(/\/uploads\/(\d{4})\/(\d{2})\//) || []).slice(1).join('-');
  const base = decodeURIComponent(entry.url.split('/').pop() || 'document.pdf').replace(/\.pdf$/i, '');
  return `${entry.type}__${safeName(entry.titre || base)}__${month}_${safeName(base)}.pdf`;
}

async function buildCatalog() {
  const seen = new Set();
  const catalog = [];
  for (const session of SESSIONS) {
    const pages = SOURCES[session];
    if (!pages) {
      console.warn(`Session ${session} inconnue (disponibles : ${Object.keys(SOURCES).join(', ')}).`);
      continue;
    }
    for (const page of pages) {
      const pageUrl = `${BASE}${page.path}`;
      let html;
      try {
        html = await fetchWithRetry(pageUrl);
      } catch (err) {
        console.warn(`  ! page illisible ${pageUrl} : ${err.message}`);
        continue;
      }
      const links = extractPdfLinks(html).filter((l) => !/\/Programmes?[_-]/i.test(l.url) && !/flyer/i.test(l.url));
      let added = 0;
      for (const link of links) {
        if (seen.has(link.url)) continue;
        seen.add(link.url);
        const info = classify(link.titre, link.url);
        const resolvedType =
          page.type === 'auto'
            ? /corrig|grille|canevas|answer[_ -]?key|esquisse/i.test(`${link.titre} ${link.url}`)
              ? 'corrige'
              : 'epreuve'
            : page.type;
        catalog.push({ session: Number(session), type: resolvedType, titre: link.titre, url: link.url, ...info, page: pageUrl });
        added += 1;
      }
      console.log(`  ${session} ${page.type.padEnd(7)} ${pageUrl} -> ${links.length} liens, ${added} nouveaux`);
      await sleep(DELAY_MS);
    }
  }
  return catalog;
}

async function isValidPdf(file) {
  try {
    const fh = await fs.open(file, 'r');
    const buf = Buffer.alloc(5);
    await fh.read(buf, 0, 5, 0);
    await fh.close();
    return buf.toString('latin1').startsWith('%PDF');
  } catch {
    return false;
  }
}

async function downloadAll(catalog) {
  const todo = catalog.filter((e) => DOWNLOAD_ALL || e.prioritaire);
  const stats = { ok: 0, skipped: 0, failed: 0 };
  console.log(`\nTéléchargement : ${todo.length} PDF retenus sur ${catalog.length} dans le catalogue.`);
  for (const entry of todo) {
    const dir = path.join(OUT_DIR, String(entry.session));
    const file = path.join(dir, targetFileName(entry));
    entry.fichier = path.relative(__dirname, file);
    if (DRY_RUN) {
      console.log(`  [dry-run] ${entry.fichier}`);
      continue;
    }
    await fs.mkdir(dir, { recursive: true });
    if (await isValidPdf(file)) {
      stats.skipped += 1;
      entry.statut = 'present';
      continue;
    }
    try {
      const buf = await fetchWithRetry(entry.url, { binary: true });
      if (!buf.subarray(0, 5).toString('latin1').startsWith('%PDF')) {
        throw new Error('en-tête %PDF absent');
      }
      await fs.writeFile(file, buf);
      stats.ok += 1;
      entry.statut = 'telecharge';
      process.stdout.write('.');
    } catch (err) {
      stats.failed += 1;
      entry.statut = `echec: ${err.message}`;
      console.warn(`\n  ! ${entry.url} : ${err.message}`);
    }
    await sleep(DELAY_MS);
  }
  console.log(`\nRésultat : ${stats.ok} téléchargés, ${stats.skipped} déjà présents, ${stats.failed} échecs.`);
  return stats;
}

function printTable(catalog) {
  const rows = new Map();
  for (const e of catalog) {
    if (!(DOWNLOAD_ALL || e.prioritaire)) continue;
    if (e.statut && e.statut.startsWith('echec')) continue;
    if (!e.statut && !DRY_RUN) continue;
    const key = `${e.session} | ${e.serie || 'toutes séries'}`;
    const row = rows.get(key) || { epreuve: 0, corrige: 0 };
    row[e.type] += 1;
    rows.set(key, row);
  }
  const sorted = [...rows.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  console.log('\nSession | Série | Épreuves | Corrigés');
  console.log('--------|-------|----------|---------');
  let te = 0;
  let tc = 0;
  for (const [key, r] of sorted) {
    console.log(`${key} | ${r.epreuve} | ${r.corrige}`);
    te += r.epreuve;
    tc += r.corrige;
  }
  console.log(`TOTAL | | ${te} | ${tc}`);
}

async function main() {
  console.log(`Sessions : ${SESSIONS.join(', ')}`);
  const fetched = await buildCatalog();
  const stats = CATALOG_ONLY ? null : await downloadAll(fetched);
  // Préserver les autres sessions déjà présentes dans le catalogue
  let existing = [];
  try {
    existing = JSON.parse(await fs.readFile(CATALOG_PATH, 'utf8'));
  } catch {
    existing = [];
  }
  const fetchedSessions = new Set(SESSIONS.map((s) => Number(s)));
  const merged = [...existing.filter((e) => !fetchedSessions.has(Number(e.session))), ...fetched];
  await fs.writeFile(CATALOG_PATH, `${JSON.stringify(merged, null, 2)}\n`, 'utf8');
  console.log(`\nCatalogue : ${path.relative(process.cwd(), CATALOG_PATH)} (${merged.length} entrées au total, ${fetched.length} récupérées sur cette passe, ${merged.filter((e) => e.prioritaire).length} prioritaires)`);
  if (!CATALOG_ONLY) printTable(fetched);
  if (stats?.failed) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
