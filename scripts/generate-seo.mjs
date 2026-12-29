#!/usr/bin/env node
/**
 * Génère les pages statiques indexables par les moteurs de recherche.
 *
 * Pourquoi : le routeur de l'app utilise des hash (`/#/classe/3eme`), que Google
 * ignore. Seule l'accueil serait donc indexée. Ce script produit de vraies URLs :
 *
 *   /cours/                                   hub (toutes les classes)
 *   /cours/<classe>/                          matières d'une classe
 *   /cours/<classe>/<matiere>/                chapitres d'une matière
 *   /cours/<classe>/<matiere>/<leçon>/        fiche d'une leçon (objectifs, plan)
 *
 * ainsi que /sitemap.xml et /robots.txt. Chaque page ouvre l'app (`/#/...`) via un
 * bouton ; il n'y a aucune redirection automatique (le robot et l'élève voient
 * le même contenu).
 *
 * Usage : node scripts/generate-seo.mjs        (à relancer après un changement de contenu)
 * Variable : SITE_URL (défaut https://daradjisn.com)
 */
import { mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE_URL = (process.env.SITE_URL || 'https://daradjisn.com').replace(/\/$/, '');
const OUT = path.join(ROOT, 'cours');
const SITE_NAME = 'DaradjiSN';
const OG_IMAGE = `${SITE_URL}/assets/icone-512.png`;

const { INITIAL_CLASSES, INITIAL_SUBJECTS } = await import(pathToFileURL(path.join(ROOT, 'src/data/curriculum.js')));
const { INITIAL_LESSONS } = await import(pathToFileURL(path.join(ROOT, 'src/data/lessons.js')));

const esc = (v) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
/** Convertit le LaTeX courant en texte lisible (√, ≤, a/b…) pour <title>/<meta>/listes. */
const TEX = [
  [/\\sqrt\{([^{}]*)\}/g, '√($1)'],
  [/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)'],
  [/\\(?:leq|le|leqslant)\b/g, '≤'],
  [/\\(?:geq|ge|geqslant)\b/g, '≥'],
  [/\\(?:times|cdot)\b/g, '×'],
  [/\\neq\b/g, '≠'],
  [/\\pi\b/g, 'π'],
  [/\\(?:left|right|,|;|!)/g, ''],
  [/\^\{([^{}]*)\}/g, '^$1'],
  [/_\{([^{}]*)\}/g, '_$1'],
  [/\\([a-zA-Z]+)/g, '$1'],
  [/[{}]/g, '']
];
const plain = (v) => {
  let s = String(v ?? '').replace(/\$\$?([^$]*)\$\$?/g, (_, m) => TEX.reduce((acc, [re, to]) => acc.replace(re, to), m));
  return s.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
};
const clip = (v, n) => {
  const s = plain(v);
  return s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`;
};
const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

const subjectName = new Map(INITIAL_SUBJECTS.map((s) => [s.id, s]));
const classes = INITIAL_CLASSES;
const lessons = INITIAL_LESSONS.filter((l) => !l.isDemo && l.categoryId === 'cours' && l.title);

const urlOf = (...parts) => `${SITE_URL}/cours/${parts.filter(Boolean).join('/')}${parts.length ? '/' : ''}`;
const appUrl = (hash) => `/#${hash}`;

function page({ title, description, canonical, h1, lead, body, breadcrumb, extraLd = [] }) {
  const crumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumb.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.name,
      item: b.url
    }))
  };
  const nav = breadcrumb
    .map((b, i) => (i === breadcrumb.length - 1 ? `<span aria-current="page">${esc(b.name)}</span>` : `<a href="${esc(b.url.replace(SITE_URL, '') || '/')}">${esc(b.name)}</a>`))
    .join(' <span aria-hidden="true">›</span> ');
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${esc(canonical)}" />
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1" />
<meta name="theme-color" content="#15173A" />
<link rel="icon" type="image/svg+xml" href="/assets/logo-daraji.svg" />
<link rel="icon" type="image/png" sizes="32x32" href="/assets/icone-32.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/assets/icone-180.png" />
<link rel="manifest" href="/manifest.json" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${SITE_NAME}" />
<meta property="og:locale" content="fr_SN" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${esc(canonical)}" />
<meta property="og:image" content="${OG_IMAGE}" />
<meta name="twitter:card" content="summary" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<meta name="twitter:image" content="${OG_IMAGE}" />
<link rel="stylesheet" href="/cours/seo.css" />
${jsonLd(crumbLd)}
${extraLd.map(jsonLd).join('\n')}
</head>
<body>
<header class="seo-header"><div class="seo-wrap"><a class="seo-brand" href="/">${SITE_NAME}</a><a class="seo-open" href="/">Ouvrir l’application</a></div></header>
<main class="seo-wrap" id="main">
<nav class="seo-crumbs" aria-label="Fil d’Ariane">${nav}</nav>
<h1>${esc(h1)}</h1>
${lead ? `<p class="seo-lead">${esc(lead)}</p>` : ''}
${body}
</main>
<footer class="seo-footer"><div class="seo-wrap"><p>${SITE_NAME} : cours, exercices corrigés, quiz et annales du BFEM et du Baccalauréat pour les élèves du Sénégal, de la 6ème à la Terminale.</p></div></footer>
</body>
</html>
`;
}

const written = [];
async function emit(segments, html, lastmod) {
  const dir = path.join(OUT, ...segments);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html);
  written.push({ loc: urlOf(...segments), lastmod });
}

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const today = new Date().toISOString().slice(0, 10);
const home = { name: 'Accueil', url: `${SITE_URL}/` };
const hub = { name: 'Cours', url: urlOf() };

const bySubject = new Map(); // `${classId}|${subjectId}` -> lessons[]
for (const l of lessons) {
  const k = `${l.classId}|${l.subjectId}`;
  if (!bySubject.has(k)) bySubject.set(k, []);
  bySubject.get(k).push(l);
}
const classLessonCount = (cid) => lessons.filter((l) => l.classId === cid).length;

// --- Hub
await emit(
  [],
  page({
    title: `Cours du Sénégal de la 6ème à la Terminale | ${SITE_NAME}`,
    description: 'Tous les cours du programme sénégalais, de la 6ème à la Terminale : mathématiques, français, physique-chimie, SVT, histoire-géographie, philosophie et anglais.',
    canonical: urlOf(),
    h1: 'Cours du programme sénégalais, de la 6ème à la Terminale',
    lead: 'Choisis ta classe pour accéder aux chapitres, aux exercices, aux quiz et à la préparation du BFEM et du Bac.',
    breadcrumb: [home, hub],
    body: `<ul class="seo-grid">${classes
      .map((c) => `<li><a href="/cours/${c.id}/"><strong>${esc(c.name)}</strong><span>${esc(c.cycle)} · ${esc(c.badge)}</span><small>${classLessonCount(c.id)} chapitres</small></a></li>`)
      .join('')}</ul>`
  }),
  today
);

// --- Classes, matières, leçons
for (const c of classes) {
  const subjects = c.subjects.filter((sid) => bySubject.has(`${c.id}|${sid}`));
  const exam = c.id === '3eme' ? ' et préparer le BFEM' : c.id === 'terminale' ? ' et préparer le Baccalauréat' : '';
  await emit(
    [c.id],
    page({
      title: `Cours de ${c.name} au Sénégal : toutes les matières | ${SITE_NAME}`,
      description: clip(`Cours de ${c.name} (${c.cycle}) conformes au programme sénégalais : ${subjects.map((s) => subjectName.get(s)?.name).filter(Boolean).join(', ')}. Réviser${exam}.`, 158),
      canonical: urlOf(c.id),
      h1: `Cours de ${c.name}`,
      lead: c.description,
      breadcrumb: [home, hub, { name: c.name, url: urlOf(c.id) }],
      extraLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: `Cours de ${c.name}`,
          description: c.description,
          url: urlOf(c.id),
          inLanguage: 'fr-SN',
          isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL }
        }
      ],
      body: `<ul class="seo-grid">${subjects
        .map((sid) => {
          const s = subjectName.get(sid);
          const n = bySubject.get(`${c.id}|${sid}`).length;
          return `<li><a href="/cours/${c.id}/${sid}/"><strong>${esc(s?.name || sid)}</strong><span>${esc(clip(s?.summary, 110))}</span><small>${n} chapitre${n > 1 ? 's' : ''}</small></a></li>`;
        })
        .join('')}</ul>
<p><a class="seo-cta" href="${appUrl(`/classe/${c.id}`)}">Ouvrir les cours de ${esc(c.name)} dans l’application</a></p>`
    }),
    today
  );

  for (const sid of subjects) {
    const s = subjectName.get(sid);
    const list = bySubject.get(`${c.id}|${sid}`);
    const sName = s?.name || sid;
    const canonical = urlOf(c.id, sid);
    await emit(
      [c.id, sid],
      page({
        title: `Cours de ${sName} en ${c.name} : ${list.length} chapitres | ${SITE_NAME}`,
        description: clip(`${sName} en ${c.name} au Sénégal : ${list.length} chapitres avec cours, exemples, exercices et quiz. ${s?.summary || ''}`, 158),
        canonical,
        h1: `${sName} en ${c.name}`,
        lead: s?.summary,
        breadcrumb: [home, hub, { name: c.name, url: urlOf(c.id) }, { name: sName, url: canonical }],
        extraLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: `Chapitres de ${sName} en ${c.name}`,
            numberOfItems: list.length,
            itemListElement: list.map((l, i) => ({ '@type': 'ListItem', position: i + 1, name: plain(l.title), url: urlOf(c.id, sid, l.id) }))
          }
        ],
        body: `<ol class="seo-list">${list
          .map((l) => `<li><a href="/cours/${c.id}/${sid}/${l.id}/"><strong>${esc(plain(l.title))}</strong></a>${l.description ? `<p>${esc(clip(l.description, 200))}</p>` : ''}</li>`)
          .join('')}</ol>
<p><a class="seo-cta" href="${appUrl(`/classe/${c.id}/${sid}`)}">Ouvrir ${esc(sName)} en ${esc(c.name)} dans l’application</a></p>`
      }),
      today
    );

    for (const l of list) {
      const title = plain(l.title);
      const desc = clip(l.description || `${title} : cours de ${sName} en ${c.name} au Sénégal.`, 158);
      const sections = (l.sections || []).map((x) => plain(x.title)).filter(Boolean);
      const objectives = (l.objectives || []).map(plain).filter(Boolean);
      const prereq = (l.prerequisites || []).map(plain).filter(Boolean);
      const canon = urlOf(c.id, sid, l.id);
      const parts = [];
      if (l.description) parts.push(`<p>${esc(plain(l.description))}</p>`);
      if (objectives.length) parts.push(`<h2>Objectifs du chapitre</h2><ul>${objectives.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>`);
      if (prereq.length) parts.push(`<h2>Pré-requis</h2><ul>${prereq.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>`);
      if (sections.length) parts.push(`<h2>Plan du cours</h2><ol>${sections.map((o) => `<li>${esc(o.replace(/^\d+\s*[.)]\s*/, ''))}</li>`).join('')}</ol>`);
      const idx = list.indexOf(l);
      const prev = list[idx - 1];
      const next = list[idx + 1];
      parts.push(`<p><a class="seo-cta" href="${appUrl(`/lecon/${l.id}`)}">Lire le cours complet, faire les exercices et le quiz</a></p>`);
      parts.push(
        `<nav class="seo-pn" aria-label="Chapitres voisins">${prev ? `<a href="/cours/${c.id}/${sid}/${prev.id}/">← ${esc(clip(prev.title, 60))}</a>` : '<span></span>'}${next ? `<a href="/cours/${c.id}/${sid}/${next.id}/">${esc(clip(next.title, 60))} →</a>` : ''}</nav>`
      );
      await emit(
        [c.id, sid, l.id],
        page({
          title: `${clip(title, 70)} : cours de ${sName} ${c.name} | ${SITE_NAME}`,
          description: desc,
          canonical: canon,
          h1: title,
          lead: `${sName} · ${c.name}${l.part ? ` · ${plain(l.part)}` : ''}${l.duration ? ` · ${l.duration}` : ''}`,
          breadcrumb: [home, hub, { name: c.name, url: urlOf(c.id) }, { name: sName, url: urlOf(c.id, sid) }, { name: clip(title, 60), url: canon }],
          extraLd: [
            {
              '@context': 'https://schema.org',
              '@type': 'LearningResource',
              name: title,
              description: desc,
              url: canon,
              inLanguage: 'fr-SN',
              educationalLevel: c.name,
              learningResourceType: 'Cours',
              teaches: objectives.slice(0, 6),
              isAccessibleForFree: true,
              about: sName,
              provider: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL }
            }
          ],
          body: parts.join('\n')
        }),
        today
      );
    }
  }
}

// --- CSS partagé (léger, sans dépendance)
await writeFile(
  path.join(OUT, 'seo.css'),
  `*{box-sizing:border-box}body{margin:0;font-family:"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",sans-serif;color:#15173A;background:#F6F4FB;line-height:1.6}
a{color:#4B3FC4}.seo-wrap{max-width:60rem;margin:0 auto;padding:0 1rem}
.seo-header{background:#15173A}.seo-header .seo-wrap{display:flex;justify-content:space-between;align-items:center;min-height:3.5rem}
.seo-brand{color:#fff;font-weight:800;text-decoration:none;font-size:1.15rem}.seo-open{color:#15173A;background:#fff;border-radius:999px;padding:.4rem .9rem;text-decoration:none;font-weight:700;font-size:.9rem}
.seo-crumbs{font-size:.85rem;margin:1.2rem 0 .5rem;color:#5a5c7a}.seo-crumbs a{text-decoration:none}
h1{font-size:clamp(1.5rem,4vw,2.2rem);line-height:1.2;margin:.4rem 0 .6rem}h2{font-size:1.2rem;margin:1.6rem 0 .4rem}
.seo-lead{font-size:1.05rem;color:#3d3f63}
.seo-grid{list-style:none;padding:0;margin:1.2rem 0;display:grid;gap:.8rem;grid-template-columns:repeat(auto-fill,minmax(15rem,1fr))}
.seo-grid a{display:flex;flex-direction:column;gap:.2rem;height:100%;padding:1rem;background:#fff;border:1px solid #e2def2;border-radius:.9rem;text-decoration:none;color:inherit}
.seo-grid a:hover,.seo-grid a:focus-visible{border-color:#4B3FC4}.seo-grid span{font-size:.9rem;color:#3d3f63}.seo-grid small{color:#6b6d8c}
.seo-list{padding-left:1.4rem}.seo-list li{margin:.7rem 0}.seo-list p{margin:.1rem 0 0;color:#3d3f63;font-size:.95rem}
.seo-cta{display:inline-block;margin:1.2rem 0;padding:.75rem 1.2rem;background:#15173A;color:#fff;border-radius:.7rem;text-decoration:none;font-weight:700}
.seo-pn{display:flex;justify-content:space-between;gap:1rem;margin:1rem 0;font-size:.9rem}
.seo-footer{margin-top:3rem;padding:1.5rem 0;background:#15173A;color:#d8d2ee;font-size:.9rem}
`
);

// --- robots.txt
await writeFile(
  path.join(ROOT, 'robots.txt'),
  `User-agent: *
Allow: /
Disallow: /api/
Disallow: /_next/
Disallow: /login
Disallow: /signup
Disallow: /verify-email
Disallow: /forgot-password
Disallow: /reset-password

Sitemap: ${SITE_URL}/sitemap.xml
`
);

// --- sitemap.xml
const urls = [{ loc: `${SITE_URL}/`, lastmod: today }, ...written];
await writeFile(
  path.join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}
</urlset>
`
);

console.log(`${written.length} pages générées dans cours/ (+ sitemap.xml, robots.txt) pour ${SITE_URL}`);
