// GET /api/admin/assistant — usage de l'Assistant (compteurs, jamais le texte des échanges),
// fournisseur configuré et interrupteur. PATCH { enabled } : couper ou rétablir l'assistant
// pour tous les élèves (SUPERADMIN, journalisé avant → après).
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { logAdminAction } from '@/lib/server/admin/audit';
import {
  ASSISTANT_ENABLED_KEY,
  aiProvider,
  isAssistantEnabled,
  usageDay,
} from '@/lib/server/admin/assistant';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const DAYS = 30;

export async function GET(): Promise<NextResponse> {
  const ctx = makeRequestContext(new Headers());
  return withRequestContext(ctx, async () => {
    const auth = await requireAdmin('ADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const today = usageDay(new Date());
    const since = new Date(today.getTime() - (DAYS - 1) * 86_400_000);
    const [enabled, rows] = await Promise.all([
      isAssistantEnabled(),
      prisma.aiUsageDaily.findMany({
        where: { usageDate: { gte: since } },
        select: {
          userId: true,
          usageDate: true,
          messageCount: true,
          user: { select: { email: true, name: true } },
        },
      }),
    ]);

    const perDay = new Map<string, number>();
    const perUser = new Map<string, { email: string; name: string | null; count: number }>();
    let todayCount = 0;
    const todayUsers = new Set<string>();
    for (const r of rows) {
      const key = r.usageDate.toISOString().slice(0, 10);
      perDay.set(key, (perDay.get(key) ?? 0) + r.messageCount);
      const u = perUser.get(r.userId) ?? {
        email: r.user?.email ?? '',
        name: r.user?.name ?? null,
        count: 0,
      };
      u.count += r.messageCount;
      perUser.set(r.userId, u);
      if (r.usageDate.getTime() === today.getTime()) {
        todayCount += r.messageCount;
        todayUsers.add(r.userId);
      }
    }
    const daily = Array.from({ length: DAYS }, (_, i) => {
      const key = new Date(since.getTime() + i * 86_400_000).toISOString().slice(0, 10);
      return { date: key, questions: perDay.get(key) ?? 0 };
    });
    const top = [...perUser.entries()]
      .map(([userId, v]) => ({ userId, ...v }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    return NextResponse.json(
      {
        enabled,
        provider: aiProvider(),
        windowDays: DAYS,
        questionsToday: todayCount,
        activeToday: todayUsers.size,
        questionsWindow: daily.reduce((s, d) => s + d.questions, 0),
        activeWindow: perUser.size,
        daily,
        top,
        canToggle: auth.admin.role === 'SUPERADMIN',
      },
      { headers: { 'x-request-id': ctx.requestId } },
    );
  });
}

const Body = z.object({ enabled: z.boolean() }).strict();

export async function PATCH(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;
    const auth = await requireAdmin('SUPERADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: 'VALIDATION_FAILED' }, { status: 400 });
    const { enabled } = parsed.data;

    const before = await isAssistantEnabled();
    await prisma.$transaction(async (tx) => {
      await tx.appSetting.upsert({
        where: { key: ASSISTANT_ENABLED_KEY },
        create: { key: ASSISTANT_ENABLED_KEY, value: String(enabled), updatedById: auth.admin.id },
        update: { value: String(enabled), updatedById: auth.admin.id },
      });
      await logAdminAction(tx, {
        actorId: auth.admin.id,
        action: 'assistant.toggle',
        targetType: 'AppSetting',
        targetId: ASSISTANT_ENABLED_KEY,
        metadata: { before: { enabled: before }, after: { enabled } },
      });
    });
    return NextResponse.json({ enabled }, { headers: { 'x-request-id': ctx.requestId } });
  });
}
