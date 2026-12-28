export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

// Rappels de fin de Pass (7 jours avant, puis la veille), une fois par jour à
// 08:00 UTC, soit 08:00 à Dakar (frontend/vercel.json). Les emails partent tout
// de suite après la réponse ; outbox-drain et email-queue-drain restent le filet.
import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { verifyCronSecret } from '@/lib/server/cron/auth';
import { withLease } from '@/lib/server/leader-lease';
import {
  sendPassExpiryReminders,
  type PassReminderStats,
} from '@/lib/server/daraji/pass-reminders';
import { scheduleEmailDelivery } from '@/lib/server/email-delivery';
import { prisma } from '@/lib/server/prisma';
import { redis } from '@/lib/server/redis';
import { createLogger } from '@/lib/server/logger';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const log = createLogger();
const LEASE_TTL_MS = 60_000;

export async function POST(req: NextRequest): Promise<NextResponse> {
  const fail = verifyCronSecret(req);
  if (fail) return fail;

  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    let stats: PassReminderStats = { sent: 0, skipped: 0, failed: 0 };

    await withLease(redis ?? undefined, 'pass-reminders', LEASE_TTL_MS, async () => {
      stats = await sendPassExpiryReminders(prisma);
      log.info('pass-reminders tick', { ...stats, requestId: ctx.requestId });
    });

    if (stats.sent > 0) scheduleEmailDelivery();

    return NextResponse.json(
      { ok: true, ...stats },
      { headers: { 'x-request-id': ctx.requestId } },
    );
  });
}

// Vercel Cron appelle en GET (Authorization: Bearer CRON_SECRET).
export const GET = POST;
