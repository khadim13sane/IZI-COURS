// Codes promo : validation de ce que l'administration saisit.
import 'server-only';
import { z } from 'zod';
import { CODE_PATTERN } from '@/lib/server/daraji/promo';

const code = z
  .string()
  .trim()
  .transform((s) => s.toUpperCase())
  .refine((c) => CODE_PATTERN.test(c), 'Code : 3 à 24 caractères, lettres, chiffres, - ou _.');

const maxUses = z.number().int().min(1, 'Au moins 1 utilisation.').max(100000);
const endsAt = z.coerce.date();

export const CreatePromo = z
  .object({
    code,
    kind: z.enum(['PERCENT', 'FIXED']),
    value: z.number().int().min(1),
    maxUses: maxUses.nullish(),
    endsAt: endsAt.nullish(),
  })
  .strict()
  .superRefine((v, ctx) => {
    if (v.kind === 'PERCENT' && v.value > 90)
      ctx.addIssue({ code: 'custom', path: ['value'], message: 'Pourcentage : 1 à 90.' });
    if (v.kind === 'FIXED' && (v.value < 100 || v.value > 100000))
      ctx.addIssue({
        code: 'custom',
        path: ['value'],
        message: 'Montant fixe : de 100 à 100 000 F.',
      });
    if (v.endsAt && v.endsAt.getTime() <= Date.now())
      ctx.addIssue({
        code: 'custom',
        path: ['endsAt'],
        message: 'La date de fin est déjà passée.',
      });
  });

/** Le code, le type et la valeur ne changent plus après la création : l'historique reste lisible. */
export const UpdatePromo = z
  .object({
    isActive: z.boolean(),
    maxUses: maxUses.nullable(),
    endsAt: endsAt.nullable(),
  })
  .partial()
  .strict()
  .refine((v) => Object.keys(v).length > 0, 'Aucun changement');
