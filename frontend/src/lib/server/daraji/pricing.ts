// Tarifs du Pass lus en base. Le serveur ne facture jamais un montant reçu du navigateur :
// il relit ici le prix et la durée de la formule choisie, puis les fige sur la souscription.
import 'server-only';
import { prisma } from '@/lib/server/prisma';
import { PLANS, PLAN_IDS, isPlanId, type Plan, type PlanId } from '@/lib/subscription-plans';

export interface PricedPlan extends Plan {
  badge: string | null;
  benefits: string[];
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
  if (!row) return fallback(id);
  if (!row.active) return null;
  return fromRow(row);
}

/** Formules proposées à l'élève (actives), de la plus courte à la plus longue. */
export async function listPublicPlans(): Promise<PricedPlan[]> {
  const rows = await prisma.pricingPlan.findMany({ orderBy: { durationDays: 'asc' } });
  // Tarifs d'origine seulement si la table est vide (base non migrée) ; des formules
  // toutes désactivées donnent une liste vide, pas les anciens tarifs.
  if (!rows || rows.length === 0) return PLAN_IDS.map(fallback);
  return rows
    .filter((r) => r.active)
    .map(fromRow)
    .filter((p): p is PricedPlan => p !== null);
}
