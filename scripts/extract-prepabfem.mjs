#!/usr/bin/env node
/**
 * Extracteur déterministe (0 appel LLM) des épreuves officielles BFEM
 * depuis PrépaBFEM (SENPROF · MEN Sénégal — Licence CC BY-SA 4.0).
 *
 * Lit `scripts/prepabfem-catalog.json`, parcourt la chaîne de pages Scenari
 * (`_2.html` -> `_4.html` -> ...), convertit MathJax en KaTeX propre,
 * extrait énoncés, images/schémas et corrigés officiels, puis écrit
 * `src/data/annales/bfem/bfem-prepabfem-officiel.js`.
 *
 * Usage :
 *   node scripts/extract-prepabfem.mjs --years 2023
 *   node scripts/extract-prepabfem.mjs --years 2023,2022,2021,2020
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CATALOG_PATH = path.join(__dirname, 'prepabfem-catalog.json');
const OUT_PATH = path.resolve(__dirname, '..', 'src', 'data', 'annales', 'bfem', 'bfem-prepabfem-officiel.js');
const BASE_ACTIVITIES = 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/activities/';
const UA = 'Mozilla/5.0 (compatible; DarajiPrepabfemExtractor/1.0)';
const DELAY_MS = 120;

const args = process.argv.slice(2);
const yearsIdx = args.indexOf('--years');
const TARGET_YEARS = new Set(
  (yearsIdx >= 0 && args[yearsIdx + 1] ? args[yearsIdx + 1] : '2023,2022,2021,2020')
    .split(',')
    .map((s) => Number(s.trim()))
    .filter(Boolean)
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SUBJECT_META = {
  maths: { subjectId: 'maths', subjectSlug: 'maths', subjectLabel: 'Mathématiques', typeEpreuve: 'sciences', durationMinutes: 120, durationLabel: '2 h 00', coefficient: 3 },
  'physique-chimie': { subjectId: 'physique-chimie', subjectSlug: 'physique-chimie', subjectLabel: 'Physique-Chimie', typeEpreuve: 'sciences', durationMinutes: 90, durationLabel: '1 h 30', coefficient: 2 },
  svt: { subjectId: 'svt', subjectSlug: 'svt', subjectLabel: 'SVT', typeEpreuve: 'svt', durationMinutes: 90, durationLabel: '1 h 30', coefficient: 2 },
  anglais: { subjectId: 'anglais', subjectSlug: 'anglais', subjectLabel: 'Anglais', typeEpreuve: 'langues', durationMinutes: 120, durationLabel: '2 h 00', coefficient: 2 },
  francais: { subjectId: 'francais', subjectSlug: 'francais', subjectLabel: 'Français', typeEpreuve: 'lettres_sh', durationMinutes: 120, durationLabel: '2 h 00', coefficient: 2 }
};

function decodeEntities(s) {
  return String(s || '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&apos;|&#0?39;/g, '’')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

/** Supprime une macro LaTeX prenant N arguments entre accolades en gardant l'argument `keepArg` (0-indexé, ou -1 pour tout supprimer). */
function unwrapMacro(str, macroName, argCount, keepArg) {
  const token = `\\${macroName}`;
  let out = '';
  let i = 0;
  while (i < str.length) {
    const idx = str.indexOf(token, i);
    if (idx === -1) {
      out += str.slice(i);
      break;
    }
    const afterName = idx + token.length;
    if (/[a-zA-Z]/.test(str[afterName] || '')) {
      out += str.slice(i, afterName);
      i = afterName;
      continue;
    }
    out += str.slice(i, idx);
    let pos = afterName;
    const argsFound = [];
    let ok = true;
    for (let a = 0; a < argCount; a += 1) {
      while (pos < str.length && /\s/.test(str[pos])) pos += 1;
      if (str[pos] !== '{') {
        ok = false;
        break;
      }
      let depth = 0;
      const start = pos + 1;
      while (pos < str.length) {
        if (str[pos] === '{') depth += 1;
        else if (str[pos] === '}') {
          depth -= 1;
          if (depth === 0) {
            argsFound.push(str.slice(start, pos));
            pos += 1;
            break;
          }
        }
        pos += 1;
      }
    }
    if (!ok || argsFound.length !== argCount) {
      // Macro sans accolade (ex. \Large seul) -> on la supprime simplement
      i = afterName;
    } else {
      if (keepArg >= 0 && keepArg < argsFound.length) {
        out += argsFound[keepArg];
      }
      i = pos;
    }
  }
  return out;
}

/** Nettoie une expression MathJax Scenari : texte pur si décoratif, ou `$...$` KaTeX propre si mathématique. */
function cleanMathJaxExpr(raw) {
  let s = decodeEntities(raw).trim();
  if (!s) return '';

  // Plusieurs passes pour dérouler les macros de mise en forme imbriquées
  for (let p = 0; p < 5; p += 1) {
    const prev = s;
    s = unwrapMacro(s, 'hspace', 1, -1);
    s = unwrapMacro(s, 'vspace', 1, -1);
    s = unwrapMacro(s, 'textcolor', 2, 1);
    s = unwrapMacro(s, 'color', 1, -1);
    s = unwrapMacro(s, 'Large', 1, 0);
    s = unwrapMacro(s, 'large', 1, 0);
    s = unwrapMacro(s, 'normalsize', 1, 0);
    s = unwrapMacro(s, 'small', 1, 0);
    s = unwrapMacro(s, 'scriptsize', 1, 0);
    s = unwrapMacro(s, 'tiny', 1, 0);
    s = unwrapMacro(s, 'huge', 1, 0);
    s = unwrapMacro(s, 'Huge', 1, 0);
    s = unwrapMacro(s, 'underline', 1, 0);
    s = unwrapMacro(s, 'textbf', 1, 0);
    s = unwrapMacro(s, 'textit', 1, 0);
    s = unwrapMacro(s, 'textrm', 1, 0);
    s = unwrapMacro(s, 'text', 1, 0);
    s = unwrapMacro(s, 'mathrm', 1, 0);
    if (s === prev) break;
  }

  // Supprimer les symboles purement décoratifs Scenari et les sauts de ligne LaTeX parasites
  s = s
    .replace(/\\(?:Large|large|normalsize|small|scriptsize|tiny|huge|Huge|bf|it|rm)(?![a-zA-Z])/g, '')
    .replace(/\\;|\\,|\\:|\\quad|\\qquad/g, ' ')
    .replace(/\\\\/g, ' ')
    .replace(/[♠♣♥✿❀◉✚⓵⓶⓷⓸⓹⓺⓻⓼⓽⓾◀▶▲◁◆◇●○★☆]/g, '')
    .replace(/[\u{E0000}-\u{E01FF}]/gu, '') // variation selectors / tags Unicode invisibles
    .replace(/⫽/g, '\\parallel ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!s) return '';

  // Déterminer si c'est une vraie formule mathématique/chimique ou juste de la prose mise en couleur
  const hasRealMath = /\\(?:frac|dfrac|sqrt|vec|overrightarrow|widehat|overline|times|div|cdot|pm|le|ge|leq|geq|neq|approx|equiv|parallel|perp|rightarrow|longrightarrow|to(?![a-zA-Z])|pi(?![a-zA-Z])|alpha|beta|gamma|Delta|Omega|rho|theta|sin|cos|tan|sum|int|mathbb)|[_^]/.test(s);
  const looksLikeFrenchProse = /[àâéèêëîïôùûüçÀÂÉÈÊËÎÏÔÙÛÜÇ]{1,}|(?:\b(?:dans|pour|avec|entre|chez|sous|sur|une|des|les|est|sont|qui|que|dont|mais|vous|nous|exercice|consigne|question|sujet|theme|plan|calculons|montrons|determinons|ecrivons|encadrons|repondons|completons|the|and|that|with|from|according|paragraph|choose|option)\b)/i.test(s);

  // Si c'est de la prose française/anglaise sans vraie commande mathématique, retourner en texte clair
  if (looksLikeFrenchProse && !hasRealMath) {
    return s.replace(/[{}]/g, '').replace(/\$/g, '').replace(/\s+/g, ' ').trim();
  }

  // Si pas de vraie commande mathématique et pas d'opérateur = < >
  if (!hasRealMath && !/[=<>≤≥≠×÷±√]/.test(s)) {
    return s.replace(/[{}]/g, '').replace(/\$/g, '').replace(/\s+/g, ' ').trim();
  }

  // Sinon : nettoyer en KaTeX valide
  let tex = s
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/°/g, '^\\circ')
    .replace(/π/g, '\\pi ')
    .replace(/×/g, '\\times ')
    .replace(/≤/g, '\\le ')
    .replace(/≥/g, '\\ge ')
    .replace(/≠/g, '\\neq ')
    .replace(/±/g, '\\pm ')
    .replace(/→/g, '\\to ')
    .replace(/\$/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Équilibrer les accolades si Scenari en a laissé une orpheline
  let depth = 0;
  let balanced = '';
  for (const ch of tex) {
    if (ch === '{') { depth += 1; balanced += ch; }
    else if (ch === '}') { if (depth > 0) { depth -= 1; balanced += ch; } }
    else balanced += ch;
  }
  while (depth > 0) { balanced += '}'; depth -= 1; }

  // Si la chaîne contient encore beaucoup de mots français (ex: "Encadrons le réel x à 10^{-2} près"), garder en texte + formules simples
  const wordCount = (balanced.match(/[A-Za-zÀ-ÿ]{4,}/g) || []).filter(w => !/^(?:frac|sqrt|times|cdot|mathrm|text|parallel|perp|circ|approx|equiv|longrightarrow|rightarrow)$/.test(w)).length;
  if (wordCount >= 3 && !/\\frac|\\sqrt/.test(balanced)) {
    return balanced
      .replace(/\\parallel\s*/g, '// ')
      .replace(/\\times\s*/g, '× ')
      .replace(/\\to\s*/g, '→ ')
      .replace(/\\le\s*/g, '≤ ')
      .replace(/\\ge\s*/g, '≥ ')
      .replace(/\\neq\s*/g, '≠ ')
      .replace(/([A-Za-z0-9])\^\{([^}]+)\}/g, (_, a, b) => `$${a}^{${b}}$`)
      .replace(/([A-Za-z0-9])_\{([^}]+)\}/g, (_, a, b) => `$${a}_{${b}}$`)
      .replace(/([A-Za-z0-9])_([0-9a-zA-Z])/g, (_, a, b) => `$${a}_${b}$`)
      .replace(/[{}]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  return `$${balanced}$`;
}

/** Convertit un fragment HTML Scenari en texte propre (mode='statement' masque les gapAnswer, mode='solution' les révèle). */
function htmlFragmentToText(fragment, mode = 'statement') {
  let h = String(fragment || '');
  // Retirer scripts, styles, et attributs aria-label redondants
  h = h
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/aria-label="[^"]*"/gi, '');

  // Traiter les zones à trous Scenari (<span class="gap_tl ...">...<span class="gapAnswer"><span>REP</span></span></span>)
  h = h.replace(
    /<span[^>]*class="[^"]*gap_tl[^"]*"[^>]*>([\s\S]*?)<span[^>]*class="[^"]*gapAnswer[^"]*"[^>]*>([\s\S]*?)<\/span>\s*<\/span>/gi,
    (_, _inputPart, ansHtml) => {
      if (mode === 'solution') {
        const ans = ansHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        return ans ? ` **${decodeEntities(ans)}** ` : ' ';
      }
      return ' ……… ';
    }
  );

  // Supprimer les <select>...</select> orphelins éventuels
  h = h.replace(/<select[\s\S]*?<\/select>/gi, mode === 'solution' ? '' : ' ……… ');

  // Convertir les délimiteurs MathJax \( ... \) et \[ ... \]
  h = h.replace(/\\\[([\s\S]*?)\\\]/g, (_, expr) => {
    const c = cleanMathJaxExpr(expr);
    return c ? ` ${c} ` : '';
  });
  h = h.replace(/\\\(([\s\S]*?)\\\)/g, (_, expr) => {
    const c = cleanMathJaxExpr(expr);
    return c ? ` ${c} ` : '';
  });

  // Convertir les tableaux simples en lignes lisibles
  h = h
    .replace(/<\/tr>/gi, '\n')
    .replace(/<\/t[dh]>/gi, ' | ')
    .replace(/<\/p>|<\/div>|<\/li>|<br\s*\/?>/gi, '\n');

  // Supprimer toutes les balises HTML restantes
  h = decodeEntities(h.replace(/<[^>]+>/g, ' '));

  // Nettoyage des parasites d'interface Scenari
  const lines = h
    .split('\n')
    .map((l) =>
      l
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/^Consigne\s*:?\s+/i, '')
        .replace(/(?:\$?\s*\\frac\{\d+\}\{\d+\}\s*\$?|\b\d+\s*\/\s*\d+)\s*(?:précédent|suivant)(?:\s+(?:précédent|suivant))*\s*$/gi, '')
        .replace(/\bprécédent\s+suivant\b/gi, '')
        .replace(/\|\s*$/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    )
    .map((l) => {
      // Garantir un nombre pair de délimiteurs $ sur chaque ligne (évite tout $ isolé issu d'une monnaie ou coquille Scenari)
      const count = (l.replace(/\$\$/g, '').match(/\$/g) || []).length;
      return count % 2 === 0 ? l : l.replace(/\$/g, '');
    })
    .filter((l) => {
      if (!l) return false;
      if (/^(?:Consigne\s*:?|précédent|suivant|précédent\s+suivant|Validez votre évaluation|Consulter les solutions|Sélectionnez la couleur de votre marqueur|\d+\s*\/\s*\d+|\$?\\frac\{\d+\}\{\d+\}\$?)$/i.test(l)) return false;
      if (/^Vous avez fini l['’]évaluation/i.test(l)) return false;
      return true;
    });

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

async function fetchActivityPages(prefix) {
  const pages = [];
  let cur = `${prefix}_2.html`;
  const visited = new Set();
  while (cur && !visited.has(cur)) {
    visited.add(cur);
    const url = `${BASE_ACTIVITIES}${cur}`;
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) break;
    const html = await res.text();
    const cleanNoScript = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
    const mainStart = cleanNoScript.indexOf('<main');
    const mainEnd = cleanNoScript.indexOf('</main>', mainStart);
    const mainHtml = mainStart >= 0 && mainEnd > mainStart ? cleanNoScript.slice(mainStart, mainEnd) : cleanNoScript;

    const isEndPage = /Vous avez fini l['’]évaluation/i.test(mainHtml);
    const forms = [...mainHtml.matchAll(/<form[\s\S]*?<\/form>/gi)].map((m) => m[0]);

    if (!isEndPage && (forms.length > 0 || mainHtml.length > 1500)) {
      const imgs = [...new Set([...mainHtml.matchAll(/<img[^>]+src="([^"]+)"/gi)].map((m) => m[1]))]
        .filter((s) => !/skin\/|play\.png|B-(?:Maths|SP|SVT|Anglais|Dissertation|TSQ|Dictee|excellent|tres_bien|bien|assez_bien|passable|insuffisant|tres_insuffisant|faible|mediocre)\./i.test(s))
        .map((s) => new URL(s, url).href);

      pages.push({ pageFile: cur, url, mainHtml, forms, imgs });
    }

    const allRefs = [...new Set([...html.matchAll(/href="(B_[A-Za-z0-9_]+\.html)"/gi)].map((m) => m[1]))];
    const nextHref = allRefs.find((h) => h !== cur && !/_1\.html$|_3\.html$/.test(h) && !visited.has(h));
    cur = nextHref || null;
    await sleep(DELAY_MS);
  }
  return pages;
}

function buildAnnaleFromPages(entry, pages) {
  const meta = SUBJECT_META[entry.matiere];
  const codeSuffix = entry.matiere === 'francais' ? `-${entry.codeEpreuve.toLowerCase()}` : '';
  const id = `bfem-officiel-${entry.matiere}${codeSuffix}-${entry.annee}`;

  const exercises = [];
  let totalImages = 0;

  pages.forEach((pg, idx) => {
    // Séparer l'énoncé (hors forms) et les formulaires (solutions avec gapAnswer)
    const statementHtml = pg.mainHtml.replace(/<form[\s\S]*?<\/form>/gi, '\n');
    const statementText = htmlFragmentToText(statementHtml, 'statement');

    const solutionBlocks = pg.forms
      .map((f) => htmlFragmentToText(f, 'solution'))
      .filter((t) => t && t.length > 2);

    const questionBlocks = pg.forms
      .map((f) => htmlFragmentToText(f, 'statement'))
      .filter((t) => t && t.length > 2);

    // Si l'énoncé hors-form est très court (ex. Anglais / TSQ / Dictée où les questions sont dans le form), inclure questionBlocks
    const introParts = [];
    if (statementText) introParts.push(statementText);

    const questions = [];
    if (questionBlocks.length && (statementText.length < 200 || entry.matiere === 'anglais' || entry.codeEpreuve === 'TSQ' || entry.codeEpreuve === 'Orth')) {
      questionBlocks.forEach((qb, qi) => {
        questions.push({ num: `${qi + 1}.`, text: qb });
      });
    } else if (statementText) {
      questions.push({ num: '', text: statementText });
    }

    const inkItems = solutionBlocks.map((sb, si) => ({
      ref: solutionBlocks.length > 1 ? `${si + 1}.` : '',
      body: sb
    }));

    const images = pg.imgs.map((src, ii) => ({
      src,
      alt: `Schéma officiel ${meta.subjectLabel} BFEM ${entry.annee} — Partie ${idx + 1} (${ii + 1})`
    }));
    totalImages += images.length;

    const exTitle = pages.length > 1 ? `Partie ${idx + 1} — ${entry.titre.split('—')[0].trim()}` : entry.titre;

    exercises.push({
      id: `${id}-p${idx + 1}`,
      title: exTitle,
      pointsLabel: '',
      introBlock: introParts.length && questions[0]?.text !== statementText ? introParts.join('\n\n') : '',
      ...(images.length ? { images } : {}),
      parts: [
        {
          title: '',
          questions: questions.length ? questions : [{ num: '', text: 'Voir l’énoncé et le corrigé officiel ci-dessous.' }]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé officiel (PrépaBFEM · SENPROF)',
          items: inkItems.length ? inkItems : [{ body: statementText || 'Corrigé intégré à l’activité source.' }]
        }
      ]
    });
  });

  return {
    paper: {
      id,
      exam: 'BFEM',
      classId: '3eme',
      subjectId: meta.subjectId,
      subjectSlug: meta.subjectSlug,
      subjectLabel: meta.subjectLabel,
      typeEpreuve: meta.typeEpreuve,
      series: '3ème · Collège',
      year: entry.annee,
      sessionLabel: 'Session normale · BFEM',
      statusLabel: 'Sujet officiel PrépaBFEM · Corrigé SENPROF',
      title: `${entry.titre} (PrépaBFEM · SENPROF)`,
      durationMinutes: meta.durationMinutes,
      durationLabel: meta.durationLabel,
      coefficient: meta.coefficient,
      totalPoints: 20,
      isFree: true,
      sourceLabel: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
      sourceNotice: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
      sourceUrl: entry.url,
      description: `Épreuve officielle BFEM ${entry.annee} (${meta.subjectLabel}) extraite de PrépaBFEM · SENPROF (MEN Sénégal, licence CC BY-SA 4.0) avec corrigé officiel.`,
      exercises
    },
    totalImages
  };
}

async function main() {
  const catalog = JSON.parse(await fs.readFile(CATALOG_PATH, 'utf8'));
  const selected = catalog.filter((e) => TARGET_YEARS.has(Number(e.annee)));
  console.log(`Extraction PrépaBFEM pour années [${[...TARGET_YEARS].join(', ')}] : ${selected.length} épreuves...`);

  const papers = [];
  let grandTotalImages = 0;
  let emptySolutions = 0;

  for (const entry of selected) {
    const prefix = `B_${entry.codeEpreuve}_${entry.annee}`;
    const pages = await fetchActivityPages(prefix);
    const { paper, totalImages } = buildAnnaleFromPages(entry, pages);
    grandTotalImages += totalImages;
    const solCount = paper.exercises.reduce((a, ex) => a + (ex.inkSolution?.[0]?.items?.length || 0), 0);
    if (solCount === 0) emptySolutions += 1;
    papers.push(paper);
    console.log(`  OK ${paper.id} : ${pages.length} page(s), ${paper.exercises.length} partie(s), ${solCount} bloc(s) corrigé, ${totalImages} image(s)`);
  }

  const outContent = `/**
 * Annales officielles du BFEM (3ème · Sénégal) extraites de PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0).
 * Généré de manière déterministe (0 appel LLM) par \`node scripts/extract-prepabfem.mjs\`.
 */
export const BFEM_PREPABFEM_OFFICIEL = ${JSON.stringify(papers, null, 2)};
`;
  await fs.writeFile(OUT_PATH, outContent, 'utf8');
  console.log(`\nÉcrit : ${path.relative(process.cwd(), OUT_PATH)} (${papers.length} épreuves, ${grandTotalImages} images/schémas, ${emptySolutions} sans corrigé).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
