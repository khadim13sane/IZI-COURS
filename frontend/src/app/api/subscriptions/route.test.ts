// /api/subscriptions — la souscription naît dans le checkout Moneroo : plus de POST.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAuth: vi.fn() }));

import { requireAuth } from '@/lib/server/middleware';
import * as route from './route';

const mockAuth = vi.mocked(requireAuth);

beforeEach(() => {
  mockAuth.mockReset();
  mockAuth.mockResolvedValue({ user: { sub: 'u1', email: 'eleve@example.sn' } });
});

describe('/api/subscriptions', () => {
  it('has no POST handler anymore', () => {
    expect((route as Record<string, unknown>).POST).toBeUndefined();
  });

  it('GET lists the user subscriptions', async () => {
    prismaMock.subscription.findMany.mockResolvedValue([{ id: 's1', plan: 'MONTHLY' }] as never);
    const res = await route.GET(new NextRequest('http://localhost:3000/api/subscriptions'));
    expect(res.status).toBe(200);
    expect((await res.json()).items[0].plan).toBe('MONTHLY');
    expect(prismaMock.subscription.findMany.mock.calls[0]![0]!.where).toEqual({ userId: 'u1' });
  });

  it('PATCH cancel cancels the current ACTIVE or PENDING subscription', async () => {
    prismaMock.subscription.updateMany.mockResolvedValue({ count: 1 });
    const res = await route.PATCH(
      new NextRequest('http://localhost:3000/api/subscriptions', {
        method: 'PATCH',
        headers: {
          'content-type': 'application/json',
          'x-csrf-token': 'tok',
          cookie: 'app-csrf=tok',
        },
        body: JSON.stringify({ action: 'cancel' }),
      }),
    );
    expect(res.status).toBe(200);
    expect(prismaMock.subscription.updateMany.mock.calls[0]![0].where).toEqual({
      userId: 'u1',
      status: { in: ['ACTIVE', 'PENDING'] },
    });
  });
});
