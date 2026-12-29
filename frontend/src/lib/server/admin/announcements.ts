// Annonces en bandeau : validation du contenu et choix de celles qu'un visiteur doit voir.
import 'server-only';
import { z } from 'zod';

export const AUDIENCES = ['ALL', 'PASS', 'NOPASS'] as const;
export type Audience = (typeof AUDIENCES)[number];

/** Lien interne de l'application (#/...) ou adresse https. Jamais javascript: ni http:. */
export function isSafeLink(value: string): boolean {
  if (value.startsWith('#/')) return true;
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

const link = z.string().trim().max(300).refine(isSafeLink, 'Lien invalide : #/… ou https://…');

const base = {
  title: z.string().trim().min(1).max(80),
  message: z.string().trim().min(1).max(300),
  audience: z.enum(AUDIENCES),
  startsAt: z.coerce.date(),
  isActive: z.boolean(),
};

export const CreateAnnouncement = z
  .object({
    ...base,
    linkUrl: link.nullish(),
    endsAt: z.coerce.date().nullish(),
  })
  .partial({ audience: true, startsAt: true, isActive: true })
  .strict()
  .refine((b) => !b.endsAt || !b.startsAt || b.endsAt > b.startsAt, {
    message: 'La fin doit suivre le début',
  });

export const UpdateAnnouncement = z
  .object({
    title: base.title,
    message: base.message,
    audience: base.audience,
    startsAt: base.startsAt,
    isActive: base.isActive,
    linkUrl: link.nullable(),
    endsAt: z.coerce.date().nullable(),
  })
  .partial()
  .strict()
  .refine((b) => Object.keys(b).length > 0, { message: 'Rien à modifier' })
  .refine((b) => !b.endsAt || !b.startsAt || b.endsAt > b.startsAt, {
    message: 'La fin doit suivre le début',
  });

export function visibleTo(audience: string, hasPass: boolean): boolean {
  return (
    audience === 'ALL' || (audience === 'PASS' && hasPass) || (audience === 'NOPASS' && !hasPass)
  );
}
