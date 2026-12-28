// Modèle IA de l'assistant Daraji : Gemini si GEMINI_API_KEY est défini,
// sinon OpenAI, sinon AI_DISABLED. Repris de l'ancien api/ai-chat.js de Daraji,
// avec toute la conversation (et non plus le seul dernier message).
import 'server-only';

export type ChatMessage = { role: 'user' | 'assistant'; content: string };

const TIMEOUT_MS = 30_000;

export function aiEnabled(): boolean {
  return Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY);
}

async function postJson(
  url: string,
  headers: Record<string, string>,
  body: unknown,
): Promise<unknown> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new Error('AI_UPSTREAM');
  }
  if (!res.ok) throw new Error('AI_UPSTREAM');
  return res.json().catch(() => null);
}

function nonEmpty(text: unknown): string {
  if (typeof text !== 'string' || !text.trim()) throw new Error('AI_UPSTREAM');
  return text;
}

export async function askModel(messages: ChatMessage[], system: string): Promise<string> {
  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    const data = (await postJson(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      { 'x-goog-api-key': geminiKey },
      {
        system_instruction: { parts: [{ text: system }] },
        contents: messages.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }],
        })),
      },
    )) as { candidates?: { content?: { parts?: { text?: string }[] } }[] } | null;
    return nonEmpty(data?.candidates?.[0]?.content?.parts?.[0]?.text);
  }

  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    const data = (await postJson(
      'https://api.openai.com/v1/chat/completions',
      { Authorization: `Bearer ${openaiKey}` },
      {
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        messages: [{ role: 'system', content: system }, ...messages],
      },
    )) as { choices?: { message?: { content?: string } }[] } | null;
    return nonEmpty(data?.choices?.[0]?.message?.content);
  }

  throw new Error('AI_DISABLED');
}
