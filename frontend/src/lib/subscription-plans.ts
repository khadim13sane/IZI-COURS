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
    amountFcfa: 100, // TEMPORAIRE : test Moneriz en production (minimum Moneriz 100 F), remettre 2000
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
  ANNUAL: { id: 'ANNUAL', label: 'Pass annuel', amountFcfa: 15000, days: 365, periodLabel: '/an' },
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
