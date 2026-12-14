#!/usr/bin/env node
/**
 * Génération automatique de `scripts/sommaire.json` à partir des PDF présents dans `scripts/pdfs/`.
 * Pour chaque PDF valide, découpe les 10 premières pages avec `pdf-lib` et demande à `gemini-2.5-flash`
 * de lire la table des matières pour produire les vrais `pageDebut`, `pageFin`, `niveau`, `matiere`, `titre`.
 *
 * Usage :
 *   node scripts/build-sommaire.mjs [--only math_3e.pdf]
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
const PDF_DIR = path.join(__dirname, 'pdfs');

dotenv.config({ path: path.join(PROJECT_ROOT, '.env') });
dotenv.config({ path: path.join(PROJECT_ROOT, '.env.local'), override: true });

const SOMMAIRE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    niveau: { type: Type.STRING, description: '6eme, 5eme, 4eme, 3eme, seconde, premiere, terminale ou college' },
    matiere: { type: Type.STRING, description: 'mathematiques, physique-chimie, svt, francais, histoire, geographie, anglais, philosophie' },
    serie: { type: Type.STRING, description: 'Tronc Commun, S1, S2, L1, L2, G' },
    decalage_pagination: {
      type: Type.INTEGER,
      description: 'Écart estimé entre le numéro de page imprimé et le numéro de page réel du PDF (ex. 2 si la page imprimée 1 est la page 3 du PDF)'
    },
    chapitres: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          numero: { type: Type.INTEGER },
          niveau: { type: Type.STRING },
          partie: { type: Type.STRING },
          titre: { type: Type.STRING },
          pageDebut: { type: Type.INTEGER },
          pageFin: { type: Type.INTEGER }
        },
        required: ['numero', 'titre', 'pageDebut', 'pageFin']
      }
    }
  },
  required: ['niveau', 'matiere', 'chapitres']
};

async function sliceFirstPages(pdfPath, maxPages = 10) {
  const bytes = await fs.readFile(pdfPath);
  const srcDoc = await PDFDocument.load(bytes);
  const totalPages = srcDoc.getPageCount();
  const count = Math.min(totalPages, maxPages);

  const outDoc = await PDFDocument.create();
  const indices = Array.from({ length: count }, (_, i) => i);
  const copied = await outDoc.copyPages(srcDoc, indices);
  copied.forEach((p) => outDoc.addPage(p));
  const sliced = await outDoc.save();

  return {
    base64: Buffer.from(sliced).toString('base64'),
    totalPages,
    inspectedPages: count
  };
}

async function generateWithRetry(ai, params, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
    try {
      return await ai.models.generateContent(params);
    } catch (err) {
      const msg = String(err?.message || err);
      const isTransient = msg.includes('503') || msg.includes('429') || msg.includes('UNAVAILABLE');
      if (!isTransient || attempt === maxRetries) throw err;
      const waitMs = attempt * 4000;
      console.log(`   -> API temporairement occupée (tentative ${attempt}/${maxRetries}), nouvelle tentative dans ${waitMs / 1000}s...`);
      await new Promise((r) => setTimeout(r, waitMs));
    }
  }
}

async function analyzePdfToc(ai, model, entry) {
  const fullPath = path.join(PROJECT_ROOT, entry.file);
  const { base64, totalPages, inspectedPages } = await sliceFirstPages(fullPath, 10);

  const prompt = `Voici les ${inspectedPages} premières pages d'un fascicule officiel sénégalais (${entry.label}, total : ${totalPages} pages).
Indice métadonnées : niveau="${entry.niveau}", matiere="${entry.matiere}".

MISSION :
1. Repère la table des matières / le sommaire dans ces pages.
2. Liste TOUS les chapitres (ou leçons) du document avec :
   - \`numero\` (entier : 1, 2, 3...)
   - \`niveau\` (si le guide couvre plusieurs classes 6eme/5eme/4eme/3eme, précise la classe de chaque chapitre ; sinon "${entry.niveau}")
   - \`partie\` (ex. "Partie 1 : Activités numériques", "Partie 2 : Activités géométriques"...)
   - \`titre\` (titre officiel propre du chapitre)
   - \`pageDebut\` et \`pageFin\` : numéros de pages RÉELS dans le PDF (entre 1 et ${totalPages}), en calculant \`pageFin\` = pageDebut du chapitre suivant - 1 (ou ${totalPages} pour le dernier chapitre).
3. Si la table des matières utilise une numérotation imprimée décalée par rapport aux pages PDF, ajuste \`pageDebut\` et \`pageFin\` pour qu'ils correspondent aux vraies pages du fichier PDF.`;

  const res = await generateWithRetry(ai, {
    model,
    contents: [
      {
        role: 'user',
        parts: [
          { inlineData: { mimeType: 'application/pdf', data: base64 } },
          { text: prompt }
        ]
      }
    ],
    config: {
      responseMimeType: 'application/json',
      responseSchema: SOMMAIRE_SCHEMA,
      temperature: 0.1
    }
  });

  const parsed = JSON.parse(res.text || '{}');
  return {
    pdf: entry.file,
    label: entry.label,
    totalPages,
    niveau: parsed.niveau || entry.niveau,
    matiere: parsed.matiere || entry.matiere,
    serie: parsed.serie || 'Tronc Commun',
    chapitres: (parsed.chapitres || []).map((c) => ({
      pdf: entry.file,
      niveau: c.niveau || parsed.niveau || entry.niveau,
      matiere: parsed.matiere || entry.matiere,
      serie: parsed.serie || 'Tronc Commun',
      numero: Number(c.numero),
      partie: c.partie || '',
      titre: String(c.titre || '').trim(),
      pageDebut: Math.max(1, Math.min(totalPages, Number(c.pageDebut) || 1)),
      pageFin: Math.max(1, Math.min(totalPages, Number(c.pageFin) || totalPages))
    }))
  };
}

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY manquante dans .env');
  }

  const onlyIdx = process.argv.indexOf('--only');
  const onlyFile = onlyIdx !== -1 ? process.argv[onlyIdx + 1] : '';

  const manifestPath = path.join(PDF_DIR, 'manifest.json');
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf-8'));
  const validPdfs = manifest.filter((m) => m.valid && (!onlyFile || m.name === onlyFile));

  if (validPdfs.length === 0) {
    console.error('Aucun PDF valide trouvé dans scripts/pdfs/manifest.json. Lance d’abord node scripts/download-pdfs.mjs');
    process.exit(1);
  }

  const ai = new GoogleGenAI({ apiKey });
  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

  const documents = [];
  const allChapitres = [];

  console.log(`=== DaradjiSN · Génération automatique de scripts/sommaire.json (${validPdfs.length} PDF) ===\n`);

  for (let i = 0; i < validPdfs.length; i += 1) {
    const entry = validPdfs[i];
    console.log(`[${i + 1}/${validPdfs.length}] Lecture du sommaire : ${entry.name} (${entry.sizeKb} Ko)...`);
    try {
      const docInfo = await analyzePdfToc(ai, model, entry);
      documents.push(docInfo);
      allChapitres.push(...docInfo.chapitres);
      console.log(`   -> ${docInfo.chapitres.length} chapitre(s) détecté(s) sur ${docInfo.totalPages} pages.`);
    } catch (err) {
      console.error(`   -> ERREUR sur ${entry.name} : ${err.message || err}`);
    }
  }

  const outPath = path.join(__dirname, 'sommaire.json');
  let mergedDocs = documents;
  let mergedChapitres = allChapitres;
  if (onlyFile) {
    try {
      const prev = JSON.parse(await fs.readFile(outPath, 'utf-8'));
      const newPdfPaths = new Set(documents.map((d) => d.pdf));
      mergedDocs = [...(prev.documents || []).filter((d) => !newPdfPaths.has(d.pdf)), ...documents];
      mergedChapitres = [...(prev.chapitres || []).filter((c) => !newPdfPaths.has(c.pdf)), ...allChapitres];
    } catch {
      // pas de sommaire précédent
    }
  }

  const sommaire = {
    generatedAt: new Date().toISOString(),
    documentsCount: mergedDocs.length,
    chapitresCount: mergedChapitres.length,
    documents: mergedDocs,
    chapitres: mergedChapitres
  };

  await fs.writeFile(outPath, JSON.stringify(sommaire, null, 2), 'utf-8');
  console.log(`\n[OK] scripts/sommaire.json mis à jour : ${mergedChapitres.length} chapitres répertoriés (${mergedDocs.length} PDF).`);
}

main().catch((err) => {
  console.error('[ERREUR FATALE]', err.message || err);
  process.exit(1);
});
