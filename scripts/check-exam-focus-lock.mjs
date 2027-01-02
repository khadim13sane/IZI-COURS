// Test de cohérence du verrou d'épreuve : node scripts/check-exam-focus-lock.mjs
import assert from 'node:assert/strict';

const store = new Map();
globalThis.sessionStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k)
};
const listeners = new Map();
globalThis.CustomEvent = class { constructor(t, o) { this.type = t; this.detail = o?.detail; } };
globalThis.window = {
  location: { hash: '#/examen-blanc' },
  addEventListener: (t, f) => listeners.set(f, t),
  removeEventListener: (t, f) => listeners.delete(f),
  dispatchEvent: (e) => { for (const [f, t] of listeners) if (t === e.type) f(e); }
};

const L = await import('../src/lib/examFocusLock.js');
let admin = false;
L.setExamLockAdminCheck(() => admin);
const events = [];
const off = L.subscribeExamFocusLock((d) => events.push(d));

// repos
assert.equal(L.isAssistantBlocked(), false);
// quiz démarré : bloqué
L.setExamFocusLock(true, { type: 'quiz', title: 'Thalès', id: 'l1' });
assert.equal(L.isAssistantBlocked(), true);
assert.equal(L.getExamFocusLock().route, '/examen-blanc');
assert.ok(store.has('daraji.examFocusLock.v1'), 'miroir sessionStorage');
// garde-fou d'envoi (apiClient)
const { apiFetch } = await import('../src/lib/apiClient.js');
let called = 0;
globalThis.fetch = async () => { called += 1; return { ok: true, status: 200, json: async () => ({}) }; };
const res = await apiFetch('/api/daraji/ai-chat', { method: 'POST', body: {} });
assert.equal(res.status, 423);
assert.equal(called, 0, 'aucune requête IA envoyée');
// la page assistant ne libère pas ; une autre route, si
L.releaseIfRouteLeft('/assistant');
assert.equal(L.isAssistantBlocked(), true);
L.releaseIfRouteLeft('/examen-blanc');
assert.equal(L.isAssistantBlocked(), true);
// fin de quiz : débloqué, avec signal « terminé »
L.clearExamFocusLock({ finished: true });
assert.equal(L.isAssistantBlocked(), false);
assert.equal(events.at(-1).finished, true);
assert.ok(!store.has('daraji.examFocusLock.v1'));
// changement de route en cours d'épreuve : débloqué sans signal « terminé »
L.setExamFocusLock(true, { type: 'annale', title: 'BFEM 2024', id: 'a1' });
L.releaseIfRouteLeft('/app');
assert.equal(L.isAssistantBlocked(), false);
assert.equal(events.at(-1).finished, false);
// administrateur : jamais bloqué
admin = true;
L.setExamFocusLock(true, { type: 'examen-blanc', title: 'Bac', id: 'b1' });
assert.equal(L.getExamFocusLock().active, true);
assert.equal(L.isAssistantBlocked(), false);
L.clearExamFocusLock();
admin = false;
// rafraîchissement : le miroir est relu
L.setExamFocusLock(true, { type: 'quiz', title: 'Q', id: 'q' });
L.__resetExamFocusLockForTests?.();
store.set('daraji.examFocusLock.v1', JSON.stringify({ active: true, type: 'quiz', title: 'Q', id: 'q', route: '/x', startedAt: 1 }));
assert.equal(L.isAssistantBlocked(), true, 'verrou restauré après rechargement');
L.releaseIfRouteLeft('/app');
assert.equal(L.isAssistantBlocked(), false);
off();
console.log('OK : verrou d’épreuve, 7 scénarios');
