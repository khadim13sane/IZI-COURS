#!/usr/bin/env node
/**
 * Pipeline local DaradjiSN : Extraction PDF officiel (DEMSG / IA Sénégal) -> Chapitre JSON structuré.
 * Utilise pdf-lib (découpage léger des pages) + @google/genai (gemini-2.5-flash, sortie JSON structurée).
 *
 * Exemple d'utilisation directe :
 *   node scripts/extract-chapitre.mjs \
 *     --pdf ./pdfs/maths-3eme.pdf \
 *     --niveau 3eme \
 *     --matiere mathematiques \
 *     --serie "Tronc Commun" \
 *     --debut 12 \
 *     --fin 24 \
 *     --numero 1 \
 *     --titre "Racine carrée"
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { PDFDocument } from 'pdf-lib';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const GENERATED_ROOT = path.join(PROJECT_ROOT, 'src', 'data', 'generated');

// Charge .env puis .env.local si présent
dotenv.config({ path: path.join(PROJECT_ROOT, '.env') });
dotenv.config({ path: path.join(PROJECT_ROOT, '.env.local'), override: true });

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

const CHAPTER_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING, description: 'Slug unique du chapitre, ex: 3eme-mathematiques-01-racine-carree' },
    niveau: { type: Type.STRING, description: 'Classe sénégalaise : 6eme, 5eme, 4eme, 3eme, seconde, premiere ou terminale' },
    serie: { type: Type.STRING, description: 'Série : S1, S2, L1, L2, G ou Tronc Commun' },
    matiere: { type: Type.STRING, description: 'Slug matière : mathematiques, physique-chimie, svt, francais, histoire, geographie, anglais, philosophie, economie' },
    partie: { type: Type.STRING, description: 'Grande partie du programme officiel, ex: Partie 1 : Activités numériques' },
    numero_chapitre: { type: Type.INTEGER },
    titre_chapitre: { type: Type.STRING },
    resume_court: { type: Type.STRING, description: 'Description pédagogique concise (1 à 2 phrases) pour la carte du chapitre' },
    duree_heures: { type: Type.NUMBER, description: 'Durée officielle indicative en heures' },
    objectifs_pedagogiques: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    prerequis: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    sections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          titre: { type: Type.STRING },
          explication_complete: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Paragraphes complets, approfondis et rédigés en français académique (zéro résumé)'
          },
          formules: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Formules clés LaTeX propres sans délimiteurs externes ou avec $...$ / $$...$$'
          },
          encadres: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: {
                  type: Type.STRING,
                  enum: ['REGLE', 'METHODE', 'EXEMPLE_RESOLU', 'ATTENTION']
                },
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
          type: {
            type: Type.STRING,
            enum: ['Application', 'Approfondissement', 'Sujet_Examen']
          },
          titre: { type: Type.STRING },
          enonce: { type: Type.STRING },
          corrige_etapes: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Étapes détaillées du corrigé rédigé pas à pas'
          },
          necessite_schema: {
            type: Type.BOOLEAN,
            description: 'true dès qu’une figure géométrique, courbe, carte, circuit électrique ou schéma est nécessaire'
          },
          description_schema: {
            type: Type.STRING,
            description: 'Si necessite_schema est true, décrire brièvement le schéma SVG à dessiner ensuite'
          }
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
    fiche_memo: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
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
      properties: {
        wolof_pret: { type: Type.BOOLEAN }
      },
      required: ['wolof_pret']
    }
  },
  required: [
    'id',
    'niveau',
    'serie',
    'matiere',
    'numero_chapitre',
    'titre_chapitre',
    'duree_heures',
    'objectifs_pedagogiques',
    'prerequis',
    'sections',
    'exercices',
    'quiz',
    'fiche_memo',
    'lexique',
    'metadata_future'
  ]
};

function buildPrompt({ niveau, matiere, serie, numeroChapitre, titreChapitre, partie }) {
  const isScience = ['mathematiques', 'maths', 'physique-chimie', 'pc', 'svt'].includes(slugify(matiere));
  const disciplineRules = isScience
    ? `- SCIENCES (${matiere}) : Écris TOUTES les formules mathématiques, symboles, vecteurs, fractions, racines carrées et équations chimiques en LaTeX strictement propre ($...$ en inline et $$...$$ pour les blocs). Vérifie rigoureusement chaque calcul et chaque unité.`
    : `- LETTRES & SCIENCES HUMAINES (${matiere}) : Conserve une structure académique rigoureuse (problématique explicite, plan détaillé I/II, repères chronologiques, notions clés, citations/auteurs ou règles de grammaire et méthodes de dissertation/commentaire).`;

  return `Tu es un professeur agrégé et concepteur pédagogique senior pour la plateforme éducative sénégalaise **DaradjiSN**.
À partir des pages PDF officielles ci-jointes (programme officiel du Ministère de l’Éducation nationale du Sénégal / DEMSG / IA), produis un chapitre de cours **complet, approfondi et 100 % original** au format JSON demandé.

MÉTADONNÉES CIBLES :
- Niveau : ${niveau}
- Matière : ${matiere}
- Série : ${serie || 'Tronc Commun'}
${numeroChapitre ? `- Numéro de chapitre : ${numeroChapitre}` : ''}
${titreChapitre ? `- Titre attendu : ${titreChapitre}` : ''}
${partie ? `- Grande partie : ${partie}` : ''}

EXIGENCES STRICTES :
1. FIDÉLITÉ 100 % AU PROGRAMME OFFICIEL DU SÉNÉGAL : couvre intégralement TOUS les objectifs, définitions, propriétés, démonstrations, notions et types d’exercices présents dans ces pages PDF. ZÉRO résumé bâclé.
2. RÉDACTION 100 % ORIGINALE POUR DARADJISN : reformule et rédige dans un français académique fluide et pédagogique propre à DaradjiSN. Ne recopie jamais mot pour mot un fascicule tiers. Zéro mention de SenProf, SamaCours ou toute autre plateforme tierce. Contextes sénégalais réalistes (Dakar, Thiès, Saint-Louis, Kaolack, Ziguinchor, FCFA) lorsque pertinent.
3. ${disciplineRules}
4. ENCADRÉS PÉDAGOGIQUES : dans chaque section, intègre des encadrés typés pertinents parmi REGLE, METHODE, EXEMPLE_RESOLU et ATTENTION (pièges d’examen BFEM/BAC).
5. EXERCICES PROGRESSIFS : fournis au moins 4 à 6 exercices numérotés couvrant les types Application, Approfondissement et Sujet_Examen, chacun avec un énoncé complet et un corrigé détaillé étape par étape.
6. DÉTECTION DES SCHÉMAS : mets obligatoirement \`necessite_schema: true\` (avec \`description_schema\`) sur tout exercice mentionnant ou nécessitant une figure géométrique, une courbe, un graphique, une carte, un circuit électrique ou un schéma biologique.
7. QUIZ & RÉVISION : produis 6 à 10 questions de quiz (4 options chacune, \`correctIndex\` entre 0 et 3, explication claire), une \`fiche_memo\` (5 à 8 points essentiels) et un \`lexique\` (5 à 8 termes clés).
8. Zéro emoji brut dans tout le JSON. Mets \`metadata_future: { "wolof_pret": false }\`.`;
}

/**
 * Découpe uniquement les pages [pageDebut..pageFin] (numérotation humaine 1-indexée) d'un PDF.
 */
export async function slicePdfPages(pdfPath, pageDebut, pageFin) {
  const bytes = await fs.readFile(pdfPath);
  const srcDoc = await PDFDocument.load(bytes);
  const totalPages = srcDoc.getPageCount();

  const start = Math.max(1, Number(pageDebut) || 1);
  const end = Math.min(totalPages, Number(pageFin) || totalPages);
  if (start > end) {
    throw new Error(`Plage de pages invalide (${start}..${end}) pour un PDF de ${totalPages} pages.`);
  }

  const outDoc = await PDFDocument.create();
  const indices = [];
  for (let p = start; p <= end; p += 1) {
    indices.push(p - 1);
  }
  const copied = await outDoc.copyPages(srcDoc, indices);
  copied.forEach((page) => outDoc.addPage(page));
  const slicedBytes = await outDoc.save();
  return {
    base64: Buffer.from(slicedBytes).toString('base64'),
    pageCount: indices.length,
    totalPages
  };
}

/**
 * Reconstruit automatiquement `src/data/generated/index.js` à partir de tous les fichiers
 * `.json` présents sous `src/data/generated/[niveau]/[matiere]/`.
 */
export async function rebuildGeneratedIndex() {
  const chapters = [];
  async function walk(dir) {
    let entries = [];
    try {
      entries = await fs.readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(full);
      } else if (entry.isFile() && entry.name.endsWith('.json')) {
        try {
          const raw = JSON.parse(await fs.readFile(full, 'utf-8'));
          chapters.push(raw);
        } catch {
          // ignore malformed JSON
        }
      }
    }
  }

  await walk(GENERATED_ROOT);
  chapters.sort((a, b) => String(a.id || '').localeCompare(String(b.id || '')));

  const indexContent = `/**
 * Index auto-généré des chapitres extraits depuis les PDF officiels (scripts/extract-chapitre.mjs).
 * Ne pas éditer manuellement : ce fichier est mis à jour automatiquement après chaque extraction.
 */
import { adaptGeneratedChapterToLesson } from './adapter.js';

export const GENERATED_CHAPTERS_RAW = ${JSON.stringify(chapters, null, 2)};

export const GENERATED_LESSONS = GENERATED_CHAPTERS_RAW.map(adaptGeneratedChapterToLesson).filter(Boolean);
`;

  await fs.mkdir(GENERATED_ROOT, { recursive: true });
  await fs.writeFile(path.join(GENERATED_ROOT, 'index.js'), indexContent, 'utf-8');
  return chapters.length;
}

/**
 * Extrait un chapitre depuis un PDF et l'enregistre dans `src/data/generated/[niveau]/[matiere]/[slug].json`.
 */
export async function extractChapter({
  pdfPath,
  niveau,
  matiere,
  serie = 'Tronc Commun',
  pageDebut,
  pageFin,
  numeroChapitre = 1,
  titreChapitre = '',
  partie = '',
  slug = '',
  force = false
}) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Variable GEMINI_API_KEY introuvable. Ajoute GEMINI_API_KEY=... dans ton fichier .env');
  }

  const niveauSlug = slugify(niveau);
  const matiereSlug = slugify(matiere);
  const chapSlug =
    slug ||
    slugify(
      `${niveauSlug}-${matiereSlug}-${String(numeroChapitre).padStart(2, '0')}-${titreChapitre || `p${pageDebut}-${pageFin}`}`
    );

  const outDir = path.join(GENERATED_ROOT, niveauSlug, matiereSlug);
  const outFile = path.join(outDir, `${chapSlug}.json`);

  if (!force) {
    try {
      await fs.access(outFile);
      const existing = JSON.parse(await fs.readFile(outFile, 'utf-8'));
      return { skipped: true, outFile, chapter: existing };
    } catch {
      // file does not exist yet
    }
  }

  const resolvedPdf = path.isAbsolute(pdfPath) ? pdfPath : path.resolve(PROJECT_ROOT, pdfPath);
  const { base64, pageCount } = await slicePdfPages(resolvedPdf, pageDebut, pageFin);

  const ai = new GoogleGenAI({ apiKey });
  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

  let response;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      response = await ai.models.generateContent({
        model,
        contents: [
          {
            role: 'user',
            parts: [
              {
                inlineData: {
                  mimeType: 'application/pdf',
                  data: base64
                }
              },
              {
                text: buildPrompt({ niveau: niveauSlug, matiere: matiereSlug, serie, numeroChapitre, titreChapitre, partie })
              }
            ]
          }
        ],
        config: {
          responseMimeType: 'application/json',
          responseSchema: CHAPTER_RESPONSE_SCHEMA,
          temperature: 0.25
        }
      });
      break;
    } catch (err) {
      const msg = String(err?.message || err);
      const isTransient = msg.includes('503') || msg.includes('429') || msg.includes('UNAVAILABLE');
      if (!isTransient || attempt === 3) throw err;
      await new Promise((r) => setTimeout(r, attempt * 5000));
    }
  }

  const text = response.text;
  if (!text) {
    throw new Error('Réponse vide renvoyée par Gemini.');
  }

  const chapter = JSON.parse(text);
  // Harmonise les champs clés
  chapter.id = chapSlug;
  chapter.niveau = niveauSlug;
  chapter.matiere = matiereSlug;
  chapter.serie = serie || chapter.serie || 'Tronc Commun';
  if (numeroChapitre) chapter.numero_chapitre = Number(numeroChapitre);
  if (partie && !chapter.partie) chapter.partie = partie;
  chapter.metadata_future = { wolof_pret: false, ...(chapter.metadata_future || {}) };

  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(outFile, JSON.stringify(chapter, null, 2), 'utf-8');
  await rebuildGeneratedIndex();

  return { skipped: false, outFile, pageCount, chapter };
}

function parseCliArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 1) {
    const key = argv[i];
    if (key === '--force') {
      args.force = true;
    } else if (key.startsWith('--')) {
      args[key.slice(2)] = argv[i + 1];
      i += 1;
    }
  }
  return args;
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const args = parseCliArgs(process.argv);
  if (!args.pdf || !args.niveau || !args.matiere || !args.debut || !args.fin) {
    console.error(
      'Usage : node scripts/extract-chapitre.mjs --pdf <chemin.pdf> --niveau <3eme> --matiere <mathematiques> [--serie "Tronc Commun"] --debut <1> --fin <10> [--numero 1] [--titre "Titre"] [--force]'
    );
    process.exit(1);
  }

  extractChapter({
    pdfPath: args.pdf,
    niveau: args.niveau,
    matiere: args.matiere,
    serie: args.serie || 'Tronc Commun',
    pageDebut: Number(args.debut),
    pageFin: Number(args.fin),
    numeroChapitre: Number(args.numero || 1),
    titreChapitre: args.titre || '',
    partie: args.partie || '',
    slug: args.slug || '',
    force: Boolean(args.force)
  })
    .then((res) => {
      if (res.skipped) {
        console.log(`[IGNORE] Déjà généré : ${path.relative(PROJECT_ROOT, res.outFile)} (ajoute --force pour écraser)`);
      } else {
        const schemaCount = (res.chapter.exercices || []).filter((e) => e.necessite_schema).length;
        console.log(`[OK] Chapitre enregistré (${res.pageCount} pages analysées) -> ${path.relative(PROJECT_ROOT, res.outFile)}`);
        if (schemaCount > 0) {
          console.log(`[SCHÉMAS] ${schemaCount} exercice(s) marqué(s) necessite_schema: true`);
        }
      }
    })
    .catch((err) => {
      console.error('[ERREUR]', err.message || err);
      process.exit(1);
    });
}
