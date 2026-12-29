// Codes promo du Pass : calcul de la réduction et contrôle d'un code.
// Le serveur relit toujours le code en base ; le navigateur ne fournit que le texte saisi.
import 'server-only';
import { prisma } from '@/lib/server/prisma';

/** Le prix final ne descend jamais sous ce plancher (FCFA). */
export const MIN_PRICE_FCFA = 100;
export const CODE_PATTERN = /^[A-Z0-9_-]{3,24}$/;
/** Une tentative en attente depuis moins de ce délai (30 min, durée d'une session Moneriz) réserve une place. */
const PENDING_HOLD_MS = 30 * 60 * 1000;

export type PromoKind = 'PERCENT' | 'FIXED';

/** Code saisi → forme enregistrée (majuscules), ou null s'il est invalide. */
export function normalizeCode(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const code = raw.trim().toUpperCase();
  return CODE_PATTERN.test(code) ? code : null;
}

/** Montant à payer et réduction accordée, plancher compris. */
export function applyDiscount(
  kind: PromoKind,
  value: number,
  baseAmount: number,
): { final: number; discount: number } {
  const raw =
    kind === 'PERCENT' ? Math.round((baseAmount * (100 - value)) / 100) : baseAmount - value;
  const final = Math.min(baseAmount, Math.max(MIN_PRICE_FCFA, raw));
  return { final, discount: baseAmount - final };
}

export type PromoRejection = 'UNKNOWN' | 'INACTIVE' | 'EXPIRED' | 'EXHAUSTED' | 'NO_EFFECT';

export const PROMO_MESSAGES: Record<PromoRejection, string> = {
  UNKNOWN: 'Ce code promo n’existe pas.',
  INACTIVE: 'Ce code promo n’est plus actif.',
  EXPIRED: 'Ce code promo a expiré.',
  EXHAUSTED: 'Ce code promo a atteint son nombre maximum d’utilisations.',
  NO_EFFECT: 'Ce code n’apporte aucune réduction sur cette formule.',
};

export type PromoResult =
  | {
      ok: true;
      promo: { id: string; code: string; kind: PromoKind; value: number };
      final: number;
      discount: number;
    }
  | { ok: false; reason: PromoRejection };

/**
 * Utilisations d'un code : Pass payés (ACTIVE ou EXPIRED), plus les paiements d'autres élèves
 * ouverts depuis moins de 30 min. Un paiement annulé ou remboursé libère sa place.
 * Les tentatives du même élève ne comptent pas : il peut reprendre son paiement.
 */
export async function promoUses(
  promoCodeId: string,
  userId: string | null,
  now: Date,
): Promise<number> {
  return prisma.subscription.count({
    where: {
      promoCodeId,
      OR: [
        { status: { in: ['ACTIVE', 'EXPIRED'] }, externalRef: { not: null } },
        {
          status: 'PENDING',
          createdAt: { gte: new Date(now.getTime() - PENDING_HOLD_MS) },
          ...(userId ? { userId: { not: userId } } : {}),
        },
      ],
    },
  });
}

export async function resolvePromo(input: {
  code: string;
  baseAmount: number;
  userId: string;
  now?: Date;
}): Promise<PromoResult> {
  const now = input.now ?? new Date();
  const code = normalizeCode(input.code);
  if (!code) return { ok: false, reason: 'UNKNOWN' };
  const row = await prisma.promoCode.findUnique({ where: { code } });
  if (!row) return { ok: false, reason: 'UNKNOWN' };
  if (!row.isActive) return { ok: false, reason: 'INACTIVE' };
  if (row.endsAt && row.endsAt.getTime() <= now.getTime()) return { ok: false, reason: 'EXPIRED' };
  if (row.maxUses !== null && (await promoUses(row.id, input.userId, now)) >= row.maxUses) {
    return { ok: false, reason: 'EXHAUSTED' };
  }
  const kind = row.kind as PromoKind;
  const { final, discount } = applyDiscount(kind, row.value, input.baseAmount);
  if (discount <= 0) return { ok: false, reason: 'NO_EFFECT' };
  return {
    ok: true,
    promo: { id: row.id, code: row.code, kind, value: row.value },
    final,
    discount,
  };
}
