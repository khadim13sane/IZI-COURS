import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(process.cwd(), '..');
const read = (p: string) => readFileSync(join(root, p), 'utf8');

describe('cibles tactiles (écrans tactiles)', () => {
  const coarse = read('styles/mobile.css').split('@media (pointer: coarse)')[1] ?? '';

  it('la case « Mode Coach » atteint 44 px', () => {
    expect(coarse).toMatch(/\.assistant-coach-toggle\s*\{[^}]*min-height:\s*44px/);
  });

  it('les liens du tableau de suivi atteignent 44 px', () => {
    expect(coarse).toMatch(/\.table-link\s*\{[^}]*min-height:\s*44px/);
    const view = read('src/views/trackerView.js');
    expect((view.match(/class="table-link"/g) ?? []).length).toBe(2);
  });
});
