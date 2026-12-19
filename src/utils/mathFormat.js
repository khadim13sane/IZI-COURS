/**
 * Formateur mathématique hybride (KaTeX si disponible + moteur hors-ligne Daraji).
 * Gère les fractions empilées, radicaux SVG extensibles, intégrales, limites,
 * vecteurs, lettres grecques et formules sur lignes séparées sans coupure.
 */

import { escapeHtml } from './dom.js';

function tryRenderKatex(latex, displayMode = false) {
  if (typeof window !== 'undefined' && window.katex?.renderToString) {
    try {
      return window.katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        strict: false
      });
    } catch {
      return null;
    }
  }
  return null;
}

function findMatchingBrace(str, openIndex) {
  let depth = 0;
  for (let i = openIndex; i < str.length; i += 1) {
    if (str[i] === '{') depth += 1;
    else if (str[i] === '}') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function stripTagsForAria(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function replaceLatexCommand(input, cmd, renderFn) {
  let out = '';
  let i = 0;
  const token = `\\${cmd}{`;
  while (i < input.length) {
    const idx = input.indexOf(token, i);
    if (idx === -1) {
      out += input.slice(i);
      break;
    }
    out += input.slice(i, idx);
    const firstOpen = idx + token.length - 1;
    const firstClose = findMatchingBrace(input, firstOpen);
    if (firstClose === -1) {
      out += input.slice(idx);
      break;
    }
    const arg1 = input.slice(firstOpen + 1, firstClose);
    if (cmd === 'frac') {
      let secondStart = firstClose + 1;
      while (secondStart < input.length && input[secondStart] === ' ') secondStart += 1;
      if (input[secondStart] === '{') {
        const secondClose = findMatchingBrace(input, secondStart);
        if (secondClose !== -1) {
          const arg2 = input.slice(secondStart + 1, secondClose);
          out += renderFn(arg1, arg2);
          i = secondClose + 1;
          continue;
        }
      }
      out += input.slice(idx, firstClose + 1);
      i = firstClose + 1;
    } else {
      out += renderFn(arg1);
      i = firstClose + 1;
    }
  }
  return out;
}

const SQRT_SVG =
  '<svg class="math-sqrt-svg" viewBox="0 0 14 24" preserveAspectRatio="none" aria-hidden="true">' +
  '<path d="M 1 13.5 L 4 11.5 L 7.5 22 L 13.8 1.2" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>' +
  '</svg>';

function renderSqrtHtml(innerHtml, ariaText) {
  return `<span class="math-sqrt" role="math" aria-label="${escapeHtml(ariaText)}">${SQRT_SVG}<span class="math-sqrt-radicand">${innerHtml}</span></span>`;
}

function renderIntegralLimits(raw) {
  // Gère \int_{a}^{b} ou \int_a^b (avec accolades éventuelles sur la borne supérieure/inférieure)
  let out = '';
  let i = 0;
  while (i < raw.length) {
    const idx = raw.indexOf('\\int', i);
    if (idx === -1) {
      out += raw.slice(i);
      break;
    }
    out += raw.slice(i, idx);
    let pos = idx + 4;
    let lower = '';
    let upper = '';

    const readBound = () => {
      while (pos < raw.length && raw[pos] === ' ') pos += 1;
      if (raw[pos] === '{') {
        const end = findMatchingBrace(raw, pos);
        if (end !== -1) {
          const val = raw.slice(pos + 1, end);
          pos = end + 1;
          return val;
        }
      }
      if (pos < raw.length) {
        const ch = raw[pos];
        pos += 1;
        return ch;
      }
      return '';
    };

    for (let k = 0; k < 2; k += 1) {
      while (pos < raw.length && raw[pos] === ' ') pos += 1;
      if (raw[pos] === '_') {
        pos += 1;
        lower = readBound();
      } else if (raw[pos] === '^') {
        pos += 1;
        upper = readBound();
      } else {
        break;
      }
    }

    if (lower || upper) {
      const lowerHtml = lower ? replaceLatexCommandsRecursive(lower) : '';
      const upperHtml = upper ? replaceLatexCommandsRecursive(upper) : '';
      out += `<span class="math-int"><span class="math-int-sign" aria-hidden="true">&int;</span><span class="math-int-limits"><span class="math-int-upper">${upperHtml}</span><span class="math-int-lower">${lowerHtml}</span></span></span>`;
    } else {
      out += '<span class="math-int-sign" aria-hidden="true">&int;</span>';
    }
    i = pos;
  }
  return out;
}

function replaceLatexCommandsRecursive(escaped) {
  let res = escaped.replace(/\\[dt]frac/g, '\\frac');

  // Intégrales avec bornes (\int_0^1, \int_0^{\frac{\pi}{2}})
  res = renderIntegralLimits(res);

  // Limites empilées (\lim_{n \to +\infty})
  res = replaceLatexCommand(res, 'lim_', (sub) => {
    const innerSub = replaceLatexCommandsRecursive(sub);
    return `<span class="math-lim"><span class="math-lim-word">lim</span><span class="math-lim-sub">${innerSub}</span></span>`;
  });

  // Accents et décorations mathématiques
  res = replaceLatexCommand(res, 'overrightarrow', (arg) => `<span class="math-vec">${replaceLatexCommandsRecursive(arg)}</span>`);
  res = replaceLatexCommand(res, 'vec', (arg) => `<span class="math-vec">${replaceLatexCommandsRecursive(arg)}</span>`);
  res = replaceLatexCommand(res, 'widehat', (arg) => `<span class="math-hat">${replaceLatexCommandsRecursive(arg)}</span>`);
  res = replaceLatexCommand(res, 'overline', (arg) => `<span class="math-overline">${replaceLatexCommandsRecursive(arg)}</span>`);
  res = replaceLatexCommand(res, 'mathcal', (arg) => `<span class="math-cal">${arg}</span>`);
  res = replaceLatexCommand(res, 'mathbb', (arg) => {
    const map = { R: 'ℝ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', C: 'ℂ' };
    return `<span class="math-bb">${map[arg] || arg}</span>`;
  });
  res = replaceLatexCommand(res, 'text', (arg) => `<span class="math-text">${arg}</span>`);
  res = replaceLatexCommand(res, 'mathrm', (arg) => `<span class="math-text">${replaceLatexCommandsRecursive(arg)}</span>`);
  res = replaceLatexCommand(res, 'textrm', (arg) => `<span class="math-text">${replaceLatexCommandsRecursive(arg)}</span>`);
  res = replaceLatexCommand(res, 'textbf', (arg) => `<strong>${replaceLatexCommandsRecursive(arg)}</strong>`);
  res = replaceLatexCommand(res, 'mathbf', (arg) => `<strong>${replaceLatexCommandsRecursive(arg)}</strong>`);

  // Remplacements de symboles LaTeX courants
  res = res
    .replace(/\{,\}/g, ',')
    .replace(/\\left\s*\(/g, '<span class="math-paren">(</span>')
    .replace(/\\right\s*\)/g, '<span class="math-paren">)</span>')
    .replace(/\\left\s*\[/g, '<span class="math-paren">[</span>')
    .replace(/\\right\s*\]/g, '<span class="math-paren">]</span>')
    .replace(/\\left\s*\|/g, '<span class="math-paren">|</span>')
    .replace(/\\right\s*\|/g, '<span class="math-paren">|</span>')
    .replace(/\\qquad/g, '<span class="math-space-wide" aria-hidden="true"></span>')
    .replace(/\\quad/g, '<span class="math-space" aria-hidden="true"></span>')
    .replace(/\\,|\\;|\\:/g, '<span class="math-thin-space" aria-hidden="true"></span>')
    .replace(/\\!/g, '')
    .replace(/\\ /g, ' ')
    .replace(/\\times/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\cdot/g, '·')
    .replace(/\\le(?![a-zA-Z])/g, '≤')
    .replace(/\\ge(?![a-zA-Z])/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\approx/g, '≈')
    .replace(/\\pm/g, '±')
    .replace(/\\infty/g, '∞')
    .replace(/\\iff/g, '⇔')
    .replace(/\\Rightarrow/g, '⇒')
    .replace(/\\rightleftharpoons/g, '⇌')
    .replace(/\\longleftrightarrow/g, '↔')
    .replace(/\\longrightarrow/g, '→')
    .replace(/\\Longrightarrow/g, '⇒')
    .replace(/\\Leftrightarrow/g, '⇔')
    .replace(/\\uparrow/g, '↑')
    .replace(/\\downarrow/g, '↓')
    .replace(/\\ge(?![a-zA-Z])/g, '≥')
    .replace(/\\geq/g, '≥')
    .replace(/\\leq/g, '≤')
    .replace(/\\equiv/g, '≡')
    .replace(/\\sim(?![a-zA-Z])/g, '~')
    .replace(/\\%/g, '%')
    .replace(/\\Omega(?![a-zA-Z])/g, 'Ω')
    .replace(/\\lambda(?![a-zA-Z])/g, 'λ')
    .replace(/\\rho(?![a-zA-Z])/g, 'ρ')
    .replace(/\\theta(?![a-zA-Z])/g, 'θ')
    .replace(/\\sigma(?![a-zA-Z])/g, 'σ')
    .replace(/\\varepsilon|\\epsilon/g, 'ε')
    .replace(/\\Rightarrow/g, '⇒')
    .replace(/\\leftrightarrow/g, '↔')
    .replace(/\\rightarrow|\\to(?![a-zA-Z])/g, '→')
    .replace(/\\perp/g, '⊥')
    .replace(/\\cap/g, '∩')
    .replace(/\\in(?![a-zA-Z])/g, '∈')
    .replace(/\\circ/g, '°')
    .replace(/\\Delta(?![a-zA-Z])/g, 'Δ')
    .replace(/\\Omega(?![a-zA-Z])/g, 'Ω')
    .replace(/\\alpha(?![a-zA-Z])/g, 'α')
    .replace(/\\delta(?![a-zA-Z])/g, 'δ')
    .replace(/\\eta(?![a-zA-Z])/g, 'η')
    .replace(/\\mu(?![a-zA-Z])/g, 'µ')
    .replace(/\\nu(?![a-zA-Z])/g, 'ν')
    .replace(/\\omega(?![a-zA-Z])/g, 'ω')
    .replace(/\\pi(?![a-zA-Z])/g, 'π')
    .replace(/\\tau(?![a-zA-Z])/g, 'τ')
    .replace(/\\(cos|sin|tan|ln|log|arg|lim)(?![a-zA-Z])/g, '<span class="math-fn">$1</span>');

  // Jusqu'à 3 passes pour imbrications (ex. \frac{\sqrt{3}}{2})
  for (let pass = 0; pass < 3; pass += 1) {
    const prev = res;
    res = replaceLatexCommand(res, 'frac', (num, den) => {
      const innerNum = replaceLatexCommandsRecursive(num);
      const innerDen = replaceLatexCommandsRecursive(den);
      const aria = `${stripTagsForAria(innerNum)} sur ${stripTagsForAria(innerDen)}`;
      return `<span class="math-frac" role="math" aria-label="${escapeHtml(aria)}"><span class="math-frac-num">${innerNum}</span><span class="math-frac-bar" aria-hidden="true"></span><span class="math-frac-den">${innerDen}</span></span>`;
    });
    res = replaceLatexCommand(res, 'sqrt', (rad) => {
      const innerRad = replaceLatexCommandsRecursive(rad);
      const aria = `racine carrée de ${stripTagsForAria(innerRad)}`;
      return renderSqrtHtml(innerRad, aria);
    });
    if (res === prev) break;
  }

  // Exposants et indices LaTeX ou simples : x^{2n}, x^2, R_{eq}, R_1
  res = res.replace(/\^\{([^{}]+)\}/g, (_, exp) => `<sup>${replaceLatexCommandsRecursive(exp)}</sup>`);
  res = res.replace(/\^([0-9a-zA-Z+-])/g, '<sup>$1</sup>');
  res = res.replace(/_\{([^{}]+)\}/g, (_, sub) => `<sub>${replaceLatexCommandsRecursive(sub)}</sub>`);
  // Indices simples : CH_4, C_4H_10, R_eq, V_A (chiffres seuls, ou minuscules seules, ou une majuscule isolée)
  res = res.replace(/([A-Za-z0-9\)>])_(\d+|[a-z]+|[A-Z](?![A-Za-z]))/g, '$1<sub>$2</sub>');

  return res;
}

function formatPlainMath(escaped) {
  let res = replaceLatexCommandsRecursive(escaped);

  // Racines carrées simples déjà écrites avec √(...) (y compris 1 niveau de parenthèses imbriquées comme √((-5)²)) ou √nombre
  res = res.replace(/√\(([^<>()]*(?:\([^<>()]*\)[^<>()]*)*)\)/g, (_, inner) => {
    const aria = `racine carrée de ${stripTagsForAria(inner)}`;
    return renderSqrtHtml(inner, aria);
  });
  res = res.replace(/√(\d+(?:[.,]\d+)?|[a-zA-Z])(?![a-zA-Z0-9])/g, (_, inner) => {
    const aria = `racine carrée de ${inner}`;
    return renderSqrtHtml(inner, aria);
  });

  // Fractions numériques simples a/b (évite dates 05/12/2026, URLs, unités km/h)
  res = res.replace(
    /(^|[^\wÀ-ÿ/.-])(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)(?![0-9/.-])/g,
    (_, prefix, num, den) => {
      const aria = `${num} sur ${den}`;
      return `${prefix}<span class="math-frac" role="math" aria-label="${escapeHtml(aria)}"><span class="math-frac-num">${num}</span><span class="math-frac-bar" aria-hidden="true"></span><span class="math-frac-den">${den}</span></span>`;
    }
  );

  // Gras markdown **notion clé**
  res = res.replace(/\*\*([^*<>]+?)\*\*/g, '<strong>$1</strong>');

  return res;
}

/**
 * Formate un segment de texte contenant éventuellement des expressions LaTeX inline
 * (\( ... \) ou $ ... $) ou des expressions mathématiques simples (a/b, √a, x^2).
 */
export function formatMathInline(text) {
  const raw = String(text ?? '');
  const escaped = escapeHtml(raw);
  const decodeEntities = (expr) =>
    expr
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
  const normalized = escaped
    // Point (ou virgule) isolé juste après une équation centrée : supprimé
    .replace(/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\])\s*[.,;]\s*(?=$|\n)/g, '$1')
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, expr) => {
      const katexHtml = tryRenderKatex(decodeEntities(expr), true);
      return `<span class="math-block" role="math">${katexHtml || formatPlainMath(expr)}</span>`;
    })
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => {
      const katexHtml = tryRenderKatex(decodeEntities(expr), true);
      return `<span class="math-block" role="math">${katexHtml || formatPlainMath(expr)}</span>`;
    })
    .replace(/\\\((.+?)\\\)/g, (_, expr) => {
      const katexHtml = tryRenderKatex(decodeEntities(expr), false);
      return `<span class="math-inline">${katexHtml || formatPlainMath(expr)}</span>`;
    })
    .replace(/\$([^\s$][^$]*?[^\s$]|\S)\$/g, (_, expr) => {
      const katexHtml = tryRenderKatex(decodeEntities(expr), false);
      return `<span class="math-inline">${katexHtml || formatPlainMath(expr)}</span>`;
    });
  if (!normalized.includes('class="math-inline"') && !normalized.includes('class="math-block"')) {
    return formatPlainMath(normalized);
  }
  return normalized.replace(/(^|<\/span>)([^<]+)(?=<span class="math-(?:inline|block)"|$)/g, (_, lead, chunk) => {
    return `${lead}${formatPlainMath(chunk)}`;
  });
}

/**
 * Formate un encadré de formules clés (ex. "a | b | c") en plaçant chaque
 * formule sur sa propre ligne non coupée, défilable horizontalement sur mobile.
 */
export function formatFormulaBox(formulaText) {
  const raw = String(formulaText ?? '').trim();
  if (!raw) return '';
  const items = raw
    .split(/\s+\|\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return items
    .map((item) => {
      const hasDelimiters = /\$|\\\(|\\\[/.test(item);
      if (!hasDelimiters && /[\\_^]/.test(item)) {
        // Formule LaTeX brute (sans $) : rendu KaTeX direct, ou repli propre sans \longrightarrow ni _
        const katexHtml = tryRenderKatex(`\\displaystyle ${item}`, true);
        return `<div class="formula-item">${katexHtml || formatPlainMath(escapeHtml(item))}</div>`;
      }
      const single = item.match(/^\$([^$]+)\$$/);
      if (single) {
        const html = tryRenderKatex(`\\displaystyle ${decodeEntities(single[1])}`, true);
        if (html) return `<div class="formula-item">${html}</div>`;
      }
      return `<div class="formula-item">${formatMathInline(item)}</div>`;
    })
    .join('');
}

/**
 * Convertit un texte en blocs HTML propres : paragraphes, vraies listes <ul>/<ol>.
 * Gère les listes en lignes (\n- a, \n1. b) et les listes compressées "1) a 2) b 3) c".
 */
export function formatRichText(text) {
  const raw = String(text ?? '').trim();
  if (!raw) return '';
  // Liste numérotée compressée sur une ligne : "Intro : 1) a. 2) b. 3) c."
  let src = raw;
  if (!src.includes('\n') && /(?:^|\s)1\)\s.+\s2\)\s/.test(src)) {
    src = src.replace(/\s+(\d{1,2})\)\s/g, '\n$1) ').replace(/^1\)\s/, '\n1) ');
  }
  const lines = src.split('\n').map((l) => l.trim()).filter(Boolean);
  const out = [];
  let list = null;
  const flush = () => {
    if (list && list.tag === 'ol' && list.items.length === 1) {
      out.push(`<p>${formatMathInline(list.origs[0])}</p>`);
      list = null;
    } else if (list) {
      out.push(`<${list.tag} class="rich-list">${list.items.map((i) => `<li>${formatMathInline(i)}</li>`).join('')}</${list.tag}>`);
      list = null;
    }
  };
  lines.forEach((line) => {
    const ul = line.match(/^(?:[-•–*])\s+(.*)$/);
    const ol = line.match(/^(?:\d{1,2})[.)]\s+(.*)$/);
    if (ul || ol) {
      const tag = ol ? 'ol' : 'ul';
      if (!list || list.tag !== tag) {
        flush();
        list = { tag, items: [], origs: [] };
      }
      list.items.push((ul || ol)[1]);
      list.origs.push(line);
    } else {
      flush();
      out.push(`<p>${formatMathInline(line)}</p>`);
    }
  });
  flush();
  return out.join('');
}

/** Liste à puces verticale (un élément par ligne), chaque item passé par formatMathInline. */
export function formatBulletList(items, tag = 'ul') {
  const clean = (Array.isArray(items) ? items : [items]).filter(Boolean);
  if (!clean.length) return '';
  return `<${tag} class="rich-list">${clean.map((i) => `<li>${formatMathInline(i)}</li>`).join('')}</${tag}>`;
}

/**
 * Formate un texte multi-lignes d'exercice ou de correction :
 * - blocs \[ ... \] et $$ ... $$ affichés comme sur une feuille d'examen
 * - chaque ligne ou étape séparée clairement
 */
export function formatExerciseContent(text) {
  const raw = String(text ?? '').trim();
  if (!raw) return '';

  const blockPattern = /\\\[([\s\S]*?)\\\]|\$\$([\s\S]*?)\$\$/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = blockPattern.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', value: raw.slice(lastIndex, match.index) });
    }
    const expr = (match[1] ?? match[2] ?? '').trim();
    if (expr) {
      parts.push({ type: 'block', value: expr });
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < raw.length) {
    parts.push({ type: 'text', value: raw.slice(lastIndex) });
  }

  return parts
    .map((part) => {
      if (part.type === 'block') {
        const katexHtml = tryRenderKatex(part.value, true);
        const formatted = katexHtml || formatPlainMath(escapeHtml(part.value));
        return `<div class="math-block" role="math" aria-label="${escapeHtml(part.value)}">${formatted}</div>`;
      }
      return formatRichText(part.value);
    })
    .join('');
}

const KATEX_AUTO_RENDER_OPTIONS = {
  delimiters: [
    { left: '$$', right: '$$', display: true },
    { left: '\\[', right: '\\]', display: true },
    { left: '$', right: '$', display: false },
    { left: '\\(', right: '\\)', display: false }
  ],
  throwOnError: false,
  strict: false,
  ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
};

/**
 * Balaye un conteneur DOM après chaque rendu pour convertir toute expression
 * LaTeX restante ($$...$$, \[...\], $...$, \(...\)) via KaTeX auto-render.
 */
export function renderAllMath(rootElement) {
  if (typeof window === 'undefined' || !rootElement) return;
  const run = () => {
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(rootElement, KATEX_AUTO_RENDER_OPTIONS);
      } catch {
        // ignore KaTeX auto-render edge error
      }
      return true;
    }
    return false;
  };
  if (!run()) {
    // Si auto-render.min.js (defer) est encore en cours de chargement au 1er rendu
    window.addEventListener('load', () => run(), { once: true });
  }
}
