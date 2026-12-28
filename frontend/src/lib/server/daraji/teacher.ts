// Espace prof de Daraji : règles partagées par les routes devoirs et copies.
import 'server-only';
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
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

/** Nouvelle clé secrète de prof : remise une seule fois, seule son empreinte est stockée. */
export function newTeacherKey(): { key: string; hash: string } {
  const key = randomBytes(24).toString('base64url');
  return { key, hash: hashTeacherKey(key) };
}

export function hashTeacherKey(key: string): string {
  return createHash('sha256').update(key).digest('hex');
}

/** Vrai si `key` correspond à l'empreinte stockée (comparaison à temps constant). */
export function teacherKeyMatches(key: string | undefined, hash: string | null): boolean {
  if (!key || !hash) return false;
  const a = Buffer.from(hashTeacherKey(key), 'hex');
  const b = Buffer.from(hash, 'hex');
  return a.length === b.length && timingSafeEqual(a, b);
}
