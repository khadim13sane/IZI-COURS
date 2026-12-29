// Onglet Paiements : libellés, filtres, commission et export CSV.
// Un « paiement » est une souscription ; il est confirmé seulement quand le prestataire a fourni
// sa référence (`externalRef`). Une activation manuelle n'a pas de référence : elle ne compte
// pas dans les revenus.
import type { Prisma } from '@prisma/client';

export const COMMISSION_RATE = 0.05;
const PLANS = ['MONTHLY', 'QUARTERLY', 'ANNUAL'];
const STATUSES = ['PENDING', 'ACTIVE', 'EXPIRED', 'FAILED', 'CANCELED'];
const DAYS = [7, 30, 90];

export function paymentLabelOf(sub: { status: string; externalRef: string | null }): string {
  switch (sub.status) {
    case 'ACTIVE':
    case 'EXPIRED':
      return sub.externalRef ? 'Payé' : 'Activé à la main';
    case 'PENDING':
      return 'En attente';
    case 'FAILED':
      return 'Échoué';
    case 'CANCELED':
      // payment.reversed et annulation admin donnent le même statut : on ne peut pas les distinguer.
      return 'Annulé ou remboursé';
    default:
      return sub.status;
  }
}

export function paymentsWhere(params: URLSearchParams, now: Date): Prisma.SubscriptionWhereInput {
  const where: Prisma.SubscriptionWhereInput = {};
  const plan = params.get('plan');
  if (plan && PLANS.includes(plan)) where.plan = plan;
  const status = params.get('status');
  if (status === 'PAID') {
    where.status = { in: ['ACTIVE', 'EXPIRED'] };
    where.externalRef = { not: null };
  } else if (status && STATUSES.includes(status)) {
    where.status = status;
  }
  const days = Number(params.get('days'));
  if (DAYS.includes(days)) where.createdAt = { gte: new Date(now.getTime() - days * 86_400_000) };
  return where;
}

/** Filtre des paiements encaissés (base du brut). */
export const PAID_WHERE: Prisma.SubscriptionWhereInput = {
  status: { in: ['ACTIVE', 'EXPIRED'] },
  externalRef: { not: null },
};

export function revenueFrom(gross: number): { gross: number; commission: number; net: number } {
  const commission = Math.round(gross * COMMISSION_RATE);
  return { gross, commission, net: gross - commission };
}

export function csvCell(value: unknown): string {
  let text = value === null || value === undefined ? '' : String(value);
  // Évite qu'un tableur exécute une cellule commençant par = + - @ comme une formule.
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export interface CsvRow {
  date: string;
  eleve: string;
  formule: string;
  montant: number;
  fournisseur: string;
  statut: string;
}

export function toCsv(rows: CsvRow[]): string {
  const lines = ['date,eleve,formule,montant_fcfa,fournisseur,statut'];
  for (const r of rows) {
    lines.push(
      [r.date, r.eleve, r.formule, r.montant, r.fournisseur, r.statut].map(csvCell).join(','),
    );
  }
  return `\uFEFF${lines.join('\r\n')}\r\n`;
}
