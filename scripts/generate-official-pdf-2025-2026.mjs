#!/usr/bin/env node
/**
 * Annales BAC 2025 et 2026 au format PDF officiel (1er groupe, session normale), à partir de
 * `scripts/officedubac-catalog.json` (zéro LLM, zéro réseau).
 *  - Pour une épreuve déjà transcrite (fichiers `*-office-du-bac.js`), on n'ajoute pas de doublon :
 *    on lui rattache les liens PDF officiels (`BAC_OFFICIAL_PDF_LINKS`, fusionnés dans bac/index.js).
 *  - Sinon on crée une annale `official-pdf` (sujet + corrigé quand il existe).
 * Écrit src/data/annales/bac/bac-official-pdf-2025-2026.js. Usage : node scripts/generate-official-pdf-2025-2026.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'scripts', 'officedubac-catalog.json'), 'utf8'));
const OUT = path.join(root, 'src', 'data', 'annales', 'bac', 'bac-official-pdf-2025-2026.js');
const YEARS = new Set([2025, 2026]);

const SUBJECT_MAP = {
  mathematiques: { subjectId: 'maths', subjectSlug: 'maths', subjectLabel: 'Mathématiques' },
  'physique-chimie': { subjectId: 'physique-chimie', subjectSlug: 'physique-chimie', subjectLabel: 'Physique-Chimie' },
  svt: { subjectId: 'svt', subjectSlug: 'svt', subjectLabel: 'SVT' },
  francais: { subjectId: 'francais', subjectSlug: 'francais', subjectLabel: 'Français' },
  philosophie: { subjectId: 'philosophie', subjectSlug: 'philosophie', subjectLabel: 'Philosophie' },
  'histoire-geographie': { subjectId: 'hg', subjectSlug: 'hg', subjectLabel: 'Histoire-Géographie' },
  anglais: { subjectId: 'anglais', subjectSlug: 'anglais', subjectLabel: 'Anglais' }
};
const normSubject = (s) => ({ maths: 'mathematiques', hg: 'histoire-geographie', pc: 'physique-chimie', philo: 'philosophie', 'histoire-geo': 'histoire-geographie' }[s] || s);

const isRemplacement = (e) => e.remplacement || /remp|202\d-10_|_RGR|RA\d{4}/i.test(`${e.titre || ''} ${e.url || ''} ${e.fichier || ''}`);
const tokens = (s) => String(s || '').toUpperCase().split(/[^A-Z0-9’']+/).filter(Boolean);

function mapSeriesCodes(serie) {
  const s = String(serie || '').toUpperCase();
  if (s.includes('S1') && s.includes('S2')) return ['S1', 'S2'];
  if (s.includes('S1')) return ['S1'];
  if (s.includes('S2')) return ['S2'];
  if (s === 'S' || s.includes('S3')) return ['S1', 'S2'];
  if (s.includes('L2')) return ['L2'];
  if (s.includes('STEG')) return ['G'];
  if (s.includes('STIDD')) return ['STIDD'];
  if (s.includes('F6')) return ['F6'];
  if (s.startsWith('L')) return ['L1', 'L2'];
  return ['S1', 'S2', 'L1', 'L2'];
}

// Annales déjà présentes (transcrites ou PDF) : on lit les sources.
const { ANNALES_PAPERS } = await import(pathToFileURL(path.join(root, 'src', 'data', 'annales.source.js')).href);
const existing = ANNALES_PAPERS.filter((p) => p.exam === 'Baccalauréat' && YEARS.has(Number(p.year)) && /Office du Bac/.test(p.title || ''));
const existingIds = new Set(ANNALES_PAPERS.map((p) => p.id));

const byKey = new Map();
for (const e of catalog) {
  if (!YEARS.has(Number(e.session)) || e.groupe !== '1er' || isRemplacement(e) || !SUBJECT_MAP[e.matiere] || !e.serie) continue;
  const key = `${e.session}|${e.matiere}|${e.serie}`;
  const r = byKey.get(key) || { year: Number(e.session), matiere: e.matiere, serie: e.serie };
  // Série L : le catalogue mêle la version française (L) et la version arabe (L-AR) sous la même clé.
  // On garde la version L ; la version L-AR n'est retenue que si elle est seule.
  const isAr = (x) => /(^|[-_ ])(L-?)?AR([-_. ]|$)/i.test(`${x.titre || ''} ${String(x.url || '').split('/').pop()}`);
  const better = (cur, x) => !cur || (isAr(cur) && !isAr(x));
  if (e.type === 'epreuve' && better(r.epreuve, e)) r.epreuve = e;
  if (e.type === 'corrige' && better(r.corrige, e)) r.corrige = e;
  byKey.set(key, r);
}

const papers = [];
const links = {};
const rattaches = [];
for (const r of byKey.values()) {
  if (!r.epreuve) continue;
  const subj = SUBJECT_MAP[r.matiere];
  const serieTok = tokens(r.serie);
  // Transcription existante : même année, même matière, série citée dans son titre.
  const match = existing.find((p) => {
    if (Number(p.year) !== r.year || normSubject(p.subjectSlug || p.subjectId) !== r.matiere) return false;
    const titleTok = tokens(p.title.replace(/^.*?—\s*/, ''));
    return serieTok.some(
      (t) =>
        titleTok.includes(t) ||
        (t === 'S' && titleTok.some((x) => /^S\d/.test(x))) ||
        (t === 'L' && titleTok.some((x) => /^L/.test(x)))
    );
  });
  if (match) {
    if (!links[match.id]) {
      links[match.id] = { subjectPdfUrl: r.epreuve.url, correctionPdfUrl: r.corrige ? r.corrige.url : null };
      rattaches.push(`${match.id} <- ${r.year} ${r.matiere} ${r.serie}`);
    }
    continue;
  }
  const slug = r.serie.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const id = `bac-${slug}-${subj.subjectId}-${r.year}-official-pdf`;
  if (existingIds.has(id)) continue;
  papers.push({
    id,
    format: 'official-pdf',
    exam: 'Baccalauréat',
    classId: 'terminale',
    subjectId: subj.subjectId,
    subjectSlug: subj.subjectSlug,
    subjectLabel: subj.subjectLabel,
    series: `Terminale ${r.serie}`,
    seriesCodes: mapSeriesCodes(r.serie),
    year: r.year,
    sessionLabel: 'Session normale · 1er groupe',
    statusLabel: r.corrige ? 'PDF officiel Office du Bac · Sujet + Corrigé' : 'PDF officiel Office du Bac · Sujet',
    title: `BAC ${r.year} — ${subj.subjectLabel} ${r.serie} · 1er groupe (PDF officiel)`,
    durationMinutes: 240,
    durationLabel: 'Épreuve 1er groupe',
    totalPoints: 20,
    isFree: true,
    sourceCode: '',
    sourceLabel: 'Source officielle : Office du Bac (UCAD)',
    sourceNotice: `Document PDF officiel — Office du Baccalauréat (UCAD), session normale ${r.year}, 1er groupe.`,
    description: `Épreuve officielle PDF de ${subj.subjectLabel} (série ${r.serie}, session normale ${r.year}, 1er groupe) publiée par l’Office du Baccalauréat.`,
    subjectPdfUrl: r.epreuve.url,
    correctionPdfUrl: r.corrige ? r.corrige.url : null,
    exercises: []
  });
}
papers.sort((a, b) => b.year - a.year || a.subjectLabel.localeCompare(b.subjectLabel) || a.series.localeCompare(b.series));

fs.writeFileSync(
  OUT,
  `/**
 * Annales BAC 2025–2026 au format \`official-pdf\` (PDF officiels Office du Bac · UCAD, 1er groupe).
 * Généré par \`node scripts/generate-official-pdf-2025-2026.mjs\` à partir de scripts/officedubac-catalog.json.
 * BAC_OFFICIAL_PDF_LINKS rattache les PDF officiels aux épreuves 2025–2026 déjà transcrites.
 */
export const BAC_OFFICIAL_PDF_2025_2026 = ${JSON.stringify(papers, null, 2)};

export const BAC_OFFICIAL_PDF_LINKS = ${JSON.stringify(links, null, 2)};
`
);
console.log(`${papers.length} annale(s) official-pdf créées, ${rattaches.length} transcription(s) rattachée(s) à leur PDF.`);
rattaches.forEach((l) => console.log('  rattaché :', l));
console.log('  créées :', papers.map((p) => p.id).join(', '));
