#!/usr/bin/env node
/**
 * Pipeline par lot DaradjiSN : lit un fichier `sommaire.json` et extrait
 * chaque chapitre PDF via `scripts/extract-chapitre.mjs`.
 *
 * Fonctionnalités :
 * - Mode `--audit` : compare le sommaire avec les leçons existantes de `src/data/lessons.js`
 *   pour lister uniquement les chapitres manquants ou incomplets (sans toucher aux cours déjà complets)
 * - Filtres `--niveau <3eme>` et `--matiere <mathematiques>`
 * - Flag `--only-incomplete` : n'extrait que les chapitres manquants ou incomplets
 * - Pause automatique (5 à 8 secondes) entre chaque appel API Gemini
 * - Reprise automatique : ignore les chapitres déjà générés dans `src/data/generated/`
 * - Récapitulatif final des exercices ayant `necessite_schema: true`
 *
 * Exemples :
 *   node scripts/batch-extract.mjs scripts/sommaire.json --niveau 3eme --matiere mathematiques --audit
 *   node scripts/batch-extract.mjs scripts/sommaire.json --niveau 3eme --matiere mathematiques --only-incomplete
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractChapter, rebuildGeneratedIndex, slugify } from './extract-chapitre.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomPauseMs(minMs = 5000, maxMs = 8000) {
  return Math.floor(minMs + Math.random() * (maxMs - minMs));
}

function getFlagValue(argv, flag) {
  const idx = argv.indexOf(flag);
  if (idx === -1 || idx + 1 >= argv.length) return '';
  return argv[idx + 1];
}

function normalizeTitleKey(str) {
  return slugify(str)
    .replace(/\b(le|la|les|l|de|du|des|d|et|a|au|aux|dans|un|une|chapitre|lecon)\b/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

async function loadExistingLessons() {
  try {
    const mod = await import('../src/data/lessons.source.js');
    return Array.isArray(mod.INITIAL_LESSONS)
      ? mod.INITIAL_LESSONS
      : Array.isArray(mod.LESSONS)
        ? mod.LESSONS
        : [];
  } catch {
    return [];
  }
}

function assessExistingLesson(lesson) {
  if (!lesson) return { status: 'MANQUANT', reason: 'Absent de src/data/lessons.js' };
  const sections = Array.isArray(lesson.sections) ? lesson.sections : [];
  const hasSubsections = sections.some((s) => Array.isArray(s.subsections) && s.subsections.length > 0);
  const exCount = Array.isArray(lesson.exercises) ? lesson.exercises.length : 0;
  const quizCount = Array.isArray(lesson.quiz) ? lesson.quiz.length : 0;
  const isDeep = hasSubsections && exCount >= 4 && quizCount >= 5;
  if (isDeep) {
    return {
      status: 'COMPLET',
      reason: `Déjà complet (${sections.length} sections structurées, ${exCount} ex., ${quizCount} quiz)`
    };
  }
  const gaps = [];
  if (!hasSubsections) gaps.push('sans sous-sections détaillées');
  if (exCount < 4) gaps.push(`${exCount} ex.`);
  if (quizCount < 5) gaps.push(`${quizCount} quiz`);
  return {
    status: 'INCOMPLET',
    reason: `À approfondir (${gaps.join(', ')})`
  };
}

function findMatchingLesson(existingLessons, item, defaultNiveau, defaultMatiere) {
  const niveau = slugify(item.niveau || defaultNiveau);
  const matiere = slugify(item.matiere || defaultMatiere);
  const targetTitle = normalizeTitleKey(item.titre || '');
  const targetNum = Number(item.numero || 0);

  const candidates = existingLessons.filter(
    (l) => slugify(l.classId) === niveau && slugify(l.subjectId) === matiere
  );

  // 1. Match par titre proche
  for (const l of candidates) {
    const lt = normalizeTitleKey(l.title || '');
    if (lt && targetTitle && (lt === targetTitle || lt.includes(targetTitle) || targetTitle.includes(lt))) {
      return l;
    }
  }
  // 2. Match par numéro de chapitre si présent dans id ou chapter
  if (targetNum > 0) {
    const numRegex = new RegExp(`(?:chapitre|lecon)\\s*0?${targetNum}\\b`, 'i');
    const byChap = candidates.find((l) => numRegex.test(String(l.chapter || '')));
    if (byChap) return byChap;
  }
  return null;
}

async function runBatch() {
  const sommaireArg = process.argv[2];
  const force = process.argv.includes('--force');
  const auditOnly = process.argv.includes('--audit');
  const onlyIncomplete = process.argv.includes('--only-incomplete');
  const filterNiveau = slugify(getFlagValue(process.argv, '--niveau'));
  const filterMatiere = slugify(getFlagValue(process.argv, '--matiere'));

  if (!sommaireArg || sommaireArg.startsWith('--')) {
    console.error(
      'Usage : node scripts/batch-extract.mjs <chemin/sommaire.json> [--niveau 3eme] [--matiere mathematiques] [--audit] [--only-incomplete] [--force]'
    );
    process.exit(1);
  }

  const sommairePath = path.isAbsolute(sommaireArg)
    ? sommaireArg
    : path.resolve(PROJECT_ROOT, sommaireArg);

  const raw = await fs.readFile(sommairePath, 'utf-8');
  const config = JSON.parse(raw);

  const defaultPdf = config.pdf || '';
  const defaultNiveau = config.niveau || '';
  const defaultMatiere = config.matiere || '';
  const defaultSerie = config.serie || 'Tronc Commun';
  const allChapitres = Array.isArray(config.chapitres) ? config.chapitres : [];

  const chapitres = allChapitres.filter((item) => {
    const n = slugify(item.niveau || defaultNiveau);
    const m = slugify(item.matiere || defaultMatiere);
    if (filterNiveau && n !== filterNiveau) return false;
    if (filterMatiere && m !== filterMatiere) return false;
    return true;
  });

  if (chapitres.length === 0) {
    console.error('Aucun chapitre correspondant aux filtres dans', sommaireArg);
    process.exit(1);
  }

  const existingLessons = await loadExistingLessons();
  const auditRows = chapitres.map((item, idx) => {
    const match = findMatchingLesson(existingLessons, item, defaultNiveau, defaultMatiere);
    const assessment = assessExistingLesson(match);
    return { idx, item, match, assessment };
  });

  console.log(`\n=== DaradjiSN · Audit des chapitres (${chapitres.length} cibles) ===`);
  for (const row of auditRows) {
    const tag =
      row.assessment.status === 'COMPLET'
        ? '[COMPLET · IGNORÉ]'
        : row.assessment.status === 'INCOMPLET'
          ? '[INCOMPLET]'
          : '[MANQUANT]';
    console.log(
      `  ${tag.padEnd(18)} Ch.${row.item.numero || row.idx + 1} · ${row.item.titre} (p.${row.item.pageDebut}–${row.item.pageFin}) -> ${row.assessment.reason}`
    );
  }

  const completeCount = auditRows.filter((r) => r.assessment.status === 'COMPLET').length;
  const incompleteCount = auditRows.filter((r) => r.assessment.status === 'INCOMPLET').length;
  const missingCount = auditRows.filter((r) => r.assessment.status === 'MANQUANT').length;
  console.log(
    `\nRésumé audit : ${completeCount} complet(s), ${incompleteCount} incomplet(s), ${missingCount} manquant(s).`
  );

  if (auditOnly) {
    console.log('\nMode --audit terminé (aucune extraction lancée).');
    return;
  }

  const targets = onlyIncomplete
    ? auditRows.filter((r) => r.assessment.status !== 'COMPLET')
    : auditRows;

  if (targets.length === 0) {
    console.log('\nTous les chapitres ciblés sont déjà complets ! Rien à extraire.');
    return;
  }

  console.log(`\n=== Extraction de ${targets.length} chapitre(s) vers src/data/generated/ ===\n`);

  let generatedCount = 0;
  let skippedCount = 0;
  let errorCount = 0;
  const schemasToDraw = [];

  for (let i = 0; i < targets.length; i += 1) {
    const { item } = targets[i];
    const indexLabel = `[${i + 1}/${targets.length}]`;
    const titre = item.titre || `Chapitre ${item.numero || i + 1}`;
    const pdfPath = item.pdf || defaultPdf;
    const niveau = item.niveau || defaultNiveau;
    const matiere = item.matiere || defaultMatiere;
    const serie = item.serie || defaultSerie;

    console.log(`${indexLabel} ${niveau} · ${matiere} — ${titre} (pages ${item.pageDebut}–${item.pageFin})`);

    try {
      const res = await extractChapter({
        pdfPath,
        niveau,
        matiere,
        serie,
        pageDebut: Number(item.pageDebut),
        pageFin: Number(item.pageFin),
        numeroChapitre: Number(item.numero || i + 1),
        titreChapitre: item.titre || '',
        partie: item.partie || '',
        slug: item.slug || '',
        force
      });

      const exNeedingSchema = (res.chapter?.exercices || []).filter((e) => e.necessite_schema);
      if (exNeedingSchema.length > 0) {
        schemasToDraw.push({
          id: res.chapter.id,
          titre: res.chapter.titre_chapitre || titre,
          file: path.relative(PROJECT_ROOT, res.outFile),
          exercices: exNeedingSchema.map((e) => ({
            numero: e.numero,
            titre: e.titre,
            description: e.description_schema || 'Schéma / figure à illustrer en SVG'
          }))
        });
      }

      if (res.skipped) {
        skippedCount += 1;
        console.log(`   -> Ignoré (déjà généré) : ${path.relative(PROJECT_ROOT, res.outFile)}`);
      } else {
        generatedCount += 1;
        console.log(`   -> Généré (${res.pageCount} pages) : ${path.relative(PROJECT_ROOT, res.outFile)}`);

        if (i < targets.length - 1) {
          const pauseMs = randomPauseMs(5000, 8000);
          console.log(`   -> Pause quota API : ${(pauseMs / 1000).toFixed(1)} s...`);
          await sleep(pauseMs);
        }
      }
    } catch (err) {
      errorCount += 1;
      console.error(`   -> ERREUR sur "${titre}" : ${err.message || err}`);
      if (i < targets.length - 1) {
        await sleep(5000);
      }
    }
  }

  const totalIndexed = await rebuildGeneratedIndex();

  console.log('\n=== RÉCAPITULATIF DU LOT ===');
  console.log(`Générés   : ${generatedCount}`);
  console.log(`Ignorés   : ${skippedCount} (reprise automatique)`);
  console.log(`Erreurs   : ${errorCount}`);
  console.log(`Index JS  : src/data/generated/index.js (${totalIndexed} chapitre(s) au total)`);

  if (schemasToDraw.length > 0) {
    console.log('\n=== CHAPITRES NÉCESSITANT DES SCHÉMAS SVG (necessite_schema: true) ===');
    for (const entry of schemasToDraw) {
      console.log(`- ${entry.id} (${entry.titre}) -> ${entry.file}`);
      for (const ex of entry.exercices) {
        console.log(`    * Ex. ${ex.numero} (${ex.titre}) : ${ex.description}`);
      }
    }
  } else {
    console.log('\nAucun exercice signalé avec necessite_schema: true sur ce lot.');
  }
}

runBatch().catch((err) => {
  console.error('[ERREUR FATALE]', err.message || err);
  process.exit(1);
});
