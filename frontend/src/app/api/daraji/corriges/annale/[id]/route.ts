// GET /api/daraji/corriges/annale/:id — contenu d'une annale (énoncés, corrigés, liens PDF).
// Rien de tout cela n'est dans le code servi à tout le monde : c'est lu ici, après
// vérification serveur du Pass (ou du rôle admin). Réponse jamais mise en cache.
// Générés par scripts/split-annales-corriges.mjs (un JSON { exercises, meta } par épreuve, exercises aligné sur les exercices publics).
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { requireAuth } from '@/lib/server/middleware';
import { hasPassOrAdmin } from '@/lib/server/daraji/pass-access';
import { ANNALE_CORRIGES_LOADERS } from '@/lib/server/corriges/annales/index.generated';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const ID_SHAPE = /^[a-z0-9][a-z0-9-]{0,120}$/;
const NO_STORE = { 'Cache-Control': 'private, no-store, max-age=0' };

export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const reqCtx = makeRequestContext(req.headers);
  return withRequestContext(reqCtx, async () => {
    const auth = await requireAuth(req.headers.get('authorization'));
    if (auth instanceof NextResponse) return auth;

    if (!(await hasPassOrAdmin(auth.user.sub))) {
      return NextResponse.json(
        {
          error: 'PASS_REQUIRED',
          message: 'Les annales sont réservées au Pass Daradji.',
        },
        { status: 403, headers: NO_STORE },
      );
    }

    const { id } = await ctx.params;
    if (!ID_SHAPE.test(id) || !Object.hasOwn(ANNALE_CORRIGES_LOADERS, id)) {
      return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404, headers: NO_STORE });
    }
    const loader = ANNALE_CORRIGES_LOADERS[id] as () => Promise<{
      default: { exercises: unknown[]; meta: Record<string, unknown> };
    }>;
    const mod = await loader();
    return NextResponse.json(
      { paperId: id, exercises: mod.default.exercises, meta: mod.default.meta },
      { headers: NO_STORE },
    );
  });
}
