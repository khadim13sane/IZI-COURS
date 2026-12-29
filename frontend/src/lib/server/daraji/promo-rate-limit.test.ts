import { describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/server/redis', () => ({ redis: null }));

import { PROMO_CHECKS_PER_MINUTE, promoCheckLimited } from './promo-rate-limit';

describe('promoCheckLimited (sans Redis)', () => {
  it('laisse passer le quota par minute puis bloque, par élève, et repart après une minute', async () => {
    const t0 = 1_000_000;
    for (let i = 0; i < PROMO_CHECKS_PER_MINUTE; i += 1) {
      expect(await promoCheckLimited('u-a', t0 + i)).toBe(false);
    }
    expect(await promoCheckLimited('u-a', t0 + 100)).toBe(true);
    expect(await promoCheckLimited('u-b', t0 + 100)).toBe(false);
    expect(await promoCheckLimited('u-a', t0 + 61_000)).toBe(false);
  });
});
