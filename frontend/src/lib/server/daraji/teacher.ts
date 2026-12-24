// Espace prof de Daraji : règles partagées par les routes devoirs et copies.
import 'server-only';
import { redis } from '@/lib/server/redis';
import { createEmailLimiter } from '@/lib/server/middleware/rate-limit-by-email';

/** Codes de devoir générés par Daraji (`dev-xxxxxxxx`). */
export const ASSIGNMENT_CODE_RE = /^[A-Za-z0-9_-]{4,64}$/;

// Sans email, ces limiteurs comptent par adresse IP (invités acceptés).
export const assignmentLimiter = createEmailLimiter(redis ? { redis } : {}, {
  bucket: 'daraji:assignments',
  windowMs: 60 * 60 * 1000,
  max: 20,
  code: 'TOO_MANY_ASSIGNMENTS',
  message: 'Trop de devoirs créés depuis cette connexion. Réessaie dans une heure.',
});

export const submissionLimiter = createEmailLimiter(redis ? { redis } : {}, {
  bucket: 'daraji:submissions',
  windowMs: 60 * 60 * 1000,
  max: 60,
  code: 'TOO_MANY_SUBMISSIONS',
  message: 'Trop de copies envoyées depuis cette connexion. Réessaie dans une heure.',
});
