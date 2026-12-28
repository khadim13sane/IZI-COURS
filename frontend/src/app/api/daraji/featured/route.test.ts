// « À la une » : lecture publique, écriture réservée aux admins.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));

import { requireAdmin } from '@/lib/server/middleware';
import { GET, POST } from './route';

const mockAdmin = vi.mocked(requireAdmin);
const URL_ = 'http://localhost:3000/api/daraji/featured';

function postReq(body: unknown, csrf = true) {
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (csrf) {
    headers['x-csrf-token'] = 'tok';
    headers.cookie = 'app-csrf=tok';
  }
  return new NextRequest(URL_, { method: 'POST', headers, body: JSON.stringify(body) });
}

const ITEM = {
  classId: '3eme',
  lessonId: '3eme-maths-07-thales',
  tag: 'BFEM',
  title: 'Réviser Thalès',
  description: 'Les configurations à connaître.',
  displayOrder: 2,
};

beforeEach(() => {
  mockAdmin.mockReset();
  mockAdmin.mockResolvedValue({
    user: { sub: 'a1', email: 'admin@example.sn' },
    admin: { id: 'a1', email: 'admin@example.sn', role: 'ADMIN' },
  });
});

describe('GET /api/daraji/featured', () => {
  it('lists active items by displayOrder, without auth', async () => {
    prismaMock.featuredItem.findMany.mockResolvedValue([
      {
        id: 'f1',
        ...ITEM,
        imageUrl: './assets/images/exam-prep.jpg',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ] as never);
    const res = await GET(new NextRequest(URL_));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.items[0]).toMatchObject({
      id: 'f1',
      lessonId: '3eme-maths-07-thales',
      imageUrl: './assets/images/exam-prep.jpg',
    });
    expect(prismaMock.featuredItem.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { isActive: true },
        orderBy: [{ displayOrder: 'asc' }, { createdAt: 'asc' }],
      }),
    );
    expect(mockAdmin).not.toHaveBeenCalled();
  });
});

describe('POST /api/daraji/featured', () => {
  it('returns 403 without the CSRF header', async () => {
    expect((await POST(postReq(ITEM, false))).status).toBe(403);
  });

  it('returns 403 for a non-admin account', async () => {
    mockAdmin.mockResolvedValue(NextResponse.json({ error: 'ADMIN_REQUIRED' }, { status: 403 }));
    expect((await POST(postReq(ITEM))).status).toBe(403);
    expect(prismaMock.featuredItem.create).not.toHaveBeenCalled();
  });

  it('rejects a missing title with 400', async () => {
    expect((await POST(postReq({ ...ITEM, title: '' }))).status).toBe(400);
  });

  it('creates the item with the default image and returns 201', async () => {
    prismaMock.featuredItem.create.mockResolvedValue({ id: 'f2' } as never);
    const res = await POST(postReq(ITEM));
    expect(res.status).toBe(201);
    expect((await res.json()).item.id).toBe('f2');
    expect(prismaMock.featuredItem.create.mock.calls[0]![0].data).toMatchObject({
      ...ITEM,
      imageUrl: './assets/images/exam-prep.jpg',
      isActive: true,
    });
  });
});
