// Page « Vue d'ensemble » de l'administration (src/views/adminOverview.js, côté Daraji).
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';

type Point = { key: string; label: string; value: number };
interface Overview {
  period: string;
  kpis: {
    students: number;
    activePasses: number;
    signups: number;
    revenue: { gross: number; commission: number; net: number };
    conversionPercent: number | null;
    questionsToday: number;
    openReports: number;
  };
  revenueSeries: Point[];
  signupSeries: Point[];
  byClass: { classId: string; count: number }[];
  terminaleBySeries: { series: string; count: number }[];
  recentPayments: {
    id: string;
    who: string;
    amountFcfa: number;
    provider: string;
    createdAt: string;
  }[];
  recentSignups: { id: string; who: string; classId: string | null; createdAt: string }[];
  recentReports: {
    id: string;
    targetLabel: string;
    kind: string;
    status: string;
    createdAt: string;
  }[];
}
type Render = (data: Overview, period: string) => string;

async function load(): Promise<Render> {
  const url = pathToFileURL(join(process.cwd(), '..', 'src/views/adminOverview.js')).href;
  return ((await import(/* @vite-ignore */ url)) as { renderOverviewPanel: Render })
    .renderOverviewPanel;
}

const zeros = (n: number): Point[] =>
  Array.from({ length: n }, (_, i) => ({ key: `k${i}`, label: String(i), value: 0 }));

const empty = (): Overview => ({
  period: '30d',
  kpis: {
    students: 0,
    activePasses: 0,
    signups: 0,
    revenue: { gross: 0, commission: 0, net: 0 },
    conversionPercent: null,
    questionsToday: 0,
    openReports: 0,
  },
  revenueSeries: zeros(30),
  signupSeries: zeros(30),
  byClass: [],
  terminaleBySeries: [],
  recentPayments: [],
  recentSignups: [],
  recentReports: [],
});

const full = (): Overview => ({
  ...empty(),
  kpis: {
    students: 1248,
    activePasses: 186,
    signups: 64,
    revenue: { gross: 412000, commission: 20600, net: 391400 },
    conversionPercent: 14.9,
    questionsToday: 327,
    openReports: 3,
  },
  revenueSeries: zeros(30).map((p, i) => ({ ...p, value: i === 29 ? 5000 : 0 })),
  byClass: [
    { classId: 'terminale', count: 268 },
    { classId: '3eme', count: 312 },
  ],
  terminaleBySeries: [{ series: 'S2', count: 96 }],
  recentPayments: [
    {
      id: 'p1',
      who: 'Awa Diop',
      amountFcfa: 5000,
      provider: 'moneriz',
      createdAt: '2026-12-28T10:00:00Z',
    },
  ],
  recentSignups: [
    { id: 'u1', who: 'Moussa Sarr', classId: '3eme', createdAt: '2026-12-27T10:00:00Z' },
  ],
  recentReports: [
    {
      id: 'r1',
      targetLabel: 'Leçon de maths',
      kind: 'lesson',
      status: 'NEW',
      createdAt: '2026-12-28T10:00:00Z',
    },
  ],
});

describe('renderOverviewPanel', () => {
  it('affiche les chiffres clés, dont brut, commission et net', async () => {
    const html = (await load())(full(), '30d');
    expect(html).toContain('1');
    for (const needle of [
      '248',
      '186',
      '327',
      '14,9 %',
      'Revenus bruts',
      'Commission (5 %)',
      'Net',
    ]) {
      expect(html).toContain(needle);
    }
    expect(html).toContain('Awa Diop');
    expect(html).toContain('Moussa Sarr');
    expect(html).toContain('Leçon de maths');
  });

  it('chaque graphique est une image accessible', async () => {
    const html = (await load())(full(), '30d');
    expect(html.match(/role="img"/g)?.length).toBeGreaterThanOrEqual(2);
    expect(html).toMatch(/aria-label="Revenus/);
    expect(html).toMatch(/aria-label="Inscriptions/);
  });

  it('conversion inconnue : tiret, jamais « null » ni « NaN »', async () => {
    const html = (await load())(empty(), '30d');
    expect(html).not.toMatch(/null|NaN|Infinity|undefined/);
    expect(html).toContain('—');
  });

  it('base vide : aucune hauteur de barre invalide et messages de liste vide', async () => {
    const html = (await load())(empty(), '30d');
    expect(html).not.toMatch(/height:\s*(NaN|Infinity)/);
    expect(html).toContain('Aucune donnée sur cette période.');
  });

  it('échappe le texte venu des données', async () => {
    const data = full();
    data.recentSignups[0]!.who = '<script>alert(1)</script>';
    const html = (await load())(data, '30d');
    expect(html).not.toContain('<script>alert(1)</script>');
    expect(html).toContain('&lt;script&gt;');
  });

  it('marque la période choisie dans le sélecteur', async () => {
    const html = (await load())({ ...full(), period: '7d' }, '7d');
    expect(html).toMatch(/<option value="7d" selected>/);
  });

  it("n'affiche aucun chiffre sans donnée en base (actifs 7 j, Wave)", async () => {
    const html = (await load())(full(), '30d');
    expect(html).not.toMatch(/Actifs 7|Wave|Orange/);
  });

  it('la période affichée est celle des données reçues, pas celle demandée (réponses dans le désordre)', async () => {
    const data = { ...full(), period: '7d' };
    const html = (await load())(data, '12m');
    expect(html).toMatch(/<option value="7d" selected>/);
    expect(html).toContain('Inscriptions (7 jours)');
    expect(html).not.toMatch(/<option value="12m" selected>/);
  });
});
