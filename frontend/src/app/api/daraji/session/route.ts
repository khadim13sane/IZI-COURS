// GET /api/daraji/session — état de session pour le client Daraji : identité
// (ou null pour un invité), Pass actif non expiré, options serveur (assistant
// IA, paiement). Remplace l'ancien /api/config de Daraji.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { optionalAuth } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const NO_STORE = { 'Cache-Control': 'no-store' };

function features() {
  return {
    aiEnabled: Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY),
    paymentsEnabled: Boolean(process.env.MONEROO_SECRET_KEY),
  };
}

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await optionalAuth(req.headers.get('authorization'));
    const row = auth
      ? await prisma.user.findUnique({
          where: { id: auth.user.sub },
          select: { id: true, email: true, firstName: true, lastName: true, name: true, role: true },
        })
      : null;
    if (!row) {
      return NextResponse.json({ user: null, pass: null, features: features() }, { headers: NO_STORE });
    }

    // Comptes Google : seul `name` (nom complet) est enregistré ; on en tire le prénom.
    const { name, ...user } = row;
    if (!user.firstName && name) user.firstName = name.trim().split(/\s+/)[0] || null;

    const sub = await prisma.subscription.findFirst({
      where: { userId: user.id, status: 'ACTIVE', currentPeriodEnd: { gt: new Date() } },
      orderBy: { currentPeriodEnd: 'desc' },
      select: { plan: true, status: true, currentPeriodEnd: true },
    });
    const pass = sub
      ? { plan: sub.plan, status: sub.status, expiresAt: sub.currentPeriodEnd.toISOString() }
      : null;

    return NextResponse.json({ user, pass, features: features() }, { headers: NO_STORE });
  });
}
