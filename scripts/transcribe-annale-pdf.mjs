#!/usr/bin/env node
/**
 * Transcrit un sujet de Bac officiel (PDF) et son corrigé officiel (PDF) en exercices structurés
 * (format de src/data/annales/bac/*.js : title, points, intro, questions[{text, bareme}],
 * solutionSteps[], finalResult). Un seul appel Gemini par sujet (les deux PDF en entrée).
 *
 * Écrit un JSON de revue dans --out : rien n'est ajouté au dépôt. À relire avant tout rattachement.
 *
 * Usage :
 *   node scripts/transcribe-annale-pdf.mjs --sujet sujet.pdf [--corrige corrige.pdf] --out sortie.json \
 *        --label "Mathématiques S1-S3 2023"
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
dotenv.config({ path: path.join(ROOT, '.env') });
dotenv.config({ path: path.join(ROOT, '.env.local'), override: true });

const flag = (name) => {
  const i = process.argv.indexOf(name);
  return i === -1 ? '' : process.argv[i + 1] || '';
};

const SCHEMA = {
  type: Type.OBJECT,
  properties: {
    exercices: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'Ex. « Exercice 1 : Nombres complexes »' },
          points: { type: Type.NUMBER },
          intro: { type: Type.STRING, description: 'Énoncé commun (données, contexte), sans les questions' },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                text: { type: Type.STRING, description: 'UNE seule (sous-)question, avec son numéro : « 1. a. », « b. »…' },
                bareme: { type: Type.STRING },
                correction: {
                  type: Type.STRING,
                  description: 'Corrigé officiel COMPLET de cette sous-question : tous les calculs, tableaux (en Markdown), justifications et valeurs, tels que dans le PDF du corrigé'
                }
              },
              required: ['text']
            }
          },
          finalResult: { type: Type.STRING }
        },
        required: ['title', 'points', 'intro', 'questions']
      }
    },
    elementsNonTranscrits: {
      type: Type.ARRAY,
      description: 'Figures, courbes, schémas ou tableaux du PDF qui ne peuvent pas être recopiés en texte',
      items: { type: Type.STRING }
    }
  },
  required: ['exercices', 'elementsNonTranscrits']
};

const PROMPT = (label) => `Tu transcris l'épreuve officielle du Baccalauréat sénégalais « ${label} » en données structurées pour une application scolaire.

Pièces jointes : d'abord le SUJET officiel, puis (si présent) son CORRIGÉ officiel.

Règles strictes :
- Recopie fidèlement, sans reformuler, sans résoudre toi-même, sans rien inventer. Le corrigé vient du PDF officiel.
- Une entrée par exercice ou problème du sujet, dans l'ordre. « points » = barème de l'exercice indiqué dans le sujet. « intro » = l'énoncé commun (données, contexte, documents), sans les questions.
- « questions » : UNE ENTRÉE PAR SOUS-QUESTION (« 1. a. », « 1. b. », « 2. a. »…), jamais deux sous-questions dans la même entrée. Chaque « text » commence par son numéro. « bareme » = barème indiqué (« 0,5 pt »).
- « correction » de chaque sous-question : le corrigé officiel COMPLET de cette sous-question. Il est INTERDIT de résumer ou de remplacer un calcul, un tableau ou une valeur par une phrase du type « on trouve », « avec leurs probabilités respectives », « etc. ». Recopie toutes les étapes, tous les tableaux (en Markdown), toutes les valeurs numériques et toutes les justifications du corrigé officiel. S'il y a un barème détaillé dans le corrigé, ignore-le. Sans corrigé joint : chaîne vide.
- « finalResult » : récapitulatif des réponses finales de l'exercice, complet (jamais « etc. »).
- FORMULES : TOUTE expression mathématique, physique ou chimique est en LaTeX entre $ ... $, y compris les nombres avec unités et les formules chimiques, dans l'énoncé comme dans les corrections (ex. $a = 1001_2$, $\\frac{1}{4} - i\\frac{\\sqrt{3}}{4}$, $x^2 + \\frac{4}{3}y^2 = 16$, $\\text{H}_2\\text{O}$). Aucune commande LaTeX (\\frac, \\sqrt, ^, _) en dehors de $ ... $. N'écris jamais le symbole du dollar pour une devise.
- Figures, courbes, schémas, tableaux de valeurs qui ne se recopient pas en texte : ne les invente pas ; écris dans l'énoncé « (voir figure du sujet officiel) » et liste-les dans « elementsNonTranscrits ». Les tableaux de valeurs qui se recopient SE RECOPIENT en Markdown.
Français correct avec tous les accents. Aucun emoji.`;

async function pdfPart(file) {
  const data = await fs.readFile(file);
  return { inlineData: { mimeType: 'application/pdf', data: data.toString('base64') } };
}

/** Le modèle écrit parfois « \\n » (deux caractères) au lieu d'un retour à la ligne : corrigé hors des formules. */
export function fixLiteralNewlines(text) {
  return String(text ?? '')
    .split(/(\$[^$]*\$)/)
    .map((part, i) => (i % 2 === 1 ? part : part.replace(/\\n/g, '\n')))
    .join('');
}

export function cleanTranscription(json) {
  const walk = (v) => (typeof v === 'string' ? fixLiteralNewlines(v) : Array.isArray(v) ? v.map(walk) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)])) : v);
  return walk(json);
}

/** Contrôles automatiques : défauts connus des transcriptions (à relire quand même). */
function report(json) {
  let corr = 0, short = 0, bareLatex = 0, etc = 0, empty = 0;
  const texts = (e) => [e.intro, ...(e.questions || []).flatMap((q) => [q.text, q.correction])];
  for (const e of json.exercices || []) {
    for (const q of e.questions || []) {
      const c = q.correction || '';
      if (!c) empty++;
      else {
        corr++;
        if (c.length < 60) short++;
      }
    }
    if (/etc\.?\s*$|…/.test(e.finalResult || '')) etc++;
    for (const t of texts(e)) {
      if (/\\[a-zA-Z]+|\^\{|_\{/.test(String(t || '').replace(/\$[^$]*\$/g, ''))) bareLatex++;
    }
  }
  console.log(`  contrôles : ${corr} corrections (${short} < 60 car., ${empty} vides), LaTeX hors $ : ${bareLatex}, finalResult en « etc. » : ${etc}`);
}

/** 503 / 429 « forte demande » : temporaires. 4 tentatives espacées, pas davantage (le quota est compté). */
async function generateWithRetry(ai, params, maxRetries = 4) {
  for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
    try {
      return await ai.models.generateContent(params);
    } catch (err) {
      const msg = String(err?.message || err);
      const transient = /503|429|UNAVAILABLE|RESOURCE_EXHAUSTED|fetch failed/.test(msg);
      if (!transient || attempt === maxRetries) throw err;
      const waitMs = attempt * 30000;
      console.log(`  API occupée (${attempt}/${maxRetries}), nouvelle tentative dans ${waitMs / 1000} s...`);
      await new Promise((r) => setTimeout(r, waitMs));
    }
  }
}

async function main() {
  const sujet = flag('--sujet');
  const corrige = flag('--corrige');
  const out = flag('--out');
  const label = flag('--label') || 'Épreuve';
  if (!sujet || !out) {
    console.error('Usage : node scripts/transcribe-annale-pdf.mjs --sujet s.pdf [--corrige c.pdf] --out r.json --label "..."');
    process.exit(1);
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY manquante (.env)');
  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const ai = new GoogleGenAI({ apiKey });

  const parts = [{ text: PROMPT(label) }, { text: 'SUJET OFFICIEL :' }, await pdfPart(sujet)];
  if (corrige) parts.push({ text: 'CORRIGÉ OFFICIEL :' }, await pdfPart(corrige));

  console.log(`Appel Gemini (${model}) : ${label}`);
  const t0 = Date.now();
  const res = await generateWithRetry(ai, {
    model,
    contents: [{ role: 'user', parts }],
    config: { responseMimeType: 'application/json', responseSchema: SCHEMA, temperature: 0.1, maxOutputTokens: 32768 }
  });
  const json = cleanTranscription(JSON.parse(res.text || '{}'));
  await fs.writeFile(out, JSON.stringify(json, null, 2));
  report(json);
  console.log(
    `OK en ${Math.round((Date.now() - t0) / 1000)} s : ${json.exercices?.length || 0} exercices, ` +
      `${(json.exercices || []).reduce((n, e) => n + (e.questions?.length || 0), 0)} questions, ` +
      `${(json.exercices || []).reduce((n, e) => n + (e.questions || []).filter((q) => q.correction).length, 0)} corrections -> ${out}`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error('Échec :', err?.message || err);
    process.exit(1);
  });
}
