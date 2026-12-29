// Limite les essais de codes promo par élève (anti-devinette). Redis si disponible, sinon mémoire
// de l'instance : limite partielle mais jamais bloquante pour un élève honnête.
import 'server-only';
import { redis } from '@/lib/server/redis';
import { RedisRateLimitStore } from '@/lib/server/rate-limit-store';

const WINDOW_MS = 60_000;
export const PROMO_CHECKS_PER_MINUTE = 15;
const memory = new Map<string, { hits: number; resetAt: number }>();

/** true = trop d'essais, refuser. */
export async function promoCheckLimited(userId: string, now = Date.now()): Promise<boolean> {
  if (redis) {
    try {
      const store = new RedisRateLimitStore({ redis, prefix: '', windowMs: WINDOW_MS });
      const { totalHits } = await store.increment(`rl:promo:${userId}`);
      return totalHits > PROMO_CHECKS_PER_MINUTE;
    } catch {
      /* repli sur la mémoire */
    }
  }
  const entry = memory.get(userId);
  if (!entry || entry.resetAt <= now) {
    memory.set(userId, { hits: 1, resetAt: now + WINDOW_MS });
    if (memory.size > 5000) memory.clear();
    return false;
  }
  entry.hits += 1;
  return entry.hits > PROMO_CHECKS_PER_MINUTE;
}
