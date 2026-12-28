// Appel du modèle IA de l'assistant Daraji : Gemini en priorité, sinon OpenAI.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { aiEnabled, askModel } from './chat-provider';

const fetchMock = vi.fn();

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

const CONVERSATION = [
  { role: 'user' as const, content: 'Bonjour' },
  { role: 'assistant' as const, content: 'Salut !' },
  { role: 'user' as const, content: 'Explique Pythagore.' },
];

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
  vi.stubEnv('GEMINI_API_KEY', '');
  vi.stubEnv('GEMINI_MODEL', '');
  vi.stubEnv('OPENAI_API_KEY', '');
  vi.stubEnv('OPENAI_MODEL', '');
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe('askModel', () => {
  it('throws AI_DISABLED without any key', async () => {
    expect(aiEnabled()).toBe(false);
    await expect(askModel(CONVERSATION, 'sys')).rejects.toThrow('AI_DISABLED');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('calls Gemini with the default model, the key in a header and the whole conversation', async () => {
    vi.stubEnv('GEMINI_API_KEY', 'gk');
    vi.stubEnv('OPENAI_API_KEY', 'ok');
    fetchMock.mockResolvedValue(
      jsonResponse({ candidates: [{ content: { parts: [{ text: 'a² + b² = c²' }] } }] }),
    );
    expect(await askModel(CONVERSATION, 'Tu es Assistant Daraji')).toBe('a² + b² = c²');

    const [url, init] = fetchMock.mock.calls[0]!;
    expect(String(url)).toBe(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
    );
    expect(String(url)).not.toContain('gk');
    expect(init.headers['x-goog-api-key']).toBe('gk');
    const body = JSON.parse(init.body);
    expect(body.system_instruction).toEqual({ parts: [{ text: 'Tu es Assistant Daraji' }] });
    expect(body.contents).toEqual([
      { role: 'user', parts: [{ text: 'Bonjour' }] },
      { role: 'model', parts: [{ text: 'Salut !' }] },
      { role: 'user', parts: [{ text: 'Explique Pythagore.' }] },
    ]);
  });

  it('uses GEMINI_MODEL when set', async () => {
    vi.stubEnv('GEMINI_API_KEY', 'gk');
    vi.stubEnv('GEMINI_MODEL', 'gemini-2.5-flash');
    fetchMock.mockResolvedValue(
      jsonResponse({ candidates: [{ content: { parts: [{ text: 'ok' }] } }] }),
    );
    await askModel(CONVERSATION, 'sys');
    expect(String(fetchMock.mock.calls[0]![0])).toContain(
      '/models/gemini-2.5-flash:generateContent',
    );
  });

  it('falls back to OpenAI with gpt-4o-mini and a system message', async () => {
    vi.stubEnv('OPENAI_API_KEY', 'ok');
    fetchMock.mockResolvedValue(jsonResponse({ choices: [{ message: { content: 'Réponse' } }] }));
    expect(await askModel(CONVERSATION, 'sys')).toBe('Réponse');

    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe('https://api.openai.com/v1/chat/completions');
    expect(init.headers.Authorization).toBe('Bearer ok');
    const body = JSON.parse(init.body);
    expect(body.model).toBe('gpt-4o-mini');
    expect(body.messages).toEqual([{ role: 'system', content: 'sys' }, ...CONVERSATION]);
  });

  it('throws AI_UPSTREAM on an error status', async () => {
    vi.stubEnv('GEMINI_API_KEY', 'gk');
    fetchMock.mockResolvedValue(jsonResponse({ error: 'quota' }, 429));
    await expect(askModel(CONVERSATION, 'sys')).rejects.toThrow('AI_UPSTREAM');
  });

  it('throws AI_UPSTREAM on an empty reply', async () => {
    vi.stubEnv('OPENAI_API_KEY', 'ok');
    fetchMock.mockResolvedValue(jsonResponse({ choices: [{ message: { content: '   ' } }] }));
    await expect(askModel(CONVERSATION, 'sys')).rejects.toThrow('AI_UPSTREAM');
  });

  it('throws AI_UPSTREAM when the network fails', async () => {
    vi.stubEnv('GEMINI_API_KEY', 'gk');
    fetchMock.mockRejectedValue(new TypeError('fetch failed'));
    await expect(askModel(CONVERSATION, 'sys')).rejects.toThrow('AI_UPSTREAM');
  });
});
