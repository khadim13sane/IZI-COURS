// GET/PATCH /api/admin/settings — réglages du site. Lecture ADMIN ; écriture SUPERADMIN, journalisée.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import type { Prisma } from '@prisma/client';
import { requireAdmin } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { prisma } from '@/lib/server/prisma';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { logAdminAction } from '@/lib/server/admin/audit';
import {
  SETTING_KEYS,
  UpdateSettings,
  readSiteSettings,
  type SiteSettings,
} from '@/lib/server/admin/settings';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await requireAdmin('ADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;
    const settings = await readSiteSettings();
    return NextResponse.json(
      { ...settings, canEdit: auth.admin.role === 'SUPERADMIN' },
      { headers: { 'x-request-id': ctx.requestId } },
    );
  });
}

export async function PATCH(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;
    const auth = await requireAdmin('SUPERADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const parsed = UpdateSettings.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'VALIDATION_FAILED',
          message: parsed.error.issues[0]?.message ?? 'Valeur refusée.',
        },
        { status: 400 },
      );
    }
    const changes = parsed.data;
    const before = await readSiteSettings();

    const next: SiteSettings = {
      maintenance: changes.maintenance ?? before.maintenance,
      supportEmail:
        changes.supportEmail === undefined ? before.supportEmail : changes.supportEmail || null,
      cguUrl: changes.cguUrl === undefined ? before.cguUrl : changes.cguUrl || null,
      privacyUrl: changes.privacyUrl === undefined ? before.privacyUrl : changes.privacyUrl || null,
    };

    await prisma.$transaction(async (tx) => {
      for (const field of Object.keys(changes) as (keyof SiteSettings)[]) {
        const key = SETTING_KEYS[field];
        const value = next[field];
        if (field === 'maintenance') {
          await tx.appSetting.upsert({
            where: { key },
            create: { key, value: String(next.maintenance), updatedById: auth.admin.id },
            update: { value: String(next.maintenance), updatedById: auth.admin.id },
          });
        } else if (value) {
          await tx.appSetting.upsert({
            where: { key },
            create: { key, value: String(value), updatedById: auth.admin.id },
            update: { value: String(value), updatedById: auth.admin.id },
          });
        } else {
          await tx.appSetting.deleteMany({ where: { key } });
        }
      }
      await logAdminAction(tx, {
        actorId: auth.admin.id,
        action: 'settings.update',
        targetType: 'AppSetting',
        metadata: {
          fields: Object.keys(changes),
          before: before as unknown as Prisma.InputJsonValue,
          after: next as unknown as Prisma.InputJsonValue,
        },
      });
    });
    return NextResponse.json(next, { headers: { 'x-request-id': ctx.requestId } });
  });
}
