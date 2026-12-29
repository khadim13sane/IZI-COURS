// Sections et sous-onglets de l'administration (src/lib/adminSections.js, côté Daraji).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';

interface Section {
  id: string;
  label: string;
  subtitle: string;
  tabs: { tab: string; label: string }[];
}
interface Mod {
  ADMIN_SECTIONS: Section[];
  sectionOfTab: (tab: string) => string;
  normalizeTab: (tab: string) => string;
  defaultTabOf: (sectionId: string) => string;
}

async function load(): Promise<Mod> {
  const url = pathToFileURL(join(process.cwd(), '..', 'src/lib/adminSections.js')).href;
  return (await import(/* @vite-ignore */ url)) as Mod;
}

const EXISTING_TABS = [
  'lessons',
  'quiz',
  'featured',
  'classes',
  'catalog',
  'reports',
  'students',
  'passes',
  'payments',
  'pricing',
  'promos',
  'assistant',
  'announcements',
  'emails',
  'audit',
  'settings',
];

describe('ADMIN_SECTIONS', () => {
  it("8 sections dans l'ordre de la maquette", async () => {
    const { ADMIN_SECTIONS } = await load();
    expect(ADMIN_SECTIONS.map((s) => s.id)).toEqual([
      'overview',
      'students',
      'pricing',
      'payments',
      'content',
      'assistant',
      'announcements',
      'settings',
    ]);
    expect(ADMIN_SECTIONS.map((s) => s.label)).toEqual([
      'Vue d’ensemble',
      'Élèves & Comptes',
      'Abonnements & Tarifs',
      'Paiements & Revenus',
      'Contenu & Signalements',
      'Assistant Daradji',
      'Annonces & Emails',
      'Paramètres & Audit',
    ]);
  });

  it('chaque onglet existant et « overview » apparaissent exactement une fois', async () => {
    const { ADMIN_SECTIONS } = await load();
    const all = ADMIN_SECTIONS.flatMap((s) => s.tabs.map((t) => t.tab));
    for (const tab of [...EXISTING_TABS, 'overview']) {
      expect(
        all.filter((t) => t === tab),
        tab,
      ).toHaveLength(1);
    }
    expect(all).toHaveLength(EXISTING_TABS.length + 1);
  });
});

describe('sectionOfTab / normalizeTab / defaultTabOf', () => {
  it("trouve la section d'un onglet, retombe sur la Vue d'ensemble sinon", async () => {
    const m = await load();
    expect(m.sectionOfTab('promos')).toBe('pricing');
    expect(m.sectionOfTab('classes')).toBe('content');
    expect(m.sectionOfTab('inconnu')).toBe('overview');
    expect(m.normalizeTab('zzz')).toBe('overview');
    expect(m.normalizeTab('audit')).toBe('audit');
  });

  it('premier sous-onglet par défaut', async () => {
    const m = await load();
    expect(m.defaultTabOf('content')).toBe('catalog');
    expect(m.defaultTabOf('settings')).toBe('settings');
    expect(m.defaultTabOf('nimporte')).toBe('overview');
  });
});

describe('adminView.js garde toutes ses fonctions', () => {
  const view = readFileSync(join(process.cwd(), '..', 'src/views/adminView.js'), 'utf8');

  it('utilise la coque à sections', () => {
    expect(view).toContain('data-admin-section');
    expect(view).toContain("from '../lib/adminSections.js'");
  });

  it.each(EXISTING_TABS)('le panneau « %s » est toujours géré par adminView.js', (tab) => {
    // Une vraie branche (ou l'entrée de REMOTE_TABS), pas seulement la présence du mot entre guillemets.
    const branch = new RegExp(`(?:activeAdminTab|tab) === '${tab}'`);
    const remote = new RegExp(`REMOTE_TABS = new Set\\(\\[[^\\]]*'${tab}'`);
    expect(branch.test(view) || remote.test(view)).toBe(true);
  });

  it('accessibilité : navigation sans faux onglets, focus piégé dans le tiroir, annonce ciblée', () => {
    expect(view).not.toContain('role="tab"');
    expect(view).not.toContain('aria-live="polite"><p');
    expect(view).toContain('trapTabKey');
    expect(view).toContain('id="admin-live"');
    expect(view).toContain('aria-describedby="admin-unlock-help"');
  });

  it('mobile : « Tout débloquer » et son aide sont dans un panneau repliable, pas dans l’en-tête', () => {
    const tools = view.slice(
      view.indexOf('<details class="adm-tools"'),
      view.indexOf('</details>', view.indexOf('<details class="adm-tools"')),
    );
    expect(tools).toContain('id="admin-dash-unlock-toggle"');
    expect(tools).toContain('id="admin-reset-btn"');
    expect(tools).toContain('id="admin-unlock-help"');
    const head = view.slice(
      view.indexOf('<header class="adm-head">'),
      view.indexOf('</header>', view.indexOf('<header class="adm-head">')),
    );
    expect(head).not.toContain('admin-dash-unlock-toggle');
  });
});
