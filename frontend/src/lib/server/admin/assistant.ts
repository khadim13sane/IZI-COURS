// Assistant IA : interrupteur et comptage d'usage.
// Le texte des questions et des réponses n'est jamais conservé : seul un compteur par élève et par jour.
import 'server-only';
import { prisma } from '@/lib/server/prisma';

export const ASSISTANT_ENABLED_KEY = 'assistant.enabled';

/** Absent ou illisible = activé : une panne de lecture ne doit pas couper l'assistant. */
export async function isAssistantEnabled(): Promise<boolean> {
  try {
    const row = await prisma.appSetting.findUnique({
      where: { key: ASSISTANT_ENABLED_KEY },
      select: { value: true },
    });
    return row?.value !== 'false';
  } catch {
    return true;
  }
}

/** Jour UTC (Dakar = UTC+0) sous forme de date sans heure, comme la colonne `usageDate`. */
export function usageDay(now: Date): Date {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

/** Compte une question réussie. Un échec de comptage ne doit jamais empêcher la réponse. */
export async function recordAssistantUse(userId: string, now = new Date()): Promise<void> {
  const usageDate = usageDay(now);
  try {
    await prisma.aiUsageDaily.upsert({
      where: { userId_usageDate: { userId, usageDate } },
      create: { userId, usageDate, messageCount: 1 },
      update: { messageCount: { increment: 1 } },
    });
  } catch {
    /* comptage best-effort */
  }
}

export function aiProvider(): 'gemini' | 'openai' | null {
  if (process.env.GEMINI_API_KEY) return 'gemini';
  if (process.env.OPENAI_API_KEY) return 'openai';
  return null;
}
