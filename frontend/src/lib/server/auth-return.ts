// Where the izikit auth pages (/login, /signup, /verify-email) send someone
// once signed in. Daraji opens /login?next=<its current page>; the person
// comes back to that exact page. The same validator as the Google sign-in
// (`isAllowedNext`) keeps it to APP_URL and the trusted Daraji origins.
import { clientAppHome } from '@/lib/client-app';
import { isAllowedNext } from '@/lib/server/oauth/error-redirect';
import { allowedOrigins } from '@/lib/server/cors';

export type AuthReturnEnv = { appUrl: string; clientAppUrl: string; origins: string[] };

export function authReturnTarget(next: string | undefined, env: AuthReturnEnv): string {
  const validated = env.appUrl ? isAllowedNext(next, env.appUrl, env.origins) : null;
  return validated ?? clientAppHome(env.clientAppUrl) ?? '/dashboard';
}

export function authReturnEnv(): AuthReturnEnv {
  return {
    appUrl: process.env.APP_URL ?? '',
    clientAppUrl: process.env.CLIENT_APP_URL ?? '',
    origins: allowedOrigins(),
  };
}

/** Reads `?next=` from a page's searchParams and resolves it. */
export function authReturnFromParams(raw: string | string[] | undefined): string {
  const next = Array.isArray(raw) ? raw[0] : raw;
  return authReturnTarget(next, authReturnEnv());
}
