// « À la une » de l'accueil Daraji.
// GET  /api/daraji/featured — public : éléments actifs triés par displayOrder.
// POST /api/daraji/featured — admin : ajoute un élément (201).
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { requireAdmin } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { prisma } from '@/lib/server/prisma';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const DEFAULT_IMAGE = './assets/images/exam-prep.jpg';

const Body = z.object({
  classId: z.string().trim().min(1).max(20),
  lessonId: z.string().trim().min(1).max(200),
  tag: z.string().trim().min(1).max(40),
  title: z.string().trim().min(1).max(140),
  description: z.string().trim().max(500).default(''),
  imageUrl: z
    .string()
    .trim()
    .max(500)
    .regex(/^(\.\/|\/|https:\/\/)/, 'relative path or https URL')
    .optional(),
  displayOrder: z.number().int().min(0).max(1000).default(0),
});

const ITEM_SELECT = {
  id: true,
  classId: true,
  lessonId: true,
  tag: true,
  title: true,
  description: true,
  imageUrl: true,
  displayOrder: true,
} as const;

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const items = await prisma.featuredItem.findMany({
      where: { isActive: true },
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'asc' }],
      take: 50,
      select: ITEM_SELECT,
    });
    return NextResponse.json({ items }, { headers: { 'Cache-Control': 'no-store' } });
  });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;

    const auth = await requireAdmin('ADMIN');
    if (auth instanceof NextResponse) return auth;

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: 'Invalid request body' },
        { status: 400 },
      );
    }
    const { imageUrl, ...item } = parsed.data;
    const created = await prisma.featuredItem.create({
      data: { ...item, imageUrl: imageUrl || DEFAULT_IMAGE, isActive: true },
      select: ITEM_SELECT,
    });
    return NextResponse.json({ item: created }, { status: 201 });
  });
}
