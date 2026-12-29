// Garde-fou : aucun corrigé de TD ne doit rester dans les données servies à tout le monde.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { TD_CORRIGES_GROUP, TD_CORRIGES_LOADERS } from './td/index.generated';

const DIR = join(process.cwd(), 'src/lib/server/corriges/td');
const PUBLIC_FILE = join(process.cwd(), '..', 'src/data/td-publics.generated.js');

type Group = Record<string, Record<string, string>>;

describe('corrigés de TD', () => {
  const files = readdirSync(DIR).filter((f) => f.endsWith('.json'));
  const publicText = readFileSync(PUBLIC_FILE, 'utf8');

  it('la table de chargeurs couvre exactement les JSON générés', () => {
    expect(Object.keys(TD_CORRIGES_LOADERS).sort()).toEqual(
      files.map((f) => f.replace(/\.json$/, '')).sort(),
    );
  });

  it('chaque TD indexé pointe vers un groupe qui le contient', () => {
    for (const [tdId, group] of Object.entries(TD_CORRIGES_GROUP)) {
      const data = JSON.parse(readFileSync(join(DIR, `${group}.json`), 'utf8')) as Group;
      expect(Object.keys(data[tdId] ?? {}).length, tdId).toBeGreaterThan(0);
    }
  });

  it('aucun texte de corrigé privé ne figure dans le fichier public des TD', () => {
    let checked = 0;
    for (const file of files) {
      const data = JSON.parse(readFileSync(join(DIR, file), 'utf8')) as Group;
      for (const solutions of Object.values(data)) {
        for (const text of Object.values(solutions)) {
          if (text.length < 40) continue;
          checked += 1;
          expect(
            publicText.includes(JSON.stringify(text).slice(1, -1)),
            `${file} fuit dans le public`,
          ).toBe(false);
        }
      }
    }
    expect(checked).toBeGreaterThan(100);
  });

  it('aucune correction n’est restée dans les leçons publiques (lessonView les charge ici)', () => {
    const lessonsText = readFileSync(
      join(process.cwd(), '..', 'src/data/publicLessons.generated.js'),
      'utf8',
    );
    expect(lessonsText).not.toMatch(/"solution":/);
    let checked = 0;
    for (const file of files) {
      const data = JSON.parse(readFileSync(join(DIR, file), 'utf8')) as Group;
      for (const solutions of Object.values(data)) {
        for (const text of Object.values(solutions)) {
          if (text.length < 120) continue; // textes courts : recoupements possibles avec le cours
          checked += 1;
          expect(
            lessonsText.includes(JSON.stringify(text).slice(1, -1)),
            `${file} : une correction figure dans les leçons publiques`,
          ).toBe(false);
        }
      }
    }
    expect(checked).toBeGreaterThan(500);
    // ~4 000 recherches dans un fichier de 12 Mo : plus de 5 s quand toute la suite tourne en parallèle.
  }, 60_000);

  it('les TD du dossier et le TD rédigé à la main sont couverts', () => {
    expect(TD_CORRIGES_GROUP['6eme-maths-01-nombres-decimaux']).toBeTruthy();
    expect(TD_CORRIGES_GROUP['3eme-maths-01-racine-carree']).toBeTruthy();
  });
});
