// Saison du Pass « Année scolaire » : date de rentrée et fin d'accès, modifiables dans l'admin.
// L'offre annuelle n'est vendue que de la rentrée jusqu'à fin février ; les Pass vendus s'arrêtent
// tous à la même date. Tout est relu en base ici : le navigateur n'envoie jamais ces valeurs.
// Dates stockées en AAAA-MM-JJ dans AppSetting, lues en UTC (le Sénégal est à UTC+0).
import 'server-only';
import { z } from 'zod';
import { prisma } from '@/lib/server/prisma';

export const SEASON_KEYS = {
  seasonStart: 'pass.seasonStart',
  accessEnd: 'pass.accessEnd',
} as const;

export interface PassSeason {
  /** Date de rentrée (AAAA-MM-JJ), ou null si elle n'est pas renseignée. */
  seasonStart: string | null;
  /** Dernier jour d'accès (AAAA-MM-JJ), ou null. */
  accessEnd: string | null;
}

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Date AAAA-MM-JJ valide (le 2027-02-30 est refusé), sinon null. */
export function parseDay(value: string | null | undefined): Date | null {
  if (!value || !DAY_RE.test(value)) return null;
  const d = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== value ? null : d;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Dernier instant du jour indiqué : l'accès dure jusqu'au soir de cette date. */
export function endOfDay(value: string): Date | null {
  const d = parseDay(value);
  return d ? new Date(d.getTime() + DAY_MS - 1) : null;
}

/** Dernier jour de février qui suit la rentrée (ou le même février si la rentrée est en janvier-février). */
export function salesClose(seasonStart: string): Date | null {
  const d = parseDay(seasonStart);
  if (!d) return null;
  const year = d.getUTCMonth() >= 2 ? d.getUTCFullYear() + 1 : d.getUTCFullYear();
  // Jour 0 de mars = dernier jour de février (28 ou 29).
  return new Date(Date.UTC(year, 2, 1) - 1);
}

/** Durée minimale d'accès entre la fermeture des ventes (fin février) et la fin d'accès. */
export const MIN_ACCESS_AFTER_SALES_DAYS = 60;

/** Vrai si la fin d'accès laisse au moins 60 jours après la fermeture des ventes. */
export function accessEndLongEnough(seasonStart: string, accessEnd: string): boolean {
  const close = salesClose(seasonStart);
  const end = endOfDay(accessEnd);
  if (!close || !end) return false;
  return end.getTime() >= close.getTime() + MIN_ACCESS_AFTER_SALES_DAYS * DAY_MS;
}

export interface AnnualOffer {
  open: boolean;
  /** Fin d'accès à figer sur le paiement (instant), quand l'offre est ouverte. */
  accessEndsAt: Date | null;
}

/** L'offre annuelle est ouverte de la rentrée à fin février, tant que la fin d'accès est à venir. */
export function annualOffer(season: PassSeason, now: Date = new Date()): AnnualOffer {
  const start = parseDay(season.seasonStart);
  const end = season.accessEnd ? endOfDay(season.accessEnd) : null;
  const close = season.seasonStart ? salesClose(season.seasonStart) : null;
  if (!start || !end || !close) return { open: false, accessEndsAt: null };
  // Garde-fou : un réglage incohérent (fin d'accès trop proche de la vente) ferme l'offre.
  const open =
    now >= start &&
    now <= close &&
    now < end &&
    accessEndLongEnough(season.seasonStart as string, season.accessEnd as string);
  return { open, accessEndsAt: open ? end : null };
}

/** Lecture tolérante : valeur absente ou illisible = non renseignée (l'offre annuelle reste fermée). */
export async function readPassSeason(): Promise<PassSeason> {
  const rows = await prisma.appSetting.findMany({
    where: { key: { in: Object.values(SEASON_KEYS) } },
    select: { key: true, value: true },
  });
  const map = new Map(rows.map((r) => [r.key, r.value]));
  const day = (k: string) => {
    const v = map.get(k) ?? null;
    return parseDay(v) ? v : null;
  };
  return { seasonStart: day(SEASON_KEYS.seasonStart), accessEnd: day(SEASON_KEYS.accessEnd) };
}

const day = z
  .string()
  .regex(DAY_RE, 'Date invalide')
  .refine((v) => parseDay(v) !== null, 'Date invalide');

/** Corps du PUT admin : les deux dates ensemble, la fin d'accès après la rentrée et à venir. */
export const UpdateSeason = z
  .object({ seasonStart: day, accessEnd: day })
  .strict()
  .refine((v) => v.accessEnd > v.seasonStart, {
    message: 'La fin d’accès doit être après la date de rentrée.',
    path: ['accessEnd'],
  })
  .refine((v) => v.accessEnd <= v.seasonStart || accessEndLongEnough(v.seasonStart, v.accessEnd), {
    message: `La fin d’accès doit tomber au moins ${MIN_ACCESS_AFTER_SALES_DAYS} jours après la fin des ventes (fin février).`,
    path: ['accessEnd'],
  });
