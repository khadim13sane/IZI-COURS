import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(process.cwd(), '..');
const read = (p: string) => readFileSync(join(root, p), 'utf8');

describe("bouton Déconnexion de l'en-tête", () => {
  const header = read('src/components/header.js');

  it("n'apparaît que pour un compte connecté", () => {
    expect(header).toMatch(/getCurrentUser\(\)\s*\?\s*`<button[\s\S]*?id="header-signout-btn"/);
  });

  it('appelle signOutCloud puis recharge la page', () => {
    expect(header).toContain("import { getCurrentUser, signOutCloud } from '../lib/cloud.js'");
    expect(header).toMatch(
      /#header-signout-btn[\s\S]*?await signOutCloud\(\)[\s\S]*?location\.reload\(\)/,
    );
  });

  it('utilise une icône qui existe', () => {
    expect(read('src/components/icons.js')).toContain("'log-out':");
  });

  it('reste une icône seule sur mobile', () => {
    expect(read('styles/layout.css')).toMatch(
      /@media \(max-width: 899px\)\s*\{\s*\.header-signout-label\s*\{\s*display: none/,
    );
  });
});
