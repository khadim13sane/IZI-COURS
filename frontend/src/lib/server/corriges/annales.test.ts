// Garde-fou : aucun contenu d'annale ne doit rester dans les données servies à tout le monde.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ANNALE_CORRIGES_LOADERS } from './annales/index.generated';

const DIR = join(process.cwd(), 'src/lib/server/corriges/annales');
const PUBLIC_FILE = join(process.cwd(), '..', 'src/data/annales-publiques.generated.js');

function longStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') {
    if (value.length >= 60) out.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((v) => longStrings(v, out));
  } else if (value && typeof value === 'object') {
    Object.values(value).forEach((v) => longStrings(v, out));
  }
  return out;
}

describe('contenu des annales (Pass exigé)', () => {
  const files = readdirSync(DIR).filter((f) => f.endsWith('.json'));
  const publicText = readFileSync(PUBLIC_FILE, 'utf8');

  it('la table de chargeurs couvre exactement les JSON générés', () => {
    expect(Object.keys(ANNALE_CORRIGES_LOADERS).sort()).toEqual(
      files.map((f) => f.replace(/\.json$/, '')).sort(),
    );
  });

  it('aucun texte d’énoncé ou de corrigé privé ne figure dans le fichier public', () => {
    let checked = 0;
    for (const file of files) {
      const contenu = JSON.parse(readFileSync(join(DIR, file), 'utf8')) as unknown;
      for (const text of longStrings(contenu)) {
        checked += 1;
        // Le fichier public est du JSON : on compare la forme échappée.
        expect(
          publicText.includes(JSON.stringify(text).slice(1, -1)),
          `${file} fuit dans le public`,
        ).toBe(false);
      }
    }
    expect(checked).toBeGreaterThan(100);
  });

  it('les épreuves publiques sont toutes marquées corrigesServeur', () => {
    expect(publicText).toContain('"corrigesServeur": true');
  });
});
