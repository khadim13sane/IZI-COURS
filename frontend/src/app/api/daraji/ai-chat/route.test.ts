// Assistant IA de Daraji : réservé au Pass Daraji actif (et aux administrateurs), sans limite.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAuth: vi.fn() }));
vi.mock('@/lib/server/ai/chat-provider', () => ({
  askModel: vi.fn(),
  aiEnabled: () => Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY),
}));

import { requireAuth } from '@/lib/server/middleware';
import { askModel } from '@/lib/server/ai/chat-provider';
import { POST } from './route';

const mockAuth = vi.mocked(requireAuth);
const mockAsk = vi.mocked(askModel);

const ONE = { messages: [{ role: 'user', content: 'Explique le théorème de Thalès.' }] };

function postReq(body: unknown, csrf = true) {
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (csrf) headers['x-csrf-token'] = 'daraji';
  return new NextRequest('http://localhost:3000/api/daraji/ai-chat', {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });
}

function signedIn(sub = 'u1') {
  mockAuth.mockResolvedValue({ user: { sub, email: 'eleve@example.sn' } } as never);
}

beforeEach(() => {
  vi.stubEnv('GEMINI_API_KEY', 'test-gemini');
  vi.stubEnv('OPENAI_API_KEY', '');
  mockAuth.mockReset();
  mockAuth.mockResolvedValue(NextResponse.json({ error: 'Missing token' }, { status: 401 }));
  mockAsk.mockReset();
  mockAsk.mockResolvedValue('Réponse du tuteur');
  prismaMock.subscription.findFirst.mockResolvedValue(null);
  prismaMock.user.findUnique.mockResolvedValue({ role: 'USER' } as never);
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('POST /api/daraji/ai-chat', () => {
  it('returns 403 without the CSRF header', async () => {
    expect((await POST(postReq(ONE, false))).status).toBe(403);
  });

  it('returns 503 AI_DISABLED when no AI key is configured', async () => {
    vi.stubEnv('GEMINI_API_KEY', '');
    signedIn();
    const res = await POST(postReq(ONE));
    expect(res.status).toBe(503);
    expect((await res.json()).error).toBe('AI_DISABLED');
    expect(mockAsk).not.toHaveBeenCalled();
  });

  it('rejects 21 messages in one request with 400', async () => {
    const messages = Array.from({ length: 21 }, (_, i) => ({
      role: i % 2 ? 'assistant' : 'user',
      content: `message ${i}`,
    }));
    expect((await POST(postReq({ messages }))).status).toBe(400);
  });

  it('rejects a message longer than 4000 characters with 400', async () => {
    const body = { messages: [{ role: 'user', content: 'a'.repeat(4001) }] };
    expect((await POST(postReq(body))).status).toBe(400);
  });

  it('rejects a conversation that does not end with the student with 400', async () => {
    const body = {
      messages: [
        { role: 'user', content: 'Bonjour' },
        { role: 'assistant', content: 'Salut' },
      ],
    };
    expect((await POST(postReq(body))).status).toBe(400);
  });

  it('refuses a guest with 401 and never calls the model', async () => {
    const res = await POST(postReq(ONE));
    expect(res.status).toBe(401);
    expect(mockAsk).not.toHaveBeenCalled();
  });

  it('refuses a signed-in student without an active Pass with 403 PASS_REQUIRED', async () => {
    signedIn('u1');
    const res = await POST(postReq(ONE));
    expect(res.status).toBe(403);
    expect((await res.json()).error).toBe('PASS_REQUIRED');
    expect(mockAsk).not.toHaveBeenCalled();
    const where = prismaMock.subscription.findFirst.mock.calls[0]![0]!.where!;
    expect(where).toMatchObject({ userId: 'u1', status: 'ACTIVE' });
    expect(where.currentPeriodEnd).toEqual({ gt: expect.any(Date) });
  });

  it('answers a student with an active Pass without any limit (remaining null)', async () => {
    signedIn('u2');
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    for (let i = 0; i < 50; i++) {
      const res = await POST(postReq(ONE));
      expect(res.status).toBe(200);
      if (i === 49)
        expect(await res.json()).toEqual({ reply: 'Réponse du tuteur', remaining: null });
    }
    expect(mockAsk).toHaveBeenCalledTimes(50);
  });

  it('lets an administrator without a Pass use the assistant', async () => {
    signedIn('admin1');
    prismaMock.user.findUnique.mockResolvedValue({ role: 'SUPERADMIN' } as never);
    expect((await POST(postReq(ONE))).status).toBe(200);
  });

  it('counts one question per successful answer', async () => {
    signedIn('u2');
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    expect((await POST(postReq(ONE))).status).toBe(200);
    expect(prismaMock.aiUsageDaily.upsert).toHaveBeenCalledTimes(1);
    const arg = prismaMock.aiUsageDaily.upsert.mock.calls[0]![0]!;
    expect(arg.create).toMatchObject({ userId: 'u2', messageCount: 1 });
    expect(arg.update).toEqual({ messageCount: { increment: 1 } });
  });

  it('still answers when the usage counter fails', async () => {
    signedIn('u2');
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    prismaMock.aiUsageDaily.upsert.mockRejectedValue(new Error('db down'));
    expect((await POST(postReq(ONE))).status).toBe(200);
  });

  it('does not count a failed model call', async () => {
    signedIn('u2');
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    mockAsk.mockRejectedValue(new Error('AI_UPSTREAM'));
    await POST(postReq(ONE));
    expect(prismaMock.aiUsageDaily.upsert).not.toHaveBeenCalled();
  });

  it('answers 503 AI_PAUSED, without calling the model, when an admin paused the assistant', async () => {
    signedIn('u2');
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    prismaMock.appSetting.findUnique.mockResolvedValue({ value: 'false' } as never);
    const res = await POST(postReq(ONE));
    expect(res.status).toBe(503);
    expect((await res.json()).error).toBe('AI_PAUSED');
    expect(mockAsk).not.toHaveBeenCalled();
    expect(prismaMock.aiUsageDaily.upsert).not.toHaveBeenCalled();
  });

  it('keeps answering when the setting cannot be read', async () => {
    signedIn('u2');
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    prismaMock.appSetting.findUnique.mockRejectedValue(new Error('db down'));
    expect((await POST(postReq(ONE))).status).toBe(200);
  });

  it('answers 502 AI_UNAVAILABLE when the model fails', async () => {
    signedIn('u2');
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    mockAsk.mockRejectedValue(new Error('AI_UPSTREAM'));
    const res = await POST(postReq(ONE));
    expect(res.status).toBe(502);
    expect((await res.json()).error).toBe('AI_UNAVAILABLE');
  });

  it('passes the conversation and a system prompt built from the lesson context', async () => {
    signedIn('u2');
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    const body = {
      messages: [
        { role: 'user', content: 'Bonjour' },
        { role: 'assistant', content: 'Salut, que veux-tu réviser ?' },
        { role: 'user', content: 'Les fractions' },
      ],
      lessonContext: '5ème · Mathématiques',
      coachMode: false,
    };
    await POST(postReq(body));
    const [messages, system] = mockAsk.mock.calls[0]!;
    expect(messages).toEqual(body.messages);
    expect(system).toContain('5ème · Mathématiques');
    expect(system).toContain('explication claire');
  });
});
