#!/usr/bin/env node
/**
 * Pipeline local DaradjiSN : Enrichissement direct des cours existants (format résumé -> format manuel complet)
 * à partir des métadonnées officielles MEN Sénégal déjà présentes dans `src/data/lessons.js`.
 *
 * Utilise `@google/genai` (`gemini-3.5-flash-lite`, JSON strict), reprise automatique,
 * pause 5-8s entre appels, et reconstruit automatiquement `src/data/generated/index.js`.
 *
 * Usage :
 *   node scripts/enrich-from-curriculum.mjs --niveau 3eme --matiere physique-chimie [--limit 5] [--force]
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { rebuildGeneratedIndex, slugify } from './extract-chapitre.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const GENERATED_ROOT = path.join(PROJECT_ROOT, 'src', 'data', 'generated');

dotenv.config({ path: path.join(PROJECT_ROOT, '.env') });
dotenv.config({ path: path.join(PROJECT_ROOT, '.env.local'), override: true });

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function getFlag(argv, flag) {
  const idx = argv.indexOf(flag);
  if (idx === -1 || idx + 1 >= argv.length) return '';
  return argv[idx + 1];
}

const CHAPTER_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING },
    niveau: { type: Type.STRING },
    serie: { type: Type.STRING },
    matiere: { type: Type.STRING },
    partie: { type: Type.STRING },
    numero_chapitre: { type: Type.INTEGER },
    titre_chapitre: { type: Type.STRING },
    resume_court: { type: Type.STRING },
    duree_heures: { type: Type.NUMBER },
    objectifs_pedagogiques: { type: Type.ARRAY, items: { type: Type.STRING } },
    prerequis: { type: Type.ARRAY, items: { type: Type.STRING } },
    sections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          titre: { type: Type.STRING },
          explication_complete: { type: Type.ARRAY, items: { type: Type.STRING } },
          formules: { type: Type.ARRAY, items: { type: Type.STRING } },
          encadres: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING, enum: ['REGLE', 'METHODE', 'EXEMPLE_RESOLU', 'ATTENTION'] },
                titre: { type: Type.STRING },
                enonce: { type: Type.STRING },
                contenu: { type: Type.STRING },
                conclusion: { type: Type.STRING }
              },
              required: ['type', 'titre', 'contenu']
            }
          }
        },
        required: ['titre', 'explication_complete', 'encadres']
      }
    },
    exercices: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          numero: { type: Type.INTEGER },
          type: { type: Type.STRING, enum: ['Application', 'Approfondissement', 'Sujet_Examen'] },
          titre: { type: Type.STRING },
          enonce: { type: Type.STRING },
          corrige_etapes: { type: Type.ARRAY, items: { type: Type.STRING } },
          necessite_schema: { type: Type.BOOLEAN },
          description_schema: { type: Type.STRING }
        },
        required: ['numero', 'type', 'titre', 'enonce', 'corrige_etapes', 'necessite_schema']
      }
    },
    quiz: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING } },
          correctIndex: { type: Type.INTEGER },
          explanation: { type: Type.STRING }
        },
        required: ['question', 'options', 'correctIndex', 'explanation']
      }
    },
    fiche_memo: { type: Type.ARRAY, items: { type: Type.STRING } },
    lexique: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          terme: { type: Type.STRING },
          definition: { type: Type.STRING }
        },
        required: ['terme', 'definition']
      }
    },
    metadata_future: {
      type: Type.OBJECT,
      properties: { wolof_pret: { type: Type.BOOLEAN } },
      required: ['wolof_pret']
    }
  },
  required: [
    'id', 'niveau', 'serie', 'matiere', 'numero_chapitre', 'titre_chapitre',
    'duree_heures', 'objectifs_pedagogiques', 'prerequis', 'sections',
    'exercices', 'quiz', 'fiche_memo', 'lexique', 'metadata_future'
  ]
};

function buildPrompt(lesson, num) {
  const isScience = ['mathematiques', 'physique-chimie', 'svt'].includes(lesson.subjectId);
  const examLabel = lesson.classId === '3eme' ? 'BFEM' : lesson.classId === 'terminale' ? 'BAC' : 'devoir surveillé';
  const existingOutline = (lesson.sections || []).map((s) => `- ${s.title}`).join('\n');

  return `Tu es un professeur agrégé et concepteur pédagogique senior pour la plateforme éducative sénégalaise **DaradjiSN**.
Rédige un chapitre de cours **complet, approfondi et 100 % original** (niveau vrai manuel scolaire, ZÉRO résumé) strictement conforme au programme officiel du Ministère de l'Éducation nationale du Sénégal (DEMSG / MEN).

CHAPITRE À APPROFONDIR :
- Classe : ${lesson.classId} (${examLabel})
- Matière : ${lesson.subjectId}
- Série : ${lesson.series || 'Tronc Commun'}
- Partie officielle : ${lesson.part || 'Programme officiel'}
- Chapitre n° ${num} : ${lesson.title}
- Description officielle : ${lesson.description || ''}
- Objectifs existants : ${(lesson.objectives || []).join(' ; ')}
- Plan existant à approfondir :
${existingOutline || '(à structurer en 3 à 4 grandes sections complètes)'}

EXIGENCES STRICTES :
1. 3 à 4 grandes sections approfondies avec de vrais paragraphes rédigés en français académique clair, accompagnés d'encadrés typés (\`REGLE\`, \`METHODE\`, \`EXEMPLE_RESOLU\`, \`ATTENTION\`).
2. ${isScience ? 'TOUTES les formules, symboles, vecteurs, grandeurs et équations chimiques en LaTeX strictement propre ($...$ inline, $$...$$ bloc). Vérifie rigoureusement chaque calcul et unité.' : 'Structure académique rigoureuse (problématique, arguments développés, repères/citations ou règles de grammaire, méthode d’épreuve officielle).'}
3. 4 à 5 exercices progressifs (\`Application\`, \`Approfondissement\`, \`Sujet_Examen\`) avec énoncés complets (contextes sénégalais réalistes : Dakar, Thiès, Saint-Louis, FCFA) et corrigés détaillés étape par étape. Signale \`necessite_schema: true\` (+ \`description_schema\`) dès qu'une figure, courbe, carte ou circuit est requis.
4. 6 à 8 questions de quiz (4 options, \`correctIndex\` 0–3, explication claire), 5 à 7 points \`fiche_memo\` et 5 à 7 termes \`lexique\`.
5. Zéro emoji brut, zéro mention de plateforme tierce. Mets \`metadata_future: { "wolof_pret": false }\`.`;
}

async function generateWithRetry(ai, params, maxRetries = 5) {
  for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
    try {
      return await ai.models.generateContent(params);
    } catch (err) {
      const msg = String(err?.message || err);
      const isTransient = msg.includes('503') || msg.includes('429') || msg.includes('UNAVAILABLE') || msg.includes('fetch failed');
      if (!isTransient || attempt === maxRetries) throw err;
      const waitMs = attempt * 5000;
      console.log(`   -> API occupée (${attempt}/${maxRetries}), pause ${waitMs / 1000}s...`);
      await sleep(waitMs);
    }
  }
}

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY manquante dans .env');

  const niveau = slugify(getFlag(process.argv, '--niveau'));
  const matiere = slugify(getFlag(process.argv, '--matiere'));
  const limit = Number(getFlag(process.argv, '--limit') || 0);
  const force = process.argv.includes('--force');

  if (!niveau || !matiere) {
    console.error('Usage : node scripts/enrich-from-curriculum.mjs --niveau <3eme> --matiere <physique-chimie> [--limit N] [--force]');
    process.exit(1);
  }

  const { INITIAL_LESSONS } = await import('../src/data/lessons.js');
  const candidates = INITIAL_LESSONS.filter(
    (l) =>
      (!l.categoryId || l.categoryId === 'cours') &&
      slugify(l.classId) === niveau &&
      slugify(l.subjectId) === matiere
  );

  const toProcess = candidates.filter((l) => {
    if (force) return true;
    const hasSub = (l.sections || []).some((s) => Array.isArray(s.subsections) && s.subsections.length > 0);
    return !hasSub;
  });

  const batch = limit > 0 ? toProcess.slice(0, limit) : toProcess;
  console.log(`\n=== DaradjiSN · Enrichissement ${niveau.toUpperCase()} ${matiere} (${batch.length}/${candidates.length} chapitres à approfondir) ===\n`);

  if (batch.length === 0) {
    console.log('Tous les chapitres de cette matière sont déjà approfondis !');
    return;
  }

  const ai = new GoogleGenAI({ apiKey });
  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const outDir = path.join(GENERATED_ROOT, niveau, matiere);
  await fs.mkdir(outDir, { recursive: true });

  let generated = 0;
  let skipped = 0;
  let errors = 0;

  for (let i = 0; i < batch.length; i += 1) {
    const lesson = batch[i];
    const numMatch = String(lesson.id || '').match(/-(\d{2})-/);
    const num = numMatch ? Number(numMatch[1]) : candidates.indexOf(lesson) + 1;
    const outFile = path.join(outDir, `${lesson.id}.json`);

    if (!force) {
      try {
        await fs.access(outFile);
        skipped += 1;
        console.log(`[${i + 1}/${batch.length}] Ignoré (déjà généré) : ${lesson.id}`);
        continue;
      } catch {
        // pas encore généré
      }
    }

    console.log(`[${i + 1}/${batch.length}] Enrichissement : ${lesson.id} — ${lesson.title}`);
    try {
      const res = await generateWithRetry(ai, {
        model,
        contents: [{ role: 'user', parts: [{ text: buildPrompt(lesson, num) }] }],
        config: {
          responseMimeType: 'application/json',
          responseSchema: CHAPTER_RESPONSE_SCHEMA,
          temperature: 0.25
        }
      });

      const chapter = JSON.parse(res.text || '{}');
      chapter.id = lesson.id;
      chapter.niveau = niveau;
      chapter.matiere = matiere;
      chapter.serie = lesson.series || chapter.serie || 'Tronc Commun';
      chapter.partie = lesson.part || chapter.partie || 'Programme officiel';
      chapter.numero_chapitre = num;
      chapter.titre_chapitre = lesson.title;
      chapter.metadata_future = { wolof_pret: false };

      await fs.writeFile(outFile, JSON.stringify(chapter, null, 2), 'utf-8');
      generated += 1;
      const schemas = (chapter.exercices || []).filter((e) => e.necessite_schema).length;
      console.log(`   -> OK (${chapter.sections?.length || 0} sections, ${chapter.exercices?.length || 0} ex., ${chapter.quiz?.length || 0} quiz, ${schemas} schéma(s))`);

      if (i < batch.length - 1) {
        const pauseMs = Math.floor(5000 + Math.random() * 2500);
        await sleep(pauseMs);
      }
    } catch (err) {
      errors += 1;
      console.error(`   -> ERREUR sur ${lesson.id} : ${err.message || err}`);
      await sleep(5000);
    }
  }

  const totalIndexed = await rebuildGeneratedIndex();
  console.log(`\n=== Bilan ${niveau.toUpperCase()} ${matiere} ===`);
  console.log(`Générés : ${generated} | Ignorés : ${skipped} | Erreurs : ${errors} | Index total : ${totalIndexed} chapitres`);
}

main().catch((err) => {
  console.error('[ERREUR FATALE]', err.message || err);
  process.exit(1);
});
