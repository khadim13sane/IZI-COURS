// PUT /api/admin/pricing/season — { seasonStart, accessEnd } (AAAA-MM-JJ) : date de rentrée et fin
// d'accès du Pass « Année scolaire ». Réservé au SUPERADMIN, journalisé. Vaut pour les paiements
// créés ensuite : la fin d'accès est figée sur chaque souscription, les Pass déjà vendus ne bougent pas.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { logAdminAction } from '@/lib/server/admin/audit';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';
import {
  SEASON_KEYS,
  UpdateSeason,
  annualOffer,
  endOfDay,
  readPassSeason,
} from '@/lib/server/daraji/pass-season';

export async function PUT(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;
    const auth = await requireAdmin('SUPERADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const parsed = UpdateSeason.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'VALIDATION_FAILED',
          message: parsed.error.issues[0]?.message ?? 'Dates invalides.',
        },
        { status: 400 },
      );
    }
    const next = parsed.data;
    // Une fin d'accès déjà passée ne ferait que fermer la vente par erreur.
    const end = endOfDay(next.accessEnd);
    if (!end || end.getTime() <= Date.now()) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: 'La fin d’accès doit être dans le futur.' },
        { status: 400 },
      );
    }

    const before = await readPassSeason();
    await prisma.$transaction(async (tx) => {
      for (const [field, key] of Object.entries(SEASON_KEYS) as [
        keyof typeof SEASON_KEYS,
        string,
      ][]) {
        await tx.appSetting.upsert({
          where: { key },
          create: { key, value: next[field], updatedById: auth.admin.id },
          update: { value: next[field], updatedById: auth.admin.id },
        });
      }
      await logAdminAction(tx, {
        actorId: auth.admin.id,
        action: 'pricing.season.update',
        targetType: 'AppSetting',
        metadata: { before, after: next },
      });
    });
    const offer = annualOffer(next);
    return NextResponse.json(
      { season: { ...next, annualOpen: offer.open, canEdit: true } },
      { headers: { 'x-request-id': ctx.requestId, 'Cache-Control': 'no-store' } },
    );
  });
}
