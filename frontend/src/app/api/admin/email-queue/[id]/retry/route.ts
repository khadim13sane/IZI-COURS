// POST /api/admin/email-queue/[id]/retry — remet en file un email ABANDONNÉ (DEAD, 5 essais
// épuisés). Les emails en échec (FAILED) sont encore réessayés automatiquement : on n'y touche
// pas, pour ne pas risquer un double envoi. Journalisé ; l'adresse du destinataire n'y figure pas.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { logAdminAction } from '@/lib/server/admin/audit';
import { getEmailQueue } from '@/lib/server/queues/email-queue-singleton';
import { scheduleEmailDelivery } from '@/lib/server/email-delivery';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const reqCtx = makeRequestContext(req.headers);
  return withRequestContext(reqCtx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;
    const auth = await requireAdmin('ADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const queue = getEmailQueue();
    if (!queue) {
      return NextResponse.json(
        { error: 'EMAIL_NOT_CONFIGURED', message: 'L’envoi d’emails n’est pas configuré.' },
        { status: 503 },
      );
    }

    const { id } = await ctx.params;
    // Passage atomique DEAD → PENDING : deux clics ne remettent l'email en file qu'une fois.
    const claimed = await prisma.emailJob.updateMany({
      where: { id, status: 'DEAD' },
      data: { status: 'PENDING', lastError: null, attempts: 0 },
    });
    if (claimed.count === 0) {
      const exists = await prisma.emailJob.findUnique({ where: { id }, select: { status: true } });
      return NextResponse.json(
        exists
          ? {
              error: 'NOT_RETRYABLE',
              message: 'Seuls les emails abandonnés peuvent être relancés.',
            }
          : { error: 'NOT_FOUND' },
        { status: exists ? 409 : 404 },
      );
    }

    await queue.push({ emailJobId: id });
    await logAdminAction(prisma, {
      actorId: auth.admin.id,
      action: 'email.retry',
      targetType: 'EmailJob',
      targetId: id,
    });
    scheduleEmailDelivery();
    return NextResponse.json({ ok: true }, { headers: { 'x-request-id': reqCtx.requestId } });
  });
}
