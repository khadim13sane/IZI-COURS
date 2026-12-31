// Tarifs du Pass lus en base. Le serveur ne facture jamais un montant reçu du navigateur :
// il relit ici le prix et la durée de la formule choisie, puis les fige sur la souscription.
import 'server-only';
import { prisma } from '@/lib/server/prisma';
import { PLANS, PLAN_IDS, isPlanId, type Plan, type PlanId } from '@/lib/subscription-plans';
import { annualOffer, readPassSeason } from '@/lib/server/daraji/pass-season';

export interface PricedPlan extends Plan {
  badge: string | null;
  benefits: string[];
  /** Année scolaire : date de fin d'accès fixe, relue en base. Absent pour les autres formules. */
  accessEndsAt?: Date;
}

interface PricingRow {
  code: string;
  name: string;
  priceFcfa: number;
  durationDays: number;
  badge: string | null;
  benefits: string[];
}

function fromRow(row: PricingRow): PricedPlan | null {
  if (!isPlanId(row.code)) return null;
  return {
    id: row.code,
    label: row.name,
    amountFcfa: row.priceFcfa,
    days: row.durationDays,
    periodLabel: PLANS[row.code].periodLabel,
    badge: row.badge,
    benefits: row.benefits,
  };
}

const fallback = (id: PlanId): PricedPlan => ({ ...PLANS[id], badge: null, benefits: [] });

/**
 * Formule à facturer, ou null si elle est désactivée. Une ligne absente (base non migrée)
 * retombe sur les tarifs d'origine plutôt que de bloquer les paiements.
 */
export async function getCheckoutPlan(id: PlanId): Promise<PricedPlan | null> {
  const row = await prisma.pricingPlan.findUnique({ where: { code: id } });
  const plan = !row ? fallback(id) : row.active ? fromRow(row) : null;
  if (!plan || id !== 'ANNUAL') return plan;
  // Année scolaire : vendue de la rentrée à fin février seulement, avec une fin d'accès fixe.
  const offer = annualOffer(await readPassSeason());
  return offer.open && offer.accessEndsAt ? { ...plan, accessEndsAt: offer.accessEndsAt } : null;
}

/** Formules proposées à l'élève (actives), de la plus courte à la plus longue. */
export async function listPublicPlans(): Promise<PricedPlan[]> {
  const rows = await prisma.pricingPlan.findMany({ orderBy: { durationDays: 'asc' } });
  // Tarifs d'origine seulement si la table est vide (base non migrée) ; des formules
  // toutes désactivées donnent une liste vide, pas les anciens tarifs.
  const plans =
    !rows || rows.length === 0
      ? PLAN_IDS.map(fallback)
      : rows
          .filter((r) => r.active)
          .map(fromRow)
          .filter((p): p is PricedPlan => p !== null);
  if (!plans.some((p) => p.id === 'ANNUAL')) return plans;
  const offer = annualOffer(await readPassSeason());
  return plans.flatMap((p) => {
    if (p.id !== 'ANNUAL') return [p];
    return offer.open && offer.accessEndsAt ? [{ ...p, accessEndsAt: offer.accessEndsAt }] : [];
  });
}
