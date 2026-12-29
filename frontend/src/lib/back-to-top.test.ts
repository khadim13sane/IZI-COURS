// Bouton « Retour en haut » (src/components/backToTop.js, côté Daraji) : il ne doit pas
// recouvrir le texte pendant la lecture, donc il n'apparaît que quand on remonte.
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';

type State = { visible: boolean; scrollTop: number; lastScrollTop: number };
interface Mod {
  nextBackToTopVisibility: (s: State) => boolean;
}

async function load(): Promise<Mod> {
  const url = pathToFileURL(join(process.cwd(), '..', 'src/components/backToTop.js')).href;
  return (await import(/* @vite-ignore */ url)) as Mod;
}

describe('nextBackToTopVisibility', () => {
  it('reste caché près du haut de la page', async () => {
    const { nextBackToTopVisibility } = await load();
    expect(nextBackToTopVisibility({ visible: true, scrollTop: 300, lastScrollTop: 600 })).toBe(
      false,
    );
  });

  it('se cache quand on descend (lecture)', async () => {
    const { nextBackToTopVisibility } = await load();
    expect(nextBackToTopVisibility({ visible: true, scrollTop: 1500, lastScrollTop: 1400 })).toBe(
      false,
    );
  });

  it('apparaît quand on remonte loin du haut', async () => {
    const { nextBackToTopVisibility } = await load();
    expect(nextBackToTopVisibility({ visible: false, scrollTop: 1400, lastScrollTop: 1500 })).toBe(
      true,
    );
  });

  it('ignore les micro-mouvements : garde l’état actuel', async () => {
    const { nextBackToTopVisibility } = await load();
    expect(nextBackToTopVisibility({ visible: true, scrollTop: 1500, lastScrollTop: 1496 })).toBe(
      true,
    );
    expect(nextBackToTopVisibility({ visible: false, scrollTop: 1500, lastScrollTop: 1496 })).toBe(
      false,
    );
  });
});
