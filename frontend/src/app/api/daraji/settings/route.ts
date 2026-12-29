// GET /api/daraji/settings — réglages publics du site (maintenance, support, liens légaux).
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { readSiteSettings } from '@/lib/server/admin/settings';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const settings = await readSiteSettings();
    return NextResponse.json(settings, {
      headers: { 'Cache-Control': 'private, no-store', 'x-request-id': ctx.requestId },
    });
  });
}
