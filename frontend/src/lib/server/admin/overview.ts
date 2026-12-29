// Vue d'ensemble de l'administration : périodes, seaux (jour, semaine, mois),
// séries sans trou et taux de conversion. Tout en UTC, sans dépendance.

export type OverviewPeriod = '7d' | '30d' | '90d' | '12m';

export interface Bucket {
  key: string;
  label: string;
}
export interface SeriesPoint extends Bucket {
  value: number;
}

const PERIODS: readonly OverviewPeriod[] = ['7d', '30d', '90d', '12m'];
const MONTH_INITIALS = 'JFMAMJJASOND';
const DAY_MS = 86_400_000;

export function parsePeriod(raw: string | null): OverviewPeriod {
  return PERIODS.find((p) => p === raw) ?? '30d';
}

const pad = (n: number): string => String(n).padStart(2, '0');
const dayStart = (d: Date): number => Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
const dayKey = (ms: number): string => new Date(ms).toISOString().slice(0, 10);
/** Lundi (minuit UTC) de la semaine de la date. */
const mondayOf = (d: Date): number => {
  const offset = (d.getUTCDay() + 6) % 7;
  return dayStart(d) - offset * DAY_MS;
};

export function buildBuckets(period: OverviewPeriod, now: Date): Bucket[] {
  if (period === '12m') {
    return Array.from({ length: 12 }, (_, i) => {
      const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11 + i, 1));
      return {
        key: `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`,
        label: MONTH_INITIALS.charAt(d.getUTCMonth()),
      };
    });
  }
  if (period === '90d') {
    const last = mondayOf(now);
    return Array.from({ length: 14 }, (_, i) => {
      const ms = last - (13 - i) * 7 * DAY_MS;
      const d = new Date(ms);
      return { key: dayKey(ms), label: `${pad(d.getUTCDate())}/${pad(d.getUTCMonth() + 1)}` };
    });
  }
  const days = period === '7d' ? 7 : 30;
  const today = dayStart(now);
  return Array.from({ length: days }, (_, i) => {
    const ms = today - (days - 1 - i) * DAY_MS;
    return { key: dayKey(ms), label: pad(new Date(ms).getUTCDate()) };
  });
}

/**
 * Début des chiffres clés. 7, 30 et 90 jours : fenêtre glissante « maintenant moins N jours »,
 * la même que le filtre Période de l'onglet Paiements (mêmes totaux). 12 mois : mois calendaires,
 * comme le graphique (l'onglet Paiements n'a pas de filtre 12 mois).
 */
export function kpiSince(period: OverviewPeriod, now: Date): Date {
  if (period === '12m') return periodStart(period, now);
  const days = period === '7d' ? 7 : period === '30d' ? 30 : 90;
  return new Date(now.getTime() - days * DAY_MS);
}

export function bucketKey(period: OverviewPeriod, date: Date): string {
  if (period === '12m') return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}`;
  if (period === '90d') return dayKey(mondayOf(date));
  return dayKey(dayStart(date));
}

export function periodStart(period: OverviewPeriod, now: Date): Date {
  const first = buildBuckets(period, now)[0]?.key ?? dayKey(dayStart(now));
  return new Date(first.length === 7 ? `${first}-01T00:00:00Z` : `${first}T00:00:00Z`);
}

export function fillSeries(
  buckets: readonly Bucket[],
  rows: readonly { key: string; value: number }[],
): SeriesPoint[] {
  const sums = new Map<string, number>();
  for (const r of rows) sums.set(r.key, (sums.get(r.key) ?? 0) + r.value);
  return buckets.map((b) => ({ ...b, value: sums.get(b.key) ?? 0 }));
}

export function conversionRate(payers: number, students: number): number | null {
  if (students <= 0) return null;
  return Math.round((payers / students) * 1000) / 10;
}

/** Nom affiché d'un compte : nom, sinon prénom et nom, sinon email. */
export function whoOf(u: {
  name: string | null;
  firstName: string | null;
  lastName: string | null;
  email: string;
}): string {
  const name = u.name?.trim();
  if (name) return name;
  const full = [u.firstName, u.lastName].filter(Boolean).join(' ').trim();
  return full || u.email;
}
