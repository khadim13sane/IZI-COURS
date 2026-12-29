// Réglages du site : maintenance, email de support, liens CGU et confidentialité.
// Stockés dans AppSetting. Une valeur absente = non renseignée (jamais de valeur inventée).
import 'server-only';
import { z } from 'zod';
import { prisma } from '@/lib/server/prisma';
import { isSafeLink } from '@/lib/server/admin/announcements';

export const SETTING_KEYS = {
  maintenance: 'site.maintenance',
  supportEmail: 'site.supportEmail',
  cguUrl: 'site.cguUrl',
  privacyUrl: 'site.privacyUrl',
} as const;

export type SiteSettings = {
  maintenance: boolean;
  supportEmail: string | null;
  cguUrl: string | null;
  privacyUrl: string | null;
};

export const DEFAULT_SETTINGS: SiteSettings = {
  maintenance: false,
  supportEmail: null,
  cguUrl: null,
  privacyUrl: null,
};

/** Lecture tolérante : si la base ne répond pas, le site reste ouvert et sans liens. */
export async function readSiteSettings(): Promise<SiteSettings> {
  try {
    const rows = await prisma.appSetting.findMany({
      where: { key: { in: Object.values(SETTING_KEYS) } },
      select: { key: true, value: true },
    });
    const map = new Map(rows.map((r) => [r.key, r.value]));
    const text = (k: string) => {
      const v = map.get(k);
      return v ? v : null;
    };
    return {
      maintenance: map.get(SETTING_KEYS.maintenance) === 'true',
      supportEmail: text(SETTING_KEYS.supportEmail),
      cguUrl: text(SETTING_KEYS.cguUrl),
      privacyUrl: text(SETTING_KEYS.privacyUrl),
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

const url = z.string().trim().max(300).refine(isSafeLink, 'Lien invalide : #/… ou https://…');

/** Chaîne vide ou null = effacer le réglage. */
export const UpdateSettings = z
  .object({
    maintenance: z.boolean(),
    supportEmail: z.union([z.string().trim().email().max(120), z.literal(''), z.null()]),
    cguUrl: z.union([url, z.literal(''), z.null()]),
    privacyUrl: z.union([url, z.literal(''), z.null()]),
  })
  .partial()
  .strict()
  .refine((v) => Object.keys(v).length > 0, 'Aucun changement');
