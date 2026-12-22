// Plans de souscription — source unique pour l'API et les pages.
// Prix en FCFA (XOF) par mois. Modifier ici pour changer l'offre.
export const PLAN_IDS = ['FREE', 'PRO', 'BUSINESS'] as const;
export type PlanId = (typeof PLAN_IDS)[number];

export interface Plan {
  id: PlanId;
  name: string;
  priceXof: number;
  features: string[];
}

export const PLANS: Record<PlanId, Plan> = {
  FREE: {
    id: 'FREE',
    name: 'Gratuit',
    priceXof: 0,
    features: ['1 projet', '100 Mo de fichiers', 'Notifications dans l’app'],
  },
  PRO: {
    id: 'PRO',
    name: 'Pro',
    priceXof: 5000,
    features: ['10 projets', '5 Go de fichiers', 'Notifications par email', 'Support prioritaire'],
  },
  BUSINESS: {
    id: 'BUSINESS',
    name: 'Business',
    priceXof: 15000,
    features: [
      'Projets illimités',
      '50 Go de fichiers',
      'Équipe multi-utilisateurs',
      'Support dédié',
    ],
  },
};

export const PERIOD_DAYS = 30;
