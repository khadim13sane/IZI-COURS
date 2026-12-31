// Formules du Pass Daraji — source unique pour l'API et les pages.
// Prix en FCFA (XOF) pour toute la période. Modifier ici pour changer l'offre.
export const PLAN_IDS = ['MONTHLY', 'QUARTERLY', 'ANNUAL'] as const;
export type PlanId = (typeof PLAN_IDS)[number];

export interface Plan {
  id: PlanId;
  label: string;
  amountFcfa: number;
  days: number;
  /** Libellé de la période, pour l'affichage (« /mois »…). */
  periodLabel: string;
}

export const PLANS: Record<PlanId, Plan> = {
  MONTHLY: {
    id: 'MONTHLY',
    label: 'Pass mensuel',
    amountFcfa: 2000,
    days: 30,
    periodLabel: '/mois',
  },
  QUARTERLY: {
    id: 'QUARTERLY',
    label: 'Pass trimestriel',
    amountFcfa: 5000,
    days: 90,
    periodLabel: '/3 mois',
  },
  ANNUAL: {
    id: 'ANNUAL',
    label: 'Année scolaire',
    amountFcfa: 14000,
    days: 365,
    periodLabel: '/an',
  },
};

/** Ce que débloque le Pass, quelle que soit la formule. */
export const PASS_FEATURES = [
  'Assistant IA Daradji illimité',
  'Corrigés détaillés de tous les TD',
  'Corrigés des annales',
];

export function isPlanId(value: string): value is PlanId {
  return (PLAN_IDS as readonly string[]).includes(value);
}

/** Durée d'une formule en jours ; 30 pour une formule inconnue (anciennes lignes). */
export function planDays(plan: string): number {
  return isPlanId(plan) ? PLANS[plan].days : 30;
}

/**
 * Durée à appliquer à l'activation : celle figée sur la souscription quand elle existe
 * (entier positif), sinon celle de la formule (anciennes lignes).
 */
export function frozenDays(durationDays: number | null | undefined, plan: string): number {
  return Number.isInteger(durationDays) && (durationDays as number) > 0
    ? (durationDays as number)
    : planDays(plan);
}
