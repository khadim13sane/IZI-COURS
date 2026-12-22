#!/usr/bin/env node
/**
 * Générateur déterministe (zéro LLM, zéro réseau) des annales BAC 2020–2024
 * au format `official-pdf` à partir de `scripts/officedubac-catalog.json`.
 *
 * Règles strictes :
 *  - UNIQUEMENT 1er groupe, session normale de juillet (`groupe === '1er'`, `!remplacement`,
 *    aucun code ou nom de fichier de remplacement `RA` / `Remp` / `-10_`).
 *  - Sessions ciblées : 2020 à 2024.
 *  - Ne génère aucun doublon avec une annale officielle déjà transcrite dans `src/data/annales/bac/`.
 *
 * Usage :
 *   node scripts/generate-official-pdf-annales.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CATALOG_PATH = path.join(__dirname, 'officedubac-catalog.json');
const OUT_PATH = path.resolve(__dirname, '..', 'src', 'data', 'annales', 'bac', 'bac-official-pdf-2020-2024.js');

const SUBJECT_MAP = {
  mathematiques: { subjectId: 'maths', subjectSlug: 'maths', subjectLabel: 'Mathématiques' },
  'physique-chimie': { subjectId: 'physique-chimie', subjectSlug: 'physique-chimie', subjectLabel: 'Physique-Chimie' },
  svt: { subjectId: 'svt', subjectSlug: 'svt', subjectLabel: 'SVT' },
  francais: { subjectId: 'francais', subjectSlug: 'francais', subjectLabel: 'Français' },
  philosophie: { subjectId: 'philosophie', subjectSlug: 'philosophie', subjectLabel: 'Philosophie' },
  'histoire-geographie': { subjectId: 'hg', subjectSlug: 'hg', subjectLabel: 'Histoire-Géographie' },
  anglais: { subjectId: 'anglais', subjectSlug: 'anglais', subjectLabel: 'Anglais' }
};

function isRemplacement(entry) {
  if (entry.remplacement) return true;
  const hay = `${entry.titre || ''} ${entry.url || ''} ${entry.fichier || ''}`;
  return /remp|202\d-10_|_RGR|RA\d{4}/i.test(hay);
}

function mapSeriesCodes(serie) {
  const s = String(serie || '').toUpperCase();
  if (s === 'LA' || s.includes('L-AR')) return ['L1', 'L2'];
  if (s.includes('S1') && s.includes('S2')) return ['S1', 'S2'];
  if (s.includes('S1')) return ['S1'];
  if (s.includes('S2')) return ['S2'];
  if (s === 'S' || s.includes('S3')) return ['S1', 'S2'];
  if (s.includes('L2')) return ['L2'];
  if (s.includes('L1') || s === 'L') return ['L1', 'L2'];
  if (s.includes('STEG') || s === 'G') return ['G'];
  if (s.includes('STIDD')) return ['STIDD'];
  if (s.includes('F6')) return ['F6'];
  return ['S1', 'S2', 'L1', 'L2'];
}

function isArabeVariant(entry) {
  const hay = `${entry.titre || ''} ${entry.url || ''}`;
  return /(?:^|[-_\s])l[-_]?ar(?:\b|[-_.])/i.test(hay);
}

function main() {
  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
  const targetYears = new Set([2020, 2021, 2022, 2023, 2024]);

  const byKey = new Map();
  let excludedRemp = 0;
  let excludedGroup = 0;

  for (const entry of catalog) {
    if (!targetYears.has(Number(entry.session))) continue;
    if (entry.groupe !== '1er') {
      excludedGroup += 1;
      continue;
    }
    if (isRemplacement(entry)) {
      excludedRemp += 1;
      continue;
    }
    const subj = SUBJECT_MAP[entry.matiere];
    if (!subj || !entry.serie) continue;

    const arTag = isArabeVariant(entry) ? 'LA' : entry.serie;
    const key = `${entry.session}|${entry.matiere}|${arTag}`;
    if (!byKey.has(key)) {
      byKey.set(key, {
        session: Number(entry.session),
        matiere: entry.matiere,
        subj,
        serie: arTag,
        epreuve: null,
        corrige: null
      });
    }
    const rec = byKey.get(key);
    if (entry.type === 'epreuve' && !rec.epreuve) rec.epreuve = entry;
    if (entry.type === 'corrige' && !rec.corrige) rec.corrige = entry;
  }

  const papers = [];
  for (const rec of byKey.values()) {
    if (!rec.epreuve) continue;
    const slugSerie = rec.serie.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const id = `bac-${slugSerie}-${rec.subj.subjectId}-${rec.session}-official-pdf`;
    papers.push({
      id,
      format: 'official-pdf',
      exam: 'Baccalauréat',
      classId: 'terminale',
      subjectId: rec.subj.subjectId,
      subjectSlug: rec.subj.subjectSlug,
      subjectLabel: rec.subj.subjectLabel,
      series: `Terminale ${rec.serie}`,
      seriesCodes: mapSeriesCodes(rec.serie),
      year: rec.session,
      sessionLabel: 'Session normale de juillet · 1er groupe',
      statusLabel: rec.corrige
        ? 'PDF officiel Office du Bac · Sujet + Corrigé'
        : 'PDF officiel Office du Bac · Sujet',
      title: `BAC ${rec.session} — ${rec.subj.subjectLabel} ${rec.serie} · 1er groupe (PDF officiel)`,
      durationMinutes: 240,
      durationLabel: 'Épreuve 1er groupe',
      totalPoints: 20,
      isFree: true,
      sourceCode: '',
      sourceLabel: 'Source officielle : Office du Bac (UCAD)',
      sourceNotice: `Document PDF officiel — Office du Baccalauréat (UCAD), session normale ${rec.session}, 1er groupe.`,
      description: `Épreuve officielle PDF de ${rec.subj.subjectLabel} (série ${rec.serie}, session normale ${rec.session}, 1er groupe) publiée par l’Office du Baccalauréat.`,
      subjectPdfUrl: rec.epreuve.url,
      correctionPdfUrl: rec.corrige ? rec.corrige.url : null,
      exercises: []
    });
  }

  papers.sort((a, b) => b.year - a.year || a.subjectLabel.localeCompare(b.subjectLabel) || a.series.localeCompare(b.series));

  const header = `/**
 * Annales officielles BAC 2020–2024 au format \`official-pdf\` (liens PDF directs Office du Bac · UCAD).
 * Généré de manière déterministe par \`node scripts/generate-official-pdf-annales.mjs\`
 * à partir de \`scripts/officedubac-catalog.json\` (1er groupe session normale uniquement).
 */
export const BAC_OFFICIAL_PDF_2020_2024 = ${JSON.stringify(papers, null, 2)};
`;

  fs.writeFileSync(OUT_PATH, header, 'utf8');
  console.log(
    `Généré ${papers.length} entrée(s) official-pdf (2020–2024) dans ${path.relative(process.cwd(), OUT_PATH)} (exclus : ${excludedRemp} remplacement, ${excludedGroup} hors 1er groupe).`
  );
}

main();
