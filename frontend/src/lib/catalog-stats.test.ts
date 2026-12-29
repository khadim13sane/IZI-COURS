// Compteurs du catalogue admin (src/lib/catalogStats.js, côté Daraji).
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';

interface Stats {
  cours: number;
  td: number;
  exercices: number;
  questionsQuiz: number;
  annales: number;
  bfem: number;
  bac: number;
}
type Compute = (l: unknown[], a: unknown[], f?: { classId?: string; subjectId?: string }) => Stats;

async function load(): Promise<Compute> {
  const url = pathToFileURL(join(process.cwd(), '..', 'src/lib/catalogStats.js')).href;
  return ((await import(/* @vite-ignore */ url)) as { computeCatalogStats: Compute })
    .computeCatalogStats;
}

const lessons = [
  {
    id: 'a',
    classId: '3eme',
    subjectId: 'maths',
    sections: [1],
    exercises: [1, 2],
    quiz: [1, 2, 3],
  },
  { id: 'b', classId: '3eme', subjectId: 'maths', sections: [1], exercises: [], quiz: [1] },
  { id: 'c', classId: 'terminale', subjectId: 'maths', sections: [1], exercises: [1], quiz: [] },
  { id: 'd', isDemo: true, classId: '3eme', subjectId: 'maths', sections: [1], exercises: [1] },
];
const annales = [
  { exam: 'BFEM', classId: '3eme', subjectId: 'maths' },
  { exam: 'Baccalauréat', classId: 'terminale', subjectId: 'maths' },
  { exam: 'Baccalauréat', classId: 'terminale', subjectId: 'svt' },
];

describe('computeCatalogStats', () => {
  it('compte cours, TD, exercices, questions de quiz et annales, hors démos', async () => {
    const compute = await load();
    expect(compute(lessons, annales)).toEqual({
      cours: 3,
      td: 2,
      exercices: 3,
      questionsQuiz: 4,
      annales: 3,
      bfem: 1,
      bac: 2,
    });
  });

  it('filtre par classe puis par matière', async () => {
    const compute = await load();
    expect(compute(lessons, annales, { classId: '3eme' })).toMatchObject({
      cours: 2,
      annales: 1,
      bfem: 1,
    });
    expect(compute(lessons, annales, { classId: 'terminale', subjectId: 'svt' })).toMatchObject({
      cours: 0,
      annales: 1,
      bac: 1,
    });
  });

  it('tolère des listes absentes', async () => {
    const compute = await load();
    expect(compute(undefined as never, undefined as never).cours).toBe(0);
  });

  it('les vraies données donnent des totaux non nuls', async () => {
    const compute = await load();
    const base = pathToFileURL(join(process.cwd(), '..', 'src/data')).href;
    const { INITIAL_LESSONS } = (await import(/* @vite-ignore */ `${base}/lessons.js`)) as {
      INITIAL_LESSONS: unknown[];
    };
    const { ANNALES_PAPERS } = (await import(/* @vite-ignore */ `${base}/annales.js`)) as {
      ANNALES_PAPERS: unknown[];
    };
    const stats = compute(INITIAL_LESSONS, ANNALES_PAPERS);
    expect(stats.cours).toBeGreaterThan(100);
    expect(stats.annales).toBe(stats.bfem + stats.bac);
    // Charge toute la base de leçons et d'annales (plusieurs Mo) : lent sur un serveur de CI.
  }, 60_000);
});
