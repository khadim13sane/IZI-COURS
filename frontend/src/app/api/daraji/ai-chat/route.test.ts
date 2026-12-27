// Assistant IA de Daraji : quotas (invité 5/jour par IP, compte 20/jour, Pass illimité).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest } from 'next/server';

vi.mock('@/lib/server/redis', () => ({ redis: null }));
vi.mock('@/lib/server/middleware', () => ({ optionalAuth: vi.fn() }));
vi.mock('@/lib/server/ai/chat-provider', () => ({
  askModel: vi.fn(),
  aiEnabled: () => Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY),
}));

import { optionalAuth } from '@/lib/server/middleware';
import { askModel } from '@/lib/server/ai/chat-provider';
import { POST } from './route';

const mockOptional = vi.mocked(optionalAuth);
const mockAsk = vi.mocked(askModel);

const ONE = { messages: [{ role: 'user', content: 'Explique le théorème de Thalès.' }] };

function postReq(body: unknown, ip: string, csrf = true) {
  const headers: Record<string, string> = { 'content-type': 'application/json', 'x-forwarded-for': ip };
  if (csrf) headers['x-csrf-token'] = 'daraji';
  return new NextRequest('http://localhost:3000/api/daraji/ai-chat', {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });
}

function signedIn(sub = 'u1') {
  mockOptional.mockResolvedValue({ user: { sub, email: 'eleve@example.sn' } } as never);
}

beforeEach(() => {
  vi.stubEnv('GEMINI_API_KEY', 'test-gemini');
  vi.stubEnv('OPENAI_API_KEY', '');
  mockOptional.mockReset();
  mockOptional.mockResolvedValue(null);
  mockAsk.mockReset();
  mockAsk.mockResolvedValue('Réponse du tuteur');
  prismaMock.subscription.findFirst.mockResolvedValue(null);
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('POST /api/daraji/ai-chat', () => {
  it('returns 403 without the CSRF header', async () => {
    expect((await POST(postReq(ONE, '10.1.0.1', false))).status).toBe(403);
  });

  it('returns 503 AI_DISABLED when no AI key is configured', async () => {
    vi.stubEnv('GEMINI_API_KEY', '');
    const res = await POST(postReq(ONE, '10.1.0.2'));
    expect(res.status).toBe(503);
    expect((await res.json()).error).toBe('AI_DISABLED');
    expect(mockAsk).not.toHaveBeenCalled();
  });

  it('rejects 21 messages in one request with 400', async () => {
    const messages = Array.from({ length: 21 }, (_, i) => ({
      role: i % 2 ? 'assistant' : 'user',
      content: `message ${i}`,
    }));
    expect((await POST(postReq({ messages }, '10.1.0.3'))).status).toBe(400);
  });

  it('rejects a message longer than 4000 characters with 400', async () => {
    const body = { messages: [{ role: 'user', content: 'a'.repeat(4001) }] };
    expect((await POST(postReq(body, '10.1.0.4'))).status).toBe(400);
  });

  it('rejects a conversation that does not end with the student with 400', async () => {
    const body = { messages: [{ role: 'user', content: 'Bonjour' }, { role: 'assistant', content: 'Salut' }] };
    expect((await POST(postReq(body, '10.1.0.5'))).status).toBe(400);
  });

  it('answers a guest and counts down from 5', async () => {
    const res = await POST(postReq(ONE, '10.1.0.6'));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ reply: 'Réponse du tuteur', remaining: 4 });
  });

  it('blocks the 6th guest message of the day from the same IP with 429', async () => {
    for (let i = 0; i < 5; i++) {
      expect((await POST(postReq(ONE, '10.1.0.7'))).status).toBe(200);
    }
    const res = await POST(postReq(ONE, '10.1.0.7'));
    expect(res.status).toBe(429);
    expect((await res.json()).error).toBe('QUOTA_EXCEEDED');
    expect(mockAsk).toHaveBeenCalledTimes(5);
  });

  it('counts a signed-in student without a Pass in AiUsageDaily', async () => {
    signedIn('u1');
    prismaMock.aiUsageDaily.upsert.mockResolvedValue({ messageCount: 3 } as never);
    const res = await POST(postReq(ONE, '10.1.0.8'));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ reply: 'Réponse du tuteur', remaining: 17 });
    const arg = prismaMock.aiUsageDaily.upsert.mock.calls[0]![0];
    expect(arg.where.userId_usageDate?.userId).toBe('u1');
    expect(arg.update).toEqual({ messageCount: { increment: 1 } });
    expect(arg.create).toMatchObject({ userId: 'u1', messageCount: 1 });
  });

  it('blocks the 21st message of the day for a student without a Pass with 429', async () => {
    signedIn('u1');
    prismaMock.aiUsageDaily.upsert.mockResolvedValue({ messageCount: 21 } as never);
    const res = await POST(postReq(ONE, '10.1.0.9'));
    expect(res.status).toBe(429);
    expect((await res.json()).error).toBe('QUOTA_EXCEEDED');
    expect(mockAsk).not.toHaveBeenCalled();
  });

  it('lets a student with an active Pass send a 50th message (remaining null)', async () => {
    signedIn('u2');
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    prismaMock.aiUsageDaily.upsert.mockResolvedValue({ messageCount: 50 } as never);
    const res = await POST(postReq(ONE, '10.1.0.10'));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ reply: 'Réponse du tuteur', remaining: null });
    const where = prismaMock.subscription.findFirst.mock.calls[0]![0]!.where!;
    expect(where).toMatchObject({ userId: 'u2', status: 'ACTIVE' });
  });

  it('gives the counted message back when the model fails, and answers 502', async () => {
    signedIn('u1');
    prismaMock.aiUsageDaily.upsert.mockResolvedValue({ messageCount: 4 } as never);
    mockAsk.mockRejectedValue(new Error('AI_UPSTREAM'));
    const res = await POST(postReq(ONE, '10.1.0.11'));
    expect(res.status).toBe(502);
    expect((await res.json()).error).toBe('AI_UNAVAILABLE');
    expect(prismaMock.aiUsageDaily.updateMany.mock.calls[0]![0].data).toEqual({
      messageCount: { decrement: 1 },
    });
  });

  it('gives a guest message back when the model fails', async () => {
    mockAsk.mockRejectedValueOnce(new Error('AI_UPSTREAM'));
    expect((await POST(postReq(ONE, '10.1.0.12'))).status).toBe(502);
    const res = await POST(postReq(ONE, '10.1.0.12'));
    expect(await res.json()).toEqual({ reply: 'Réponse du tuteur', remaining: 4 });
  });

  it('passes the conversation and a system prompt built from the lesson context', async () => {
    const body = {
      messages: [
        { role: 'user', content: 'Bonjour' },
        { role: 'assistant', content: 'Salut, que veux-tu réviser ?' },
        { role: 'user', content: 'Les fractions' },
      ],
      lessonContext: '5ème · Mathématiques',
      coachMode: false,
    };
    await POST(postReq(body, '10.1.0.13'));
    const [messages, system] = mockAsk.mock.calls[0]!;
    expect(messages).toEqual(body.messages);
    expect(system).toContain('5ème · Mathématiques');
    expect(system).toContain('explication claire');
  });
});
