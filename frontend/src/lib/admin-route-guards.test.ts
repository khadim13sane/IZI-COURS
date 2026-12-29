// Règle du PROMPT admin : accès vérifié côté serveur sur CHAQUE route, avant tout accès aux données.
// Contrôle statique : chaque gestionnaire HTTP des routes admin appelle requireAdmin / requireSuperadmin,
// et le fait avant le premier appel à prisma dans ce gestionnaire.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

const API = join(process.cwd(), 'src/app/api');
const ADMIN_DIRS = ['admin', 'daraji/admin'];
const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
const GUARD = /\brequire(Admin|Superadmin)\(/;

function routesUnder(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...routesUnder(p));
    else if (name === 'route.ts') out.push(p);
  }
  return out;
}

/** Corps de chaque gestionnaire exporté (de sa déclaration à la suivante, ou à la fin du fichier). */
export function handlersOf(src: string): { method: string; body: string }[] {
  const re = new RegExp(`export\\s+(?:async\\s+function|const)\\s+(${METHODS.join('|')})\\b`, 'g');
  const found: { method: string; start: number }[] = [];
  for (let m = re.exec(src); m; m = re.exec(src))
    found.push({ method: m[1] ?? '', start: m.index });
  return found.map((h, i) => ({
    method: h.method,
    body: src.slice(h.start, found[i + 1]?.start ?? src.length),
  }));
}

const files = ADMIN_DIRS.flatMap((d) => routesUnder(join(API, d)));

describe('routes admin : garde de rôle côté serveur', () => {
  it('il y a des routes admin à contrôler', () => {
    expect(files.length).toBeGreaterThan(20);
  });

  for (const file of files) {
    const rel = relative(API, file);
    it(`${rel} : chaque gestionnaire vérifie le rôle avant d'accéder aux données`, () => {
      const handlers = handlersOf(readFileSync(file, 'utf8'));
      expect(handlers.length, 'aucun gestionnaire HTTP trouvé').toBeGreaterThan(0);
      for (const { method, body } of handlers) {
        const guard = body.search(GUARD);
        expect(guard, `${method} sans requireAdmin/requireSuperadmin`).toBeGreaterThanOrEqual(0);
        const data = body.search(/\bprisma\./);
        if (data >= 0) expect(guard, `${method} : prisma avant la garde`).toBeLessThan(data);
      }
    });
  }

  it('le détecteur refuse un gestionnaire sans garde ou avec la garde trop tard', () => {
    const sans = handlersOf('export async function GET() { return prisma.user.findMany(); }');
    expect(sans[0]?.body.search(GUARD)).toBe(-1);
    const tard = handlersOf(
      'export async function POST() { await prisma.user.update({}); await requireAdmin("ADMIN"); }',
    );
    const body = tard[0]?.body ?? '';
    expect(body.search(GUARD)).toBeGreaterThan(body.search(/\bprisma\./));
  });
});
