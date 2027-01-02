#!/usr/bin/env node
// Redéploie izikit (dossier frontend/) sur Vercel à partir de origin/main, seulement si nécessaire.
//
//   node scripts/deploy-izikit.mjs --dry-run     montre ce qui serait fait, sans rien lancer
//   node scripts/deploy-izikit.mjs               déploie si frontend/ a changé depuis le dernier déploiement
//   node scripts/deploy-izikit.mjs --force       déploie même sans changement
//   node scripts/deploy-izikit.mjs --allow-migrations   autorise un déploiement quand frontend/prisma a changé
//
// Prérequis : être connecté au CLI Vercel (`npx vercel login`) ; le jeton est lu dans le fichier du CLI
// (renouvelé au lancement par `vercel whoami`) et n'est jamais affiché. Les migrations Prisma ne sont jamais appliquées par ce script.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const TEAM = 'team_PMvYLsPfhZNSlVgzOWVvfo4b';
const PROJECT = 'izikit-daraji';
const GITHUB_REPO_ID = 1482902661;
const SITE = process.env.SITE_URL || 'https://daradjisn.com';
const MAX_WAIT_MS = 12 * 60 * 1000;

const args = new Set(process.argv.slice(2));
const dryRun = args.has('--dry-run');
const force = args.has('--force');
const allowMigrations = args.has('--allow-migrations');

function authFile() {
  const home = os.homedir();
  const candidates = [
    path.join(home, 'Library/Application Support/com.vercel.cli/auth.json'),
    path.join(home, '.local/share/com.vercel.cli/auth.json'),
    path.join(home, '.config/com.vercel.cli/auth.json'),
  ];
  return candidates.find((p) => fs.existsSync(p));
}
const file = authFile();
if (!file) {
  console.error('Jeton Vercel introuvable : lancez `npx vercel login`.');
  process.exit(1);
}
// Le jeton du CLI dure environ un jour ; toute commande du CLI le renouvelle avec le refreshToken.
try {
  execFileSync('npx', ['--no-install', 'vercel', 'whoami'], { stdio: 'ignore', timeout: 60000 });
} catch {
  console.error('Renouvellement du jeton impossible : lancez `npx vercel login`.');
}
const token = JSON.parse(fs.readFileSync(file, 'utf8')).token;

async function api(pathname, init = {}) {
  const sep = pathname.includes('?') ? '&' : '?';
  const res = await fetch(`https://api.vercel.com${pathname}${sep}teamId=${TEAM}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...(init.headers || {}) },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = body?.error?.message || res.statusText;
    throw new Error(`Vercel ${res.status} : ${msg}${res.status === 403 ? ' (essayez `npx --no-install vercel whoami`, puis relancez)' : ''}`);
  }
  return body;
}

const git = (...a) => execFileSync('git', a, { encoding: 'utf8' }).trim();

git('fetch', '-q', 'origin', 'main');
const head = git('rev-parse', 'origin/main');
console.log(`origin/main : ${head.slice(0, 7)}`);

const { deployments = [] } = await api(`/v6/deployments?app=${PROJECT}&target=production&limit=20`);
const live = deployments.find((d) => d.state === 'READY');
const inFlight = deployments.find((d) => ['QUEUED', 'INITIALIZING', 'BUILDING'].includes(d.state));
const liveSha = live?.meta?.githubCommitSha;
console.log(`Dernier déploiement prêt : ${liveSha ? liveSha.slice(0, 7) : 'inconnu'}`);

if (inFlight) {
  const sha = (inFlight.meta?.githubCommitSha || '').slice(0, 7);
  console.error(`Un déploiement est déjà en cours (${inFlight.state}, ${sha}) : attendez sa fin pour éviter les doublons.`);
  process.exit(2);
}

let changed = [];
if (liveSha) {
  try {
    changed = git('diff', '--name-only', liveSha, head, '--', 'frontend').split('\n').filter(Boolean);
  } catch {
    console.warn('Ancien commit introuvable localement : déploiement considéré comme nécessaire.');
    changed = ['(inconnu)'];
  }
} else {
  changed = ['(inconnu)'];
}

const migrations = changed.filter((f) => f.startsWith('frontend/prisma'));
console.log(`Fichiers de frontend/ modifiés depuis : ${changed.length}`);
if (migrations.length && !allowMigrations) {
  console.error(`frontend/prisma a changé (${migrations.length} fichier(s)). Ce script n'applique jamais de migration :`);
  console.error('appliquez-la d’abord à la main, puis relancez avec --allow-migrations.');
  process.exit(3);
}
if (!changed.length && !force) {
  console.log('Rien à déployer : frontend/ est identique au dernier déploiement.');
  process.exit(0);
}
if (dryRun) {
  console.log('--dry-run : déploiement non lancé.');
  process.exit(0);
}

const project = await api(`/v9/projects/${PROJECT}`);
const created = await api('/v13/deployments?forceNew=1', {
  method: 'POST',
  body: JSON.stringify({
    name: PROJECT,
    project: project.id,
    target: 'production',
    gitSource: { type: 'github', repoId: GITHUB_REPO_ID, ref: 'main' },
  }),
});
console.log(`Déploiement créé (${created.readyState || created.status || 'en file'}).`);

const t0 = Date.now();
let state = created.readyState || created.status;
while (!['READY', 'ERROR', 'CANCELED'].includes(state)) {
  if (Date.now() - t0 > MAX_WAIT_MS) {
    console.error('Délai dépassé : le déploiement continue côté Vercel (file d’attente ou build long). Relancez --dry-run plus tard.');
    process.exit(4);
  }
  await new Promise((r) => setTimeout(r, 10000));
  const d = await api(`/v13/deployments/${created.id}`);
  state = d.readyState || d.status;
  console.log(`  ${Math.round((Date.now() - t0) / 1000)} s : ${state}`);
}
if (state !== 'READY') {
  console.error(`Échec du déploiement (${state}).`);
  process.exit(5);
}

// Contrôles de base côté production.
const checks = [
  ['/api/health', 200],
  ['/login', 200],
  ['/api/admin/users', 401], // refusé sans compte : bon signe
];
let bad = 0;
for (const [p, expected] of checks) {
  const res = await fetch(SITE + p, { redirect: 'manual' }).catch(() => null);
  const ok = res && res.status === expected;
  if (!ok) bad++;
  console.log(`${ok ? 'OK ' : 'KO '} ${p} -> ${res ? res.status : 'aucune réponse'} (attendu ${expected})`);
}
process.exit(bad ? 6 : 0);
