// GET  /api/subscriptions — souscriptions de l'utilisateur connecté.
// POST /api/subscriptions — { plan } : FREE s'active tout de suite ; un plan
//   payant est créé en PENDING (paiement attendu) et activé par un admin ou
//   par le flux de paiement. Une seule souscription ACTIVE/PENDING à la fois.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAuth } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';
import { PERIOD_DAYS, PLAN_IDS } from '@/lib/subscription-plans';

const Body = z.object({ plan: z.enum(PLAN_IDS) });

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await requireAuth();
    if (auth instanceof NextResponse) return auth;

    const items = await prisma.subscription.findMany({
      where: { userId: auth.user.sub },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: 50,
    });
    return NextResponse.json({ items }, { headers: { 'x-request-id': ctx.requestId } });
  });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;

    const auth = await requireAuth();
    if (auth instanceof NextResponse) return auth;

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: 'Plan invalide' },
        { status: 400, headers: { 'x-request-id': ctx.requestId } },
      );
    }
    const { plan } = parsed.data;

    const current = await prisma.subscription.findFirst({
      where: { userId: auth.user.sub, status: { in: ['ACTIVE', 'PENDING'] } },
    });
    if (current) {
      return NextResponse.json(
        {
          error: 'SUBSCRIPTION_EXISTS',
          message: 'Annulez votre souscription actuelle avant d’en choisir une autre.',
        },
        { status: 409, headers: { 'x-request-id': ctx.requestId } },
      );
    }

    const now = new Date();
    const end = new Date(now.getTime() + PERIOD_DAYS * 24 * 60 * 60 * 1000);
    const subscription = await prisma.subscription.create({
      data: {
        userId: auth.user.sub,
        plan,
        status: plan === 'FREE' ? 'ACTIVE' : 'PENDING',
        currentPeriodStart: now,
        currentPeriodEnd: end,
      },
    });
    return NextResponse.json(
      { subscription },
      { status: 201, headers: { 'x-request-id': ctx.requestId } },
    );
  });
}

// PATCH /api/subscriptions — { action: 'cancel' } annule la souscription en cours.
const PatchBody = z.object({ action: z.literal('cancel') });

export async function PATCH(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;

    const auth = await requireAuth();
    if (auth instanceof NextResponse) return auth;

    if (!PatchBody.safeParse(await req.json().catch(() => null)).success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: 'Action invalide' },
        { status: 400, headers: { 'x-request-id': ctx.requestId } },
      );
    }
    const r = await prisma.subscription.updateMany({
      where: { userId: auth.user.sub, status: { in: ['ACTIVE', 'PENDING'] } },
      data: { status: 'CANCELED', canceledAt: new Date() },
    });
    return NextResponse.json({ canceled: r.count }, { headers: { 'x-request-id': ctx.requestId } });
  });
}
