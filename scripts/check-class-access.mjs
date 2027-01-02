// Test Node du cloisonnement par classe (visiteur, 3ème, Terminale S2, 6ème, ADMIN, enseignant). Usage : node scripts/check-class-access.mjs
// Chaque scénario tourne dans son propre processus (la session est mémorisée dans cloud.js).
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';

const ROOT = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '');
const SCENARIO = process.argv[3];

const SCENARIOS = {
  visiteur: null,
  '3eme': { id: 'u1', role: 'USER', classId: '3eme', seriesId: null, kind: 'student' },
  terminale_s2: { id: 'u2', role: 'USER', classId: 'terminale', seriesId: 'S2', kind: 'student' },
  '6eme': { id: 'u3', role: 'USER', classId: '6eme', seriesId: null, kind: 'student' },
  admin: { id: 'u4', role: 'ADMIN', classId: '3eme', seriesId: null, kind: 'student' },
  superadmin: { id: 'u5', role: 'SUPERADMIN', classId: '6eme', seriesId: null, kind: null },
  enseignant: { id: 'u6', role: 'USER', classId: '3eme', seriesId: null, kind: 'teacher' },
  sans_profil: { id: 'u7', role: 'USER', classId: null, seriesId: null, kind: null },
};

if (!SCENARIO) {
  let failed = 0;
  for (const name of Object.keys(SCENARIOS)) {
    const r = spawnSync(process.execPath, [fileURLToPath(import.meta.url), ROOT, name], { encoding: 'utf8' });
    process.stdout.write(r.stdout);
    if (r.status !== 0) {
      failed += 1;
      process.stdout.write(r.stderr);
    }
  }
  console.log(failed ? `\nECHEC : ${failed} scénario(s)` : '\nTous les scénarios passent.');
  process.exit(failed ? 1 : 0);
}

globalThis.window = { location: { hostname: 'daraji.test', port: '', hash: '' } };
globalThis.document = { cookie: '' };
globalThis.localStorage = { getItem: () => null, setItem() {} };
const user = SCENARIOS[SCENARIO];
globalThis.fetch = async () =>
  new Response(JSON.stringify({ user, pass: null, features: {} }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });

const load = (p) => import(pathToFileURL(`${ROOT}/${p}`).href);
const cloud = await load('src/lib/cloud.js');
const ca = await load('src/lib/classAccess.js');
const { ANNALES_PAPERS } = await load('src/data/annales.js');
const { INITIAL_LESSONS } = await load('src/data/lessons.js');
await cloud.initCloud();

const lessonOf = (classId) => INITIAL_LESSONS.find((l) => l.classId === classId);
const annale = (exam) => ANNALES_PAPERS.find((p) => p.exam === exam);
const bfem = annale('BFEM');
const bac = ANNALES_PAPERS.find((p) => p.exam === 'Baccalauréat' && (p.seriesCodes || []).includes('S2'));
const bacL = ANNALES_PAPERS.find((p) => p.exam === 'Baccalauréat' && p.seriesCodes?.length && !p.seriesCodes.includes('S2'));
assert.ok(bfem && bac && lessonOf('3eme') && lessonOf('terminale') && lessonOf('6eme'), 'données de test');

const lessons = { t3: lessonOf('3eme'), tle: lessonOf('terminale'), c6: lessonOf('6eme') };
const resolveLesson = (id) => INITIAL_LESSONS.find((l) => l.id === id);
const resolveAnnale = (id) => ANNALES_PAPERS.find((p) => p.id === id);
const guard = (...segments) => ca.guardRoute(segments, { resolveLesson, resolveAnnale });
const nAnnales = (exam) => ca.visibleAnnales(ANNALES_PAPERS).filter((p) => p.exam === exam).length;

const free = ['visiteur', 'admin', 'superadmin', 'enseignant', 'sans_profil'].includes(SCENARIO);
if (free) {
  assert.equal(ca.getLockedClassId(), null);
  for (const c of ['6eme', '3eme', 'terminale']) assert.ok(ca.canAccessClass(c));
  assert.ok(ca.canAccessLesson(lessons.t3) && ca.canAccessLesson(lessons.tle));
  assert.ok(ca.canAccessAnnale(bfem) && ca.canAccessAnnale(bac));
  assert.equal(guard('classe', 'terminale'), null);
  assert.equal(guard('lecon', lessons.tle.id), null);
  assert.equal(guard('annales', bac.id), null);
  assert.equal(guard('suivi'), null);
  assert.equal(ca.filterClasses([{ id: '6eme' }, { id: 'terminale' }]).length, 2);
  assert.equal(ca.visibleAnnales(ANNALES_PAPERS).length, ANNALES_PAPERS.length);
}

if (SCENARIO === '3eme') {
  assert.equal(ca.getLockedClassId(), '3eme');
  assert.ok(ca.canAccessClass('3eme') && !ca.canAccessClass('terminale') && !ca.canAccessClass('6eme'));
  assert.ok(ca.canAccessLesson(lessons.t3) && !ca.canAccessLesson(lessons.tle));
  assert.ok(ca.canAccessAnnale(bfem) && !ca.canAccessAnnale(bac), 'BFEM seulement, zéro BAC');
  assert.equal(nAnnales('Baccalauréat'), 0);
  assert.ok(nAnnales('BFEM') > 0);
  assert.equal(guard('classe', 'terminale'), '#/classe/3eme');
  assert.equal(guard('classe', '3eme'), null);
  assert.equal(guard('lecon', lessons.tle.id), '#/classe/3eme');
  assert.equal(guard('lecon', lessons.t3.id), null);
  assert.equal(guard('td', lessons.c6.id), '#/classe/3eme');
  assert.equal(guard('annales', bac.id), '#/classe/3eme');
  assert.equal(guard('annales', bfem.id), null);
  assert.equal(guard('suivi'), '#/classe/3eme');
  assert.deepEqual(ca.filterClasses([{ id: '6eme' }, { id: '3eme' }, { id: 'terminale' }]), [{ id: '3eme' }]);
}

if (SCENARIO === 'terminale_s2') {
  assert.equal(ca.getLockedClassId(), 'terminale');
  assert.equal(ca.getLockedSeriesId(), 'S2');
  assert.ok(!ca.canAccessAnnale(bfem), 'zéro BFEM');
  assert.ok(ca.canAccessAnnale(bac));
  if (bacL) assert.ok(!ca.canAccessAnnale(bacL), 'filtré par la série S2');
  assert.equal(nAnnales('BFEM'), 0);
  assert.ok(nAnnales('Baccalauréat') > 0);
  assert.ok(ca.canAccessLesson(lessons.tle) && !ca.canAccessLesson(lessons.t3));
  assert.equal(guard('classe', '3eme'), '#/classe/terminale');
  assert.equal(guard('annales', bfem.id), '#/classe/terminale');
  assert.equal(guard('td'), '#/classe/terminale');
  assert.equal(guard('methodo'), null);
  assert.equal(guard('examen-blanc'), null);
}

if (SCENARIO === '6eme') {
  assert.equal(ca.getLockedClassId(), '6eme');
  assert.equal(ca.visibleAnnales(ANNALES_PAPERS).length, 0, 'aucune annale hors 3ème et Terminale');
  assert.ok(!ca.canAccessAnnale(bfem) && !ca.canAccessAnnale(bac));
  assert.equal(guard('examen-blanc'), '#/classe/6eme');
  assert.equal(guard('methodo'), '#/classe/6eme');
  assert.equal(guard('classe', '3eme'), '#/classe/6eme');
}

console.log(`ok  ${SCENARIO}`);
