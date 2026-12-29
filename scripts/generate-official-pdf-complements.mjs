#!/usr/bin/env node
/**
 * Compléments PDF officiels du Bac 2023–2025 (1er groupe) pour des épreuves qui n'avaient encore qu'un
 * sujet d'entraînement DaradjiSN. Les URL viennent de `scripts/officedubac-catalog.json` (zéro réseau, zéro LLM) ;
 * la table SPECS choisit à la main le fichier d'épreuve et de corrigé (le catalogue n'a pas toujours la série).
 * Écrit src/data/annales/bac/bac-official-pdf-complements.js. Usage : node scripts/generate-official-pdf-complements.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'scripts', 'officedubac-catalog.json'), 'utf8'));
const OUT = path.join(root, 'src', 'data', 'annales', 'bac', 'bac-official-pdf-complements.js');

const SUBJECTS = {
  maths: { subjectId: 'maths', subjectSlug: 'maths', subjectLabel: 'Mathématiques' },
  hg: { subjectId: 'hg', subjectSlug: 'hg', subjectLabel: 'Histoire-Géographie' },
  economie: { subjectId: 'economie', subjectSlug: 'economie', subjectLabel: 'Économie générale' }
};

// epreuve / corrige : nom du fichier PDF dans le catalogue (corrige peut être null ou identique au sujet).
const SPECS = [
  { year: 2024, subject: 'maths', serie: 'S1/S3', codes: ['S1'], epreuve: 'MATHS-S1S3.pdf', corrige: 'Corrige_MATHS-S1S3-1.pdf' },
  { year: 2024, subject: 'maths', serie: 'S2/S4/S5', codes: ['S2'], epreuve: 'MATHS-S2S4S5.pdf', corrige: 'Corrige_MATHS-S2.pdf' },
  { year: 2023, subject: 'maths', serie: 'S2', codes: ['S2'], epreuve: 'Epreuve-et-Corrige-MATHS-S2-2023.pdf', corrige: 'Epreuve-et-Corrige-MATHS-S2-2023.pdf' },
  { year: 2023, subject: 'hg', serie: 'S et L', codes: ['S1', 'S2', 'L1', 'L2'], epreuve: 'SUJET-HG-2023.pdf', corrige: null },
  { year: 2023, subject: 'economie', serie: 'STEG', codes: ['G'], epreuve: 'Economie-SETG-GP1-2023.pdf', corrige: null },
  { year: 2025, subject: 'economie', serie: 'STEG', codes: ['G'], epreuve: 'ECONOMIE-STEG-GP1-2025.pdf', corrige: null }
];

// Sessions 2020–2022 : l'Office du Bac n'a rien publié sur officedubac.sn. Copies fidèles des sujets et corrigés officiels
// (en-tête UCAD / Office du Bac, numéro d'épreuve, vérifiés page 1) hébergées par Groupe Réussite. S1 2022 exclu :
// version retapée par le site, pas le document de l'Office.
const GR = 'https://groupe-reussite.fr/ressources/wp-content/uploads/Annales/bac/senegal/';
const EXTERNAL = [
  { year: 2020, serie: 'S1/S1A/S3', slug: 's1-s1a-s3', codes: ['S1'], epreuve: 'sujet-bac-s1-s1a-s3-maths-2020-senegal.pdf', corrige: 'corrige-bac-s1-s3-maths-2020-senegal.pdf' },
  { year: 2021, serie: 'S1/S1A/S3', slug: 's1-s1a-s3', codes: ['S1'], epreuve: 'sujet-bac-s1-s1a-s3-maths-2021-senegal.pdf', corrige: 'corrige-bac-s1-s1a-s3-maths-2021-senegal.pdf' },
  { year: 2020, serie: 'S2/S2A/S4/S5', slug: 's2-s2a-s4-s5', codes: ['S2'], epreuve: 'sujet-bac-s2-s4-s5-maths-2020-senegal.pdf', corrige: 'corrige-bac-s2-s4-s5-maths-2020-senegal.pdf' },
  { year: 2021, serie: 'S2/S2A/S4/S5', slug: 's2-s2a-s4-s5', codes: ['S2'], epreuve: 'sujet-bac-s2-s2a-s4-s5-maths-2021-senegal.pdf', corrige: 'corrige-bac-s2-s2a-s4-s5-maths-2021-senegal.pdf' },
  { year: 2022, serie: 'S2/S2A/S4/S5', slug: 's2-s2a-s4-s5', codes: ['S2'], epreuve: 'sujet-bac-s2-s2a-s4-s5-maths-2022-senegal.pdf', corrige: 'corrige-bac-s2-s2a-s4-s5-maths-2022-senegal.pdf' }
];

const urlOf = (year, file) => {
  const e = catalog.find((x) => Number(x.session) === year && x.url.split('/').pop() === file);
  if (!e) throw new Error(`Introuvable dans le catalogue : ${year} ${file}`);
  return e.url;
};

const papers = SPECS.map((s) => {
  const subj = SUBJECTS[s.subject];
  const slug = s.serie.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const corrige = s.corrige ? urlOf(s.year, s.corrige) : null;
  return {
    id: `bac-${slug}-${subj.subjectId}-${s.year}-official-pdf`,
    format: 'official-pdf',
    exam: 'Baccalauréat',
    classId: 'terminale',
    ...subj,
    series: `Terminale ${s.serie}`,
    seriesCodes: s.codes,
    year: s.year,
    sessionLabel: 'Session normale · 1er groupe',
    statusLabel: corrige ? 'PDF officiel Office du Bac · Sujet + Corrigé' : 'PDF officiel Office du Bac · Sujet',
    title: `BAC ${s.year} — ${subj.subjectLabel} ${s.serie} · 1er groupe (PDF officiel)`,
    durationMinutes: 240,
    durationLabel: 'Épreuve 1er groupe',
    totalPoints: 20,
    isFree: true,
    sourceCode: '',
    sourceLabel: 'Source officielle : Office du Bac (UCAD)',
    sourceNotice: `Document PDF officiel — Office du Baccalauréat (UCAD), session normale ${s.year}, 1er groupe.`,
    description: `Épreuve officielle PDF de ${subj.subjectLabel} (série ${s.serie}, session normale ${s.year}, 1er groupe) publiée par l’Office du Baccalauréat.`,
    subjectPdfUrl: urlOf(s.year, s.epreuve),
    correctionPdfUrl: corrige,
    exercises: []
  };
});

const mathsSubj = SUBJECTS.maths;
const externalPapers = EXTERNAL.map((s) => ({
  id: `bac-${s.slug}-maths-${s.year}-official-pdf`,
  format: 'official-pdf',
  exam: 'Baccalauréat',
  classId: 'terminale',
  ...mathsSubj,
  series: `Terminale ${s.serie}`,
  seriesCodes: s.codes,
  year: s.year,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac (copie) · Sujet + Corrigé',
  title: `BAC ${s.year} — Mathématiques ${s.serie} · 1er groupe (PDF officiel)`,
  durationMinutes: 240,
  durationLabel: 'Épreuve 1er groupe',
  totalPoints: 20,
  isFree: true,
  sourceCode: '',
  sourceLabel: 'Sujet de l’Office du Bac (UCAD), copie hébergée par Groupe Réussite',
  sourceNotice: `Sujet et corrigé de l’Office du Baccalauréat (UCAD), session normale ${s.year}, 1er groupe. L’Office ne publie pas cette session sur officedubac.sn : le PDF est une copie hébergée par Groupe Réussite (groupe-reussite.fr).`,
  description: `Épreuve de Mathématiques (série ${s.serie}, session normale ${s.year}, 1er groupe) de l’Office du Baccalauréat, avec son corrigé, en PDF.`,
  subjectPdfUrl: GR + s.epreuve,
  correctionPdfUrl: GR + s.corrige,
  exercises: []
}));
papers.push(...externalPapers);

fs.writeFileSync(
  OUT,
  `/**
 * Compléments PDF officiels du Bac 2023–2025 (Office du Bac · UCAD, 1er groupe).
 * Généré par \`node scripts/generate-official-pdf-complements.mjs\`.
 */
export const BAC_OFFICIAL_PDF_COMPLEMENTS = ${JSON.stringify(papers, null, 2)};
`
);
console.log(`${papers.length} annales écrites.`);
papers.forEach((p) => console.log(p.id, p.subjectPdfUrl, p.correctionPdfUrl || '(pas de corrigé)'));
