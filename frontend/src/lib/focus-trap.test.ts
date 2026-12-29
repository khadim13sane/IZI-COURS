// Piège de focus des fenêtres modales (src/lib/focusTrap.js, côté Daraji) : Tab reste dans le tiroir.
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';

interface Mod {
  nextTrapIndex: (count: number, current: number, shiftKey: boolean) => number | null;
}

async function load(): Promise<Mod> {
  const url = pathToFileURL(join(process.cwd(), '..', 'src/lib/focusTrap.js')).href;
  return (await import(/* @vite-ignore */ url)) as Mod;
}

describe('nextTrapIndex', () => {
  it('laisse le navigateur faire au milieu de la liste', async () => {
    const { nextTrapIndex } = await load();
    expect(nextTrapIndex(4, 1, false)).toBeNull();
    expect(nextTrapIndex(4, 2, true)).toBeNull();
  });

  it('Tab sur le dernier élément revient au premier', async () => {
    const { nextTrapIndex } = await load();
    expect(nextTrapIndex(4, 3, false)).toBe(0);
  });

  it('Maj+Tab sur le premier élément va au dernier', async () => {
    const { nextTrapIndex } = await load();
    expect(nextTrapIndex(4, 0, true)).toBe(3);
  });

  it('si le focus est hors de la liste (conteneur lui-même), Tab va au premier, Maj+Tab au dernier', async () => {
    const { nextTrapIndex } = await load();
    expect(nextTrapIndex(4, -1, false)).toBe(0);
    expect(nextTrapIndex(4, -1, true)).toBe(3);
  });

  it('sans élément focalisable, ne bouge pas (le conteneur garde le focus)', async () => {
    const { nextTrapIndex } = await load();
    expect(nextTrapIndex(0, -1, false)).toBe(-1);
  });
});
