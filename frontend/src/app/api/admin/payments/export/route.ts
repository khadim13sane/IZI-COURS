// GET /api/admin/payments/export — CSV des paiements (mêmes filtres que la liste).
// Réservé au SUPERADMIN : le fichier contient les emails des élèves. Chaque export est écrit
// dans le journal d'administration avant d'être renvoyé ; sans trace, pas de fichier.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { logAdminAction } from '@/lib/server/admin/audit';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';
import { paymentLabelOf, paymentsWhere, toCsv } from '@/lib/server/admin/payments';

const MAX_ROWS = 5000;

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await requireAdmin('SUPERADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const params = req.nextUrl.searchParams;
    const rows = await prisma.subscription.findMany({
      where: paymentsWhere(params, new Date()),
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: MAX_ROWS,
      select: {
        plan: true,
        status: true,
        provider: true,
        amountFcfa: true,
        externalRef: true,
        createdAt: true,
        user: { select: { email: true } },
      },
    });

    try {
      await logAdminAction(prisma, {
        actorId: auth.admin.id,
        action: 'payments.export',
        targetType: 'Subscription',
        metadata: {
          rows: rows.length,
          filters: Object.fromEntries(
            ['status', 'plan', 'days'].flatMap((k) => {
              const v = params.get(k);
              return v ? [[k, v]] : [];
            }),
          ),
        },
      });
    } catch {
      return NextResponse.json({ error: 'AUDIT_FAILED' }, { status: 500 });
    }

    const csv = toCsv(
      rows.map((s) => ({
        date: s.createdAt.toISOString().slice(0, 10),
        eleve: s.user.email,
        formule: s.plan,
        montant: s.amountFcfa,
        fournisseur: s.provider,
        statut: paymentLabelOf(s),
      })),
    );
    const day = new Date().toISOString().slice(0, 10);
    return new NextResponse(csv, {
      headers: {
        'content-type': 'text/csv; charset=utf-8',
        'content-disposition': `attachment; filename="paiements-${day}.csv"`,
        'cache-control': 'no-store',
        'x-request-id': ctx.requestId,
      },
    });
  });
}
