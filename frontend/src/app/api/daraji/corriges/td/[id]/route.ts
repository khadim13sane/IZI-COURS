// GET /api/daraji/corriges/td/:id — corrigés d'un TD (id = identifiant de la leçon).
// Les corrigés ne sont plus dans le code servi à tout le monde : ils sont lus ici, après
// vérification serveur du Pass (ou du rôle admin). Réponse jamais mise en cache.
// Générés par scripts/split-td-corriges.mjs (un JSON par classe et matière).
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { requireAuth } from '@/lib/server/middleware';
import { hasPassOrAdmin } from '@/lib/server/daraji/pass-access';
import { TD_CORRIGES_GROUP, TD_CORRIGES_LOADERS } from '@/lib/server/corriges/td/index.generated';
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
          message: 'Les corrigés des TD sont réservés au Pass Daradji.',
        },
        { status: 403, headers: NO_STORE },
      );
    }

    const { id } = await ctx.params;
    if (!ID_SHAPE.test(id) || !Object.hasOwn(TD_CORRIGES_GROUP, id)) {
      return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404, headers: NO_STORE });
    }
    const group = TD_CORRIGES_GROUP[id] as string;
    const loader = TD_CORRIGES_LOADERS[group];
    if (!loader)
      return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404, headers: NO_STORE });
    const mod = await loader();
    const solutions = mod.default[id];
    if (!solutions)
      return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404, headers: NO_STORE });
    return NextResponse.json({ tdId: id, solutions }, { headers: NO_STORE });
  });
}
