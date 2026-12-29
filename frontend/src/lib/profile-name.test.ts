// Prénom affichable (src/utils/profileName.js, côté Daraji) : le profil de démonstration
// (« Awa Ndiaye », valeur par défaut du store) ne doit jamais être montré comme un vrai élève.
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';

interface Mod {
  realFirstName: (profile?: { firstName?: string } | null) => string;
  realFullName: (profile?: { firstName?: string; lastName?: string } | null) => string;
  displayFirstName: (
    cloudUser?: { firstName?: string | null; email?: string | null } | null,
    profile?: { firstName?: string } | null,
  ) => string;
}

async function load(): Promise<Mod> {
  const url = pathToFileURL(join(process.cwd(), '..', 'src/utils/profileName.js')).href;
  return (await import(/* @vite-ignore */ url)) as Mod;
}

describe('realFirstName', () => {
  it('ignore le prénom de démonstration', async () => {
    const { realFirstName } = await load();
    expect(realFirstName({ firstName: 'Awa' })).toBe('');
  });

  it('garde le prénom d’un vrai profil, sans espaces autour', async () => {
    const { realFirstName } = await load();
    expect(realFirstName({ firstName: '  Moussa ' })).toBe('Moussa');
  });

  it('accepte un profil absent ou vide', async () => {
    const { realFirstName } = await load();
    expect(realFirstName(null)).toBe('');
    expect(realFirstName(undefined)).toBe('');
    expect(realFirstName({})).toBe('');
  });
});

describe('realFullName', () => {
  it('ne montre pas « Awa Ndiaye » pour le profil de démonstration', async () => {
    const { realFullName } = await load();
    expect(realFullName({ firstName: 'Awa', lastName: 'Ndiaye' })).toBe('');
  });

  it('assemble prénom et nom d’un vrai profil', async () => {
    const { realFullName } = await load();
    expect(realFullName({ firstName: 'Moussa', lastName: 'Diop' })).toBe('Moussa Diop');
    expect(realFullName({ firstName: 'Moussa', lastName: '' })).toBe('Moussa');
  });
});

describe('displayFirstName', () => {
  it('connecté : prénom du compte izikit (firstName)', async () => {
    const { displayFirstName } = await load();
    expect(displayFirstName({ firstName: 'Aminata', email: 'a@x.sn' }, { firstName: 'Awa' })).toBe(
      'Aminata',
    );
  });

  it('connecté sans prénom : début de l’email, jamais le profil de démonstration', async () => {
    const { displayFirstName } = await load();
    expect(displayFirstName({ firstName: '', email: 'moussa@x.sn' }, { firstName: 'Awa' })).toBe(
      'moussa',
    );
  });

  it('invité : prénom réel du profil local, vide pour la démonstration', async () => {
    const { displayFirstName } = await load();
    expect(displayFirstName(null, { firstName: 'Fatou' })).toBe('Fatou');
    expect(displayFirstName(null, { firstName: 'Awa' })).toBe('');
  });
});
