// Liste des élèves côté admin : état du Pass et filtres. Pas d'accès base ici.
import type { Prisma } from '@prisma/client';

export type PassState = 'active' | 'expired' | 'free';

interface PaidPeriod {
  status: string;
  currentPeriodEnd: Date;
}

/**
 * Gratuit : jamais de période payée. Actif : une période ACTIVE pas encore terminée.
 * Expiré : une période payée existe mais plus aucune n'est en cours (le statut ACTIVE
 * peut rester un moment après la date de fin, avant le passage à EXPIRED).
 */
export function passStateOf(
  subs: readonly PaidPeriod[] | undefined,
  now: Date = new Date(),
): { state: PassState; until: Date | null } {
  let latest: Date | null = null;
  for (const s of subs ?? []) {
    if (s.status !== 'ACTIVE' && s.status !== 'EXPIRED') continue;
    if (!latest || s.currentPeriodEnd > latest) latest = s.currentPeriodEnd;
  }
  if (!latest) return { state: 'free', until: null };
  const live = (subs ?? []).some((s) => s.status === 'ACTIVE' && s.currentPeriodEnd > now);
  return { state: live ? 'active' : 'expired', until: latest };
}

const PAID = ['ACTIVE', 'EXPIRED'];
const SINCE_DAYS = new Set([7, 30]);

/** Filtres de la liste (classe, série, Pass, date d'inscription) en clause Prisma. */
export function studentWhere(
  params: URLSearchParams,
  now: Date = new Date(),
): Prisma.UserWhereInput {
  const where: Prisma.UserWhereInput = {};
  const classId = params.get('classId')?.trim();
  const series = params.get('series')?.trim();
  if (classId || series) {
    where.studentProfile = {
      is: {
        ...(classId ? { classId } : {}),
        ...(series ? { seriesLabel: series } : {}),
      },
    };
  }
  const pass = params.get('pass');
  const activeNow = { status: 'ACTIVE', currentPeriodEnd: { gt: now } };
  if (pass === 'active') where.subscriptions = { some: activeNow };
  else if (pass === 'free') where.subscriptions = { none: { status: { in: PAID } } };
  else if (pass === 'expired') {
    where.AND = [
      { subscriptions: { some: { status: { in: PAID } } } },
      { subscriptions: { none: activeNow } },
    ];
  }
  const since = Number(params.get('since'));
  if (SINCE_DAYS.has(since)) {
    where.createdAt = { gte: new Date(now.getTime() - since * 86_400_000) };
  }
  return where;
}
