// OAUTH-02 + OAUTH-03 — GET /api/auth/oauth/google/callback
//
// Sequence (from RESEARCH.md Pattern 3):
//   1. Provider env check         → OAUTH_PROVIDER_DISABLED
//   2. Read state + PKCE + next cookies (cleared on every exit branch)
//   3. State match strict equality → OAUTH_STATE_MISMATCH on any failure
//   4. validateAuthorizationCode(code, codeVerifier)
//      - OAuth2RequestError       → OAUTH_CODE_EXCHANGE_FAILED
//      - other thrown errors      → OAUTH_GENERIC + log.error
//   5. decodeIdToken(tokens.idToken()) — Pitfall 1: idToken is a METHOD, not a property
//   6. claims.email_verified !== true → GOOGLE_EMAIL_NOT_VERIFIED (CRITICAL — D-05)
//   7. Find-or-create:
//      a. OAuthAccount.findUnique({ provider_providerAccountId }) — returning user
//      b. else User.findUnique({ email }) — D-01 silent linking; leave User.name/avatarUrl untouched
//      c. else $transaction → User + OAuthAccount; isNewUser = true
//   8. setAuthCookies(access, refresh) + setCsrfCookie() — same as verify-email
//   9. If isNewUser: createNotification(prisma, welcomeNotification(userId, email)) — NOTIF-05 invariant
//   10. Consume app-oauth-next cookie (re-validate same-origin); fall back to APP_URL
//   11. Clear ephemeral cookies; 302 redirect
export const runtime = 'nodejs';

import 'server-only';
import { clientAppHome } from '@/lib/client-app';
import { NextResponse, type NextRequest } from 'next/server';
import { OAuth2RequestError } from 'arctic';
import { cookies } from 'next/headers';
import { tryCreateGoogleProvider, decodeIdToken } from '@/lib/server/oauth/google';
import {
  redirectToAuthError,
  isAllowedNext,
  clientErrorTarget,
  type OAuthErrorCode,
} from '@/lib/server/oauth/error-redirect';
import { allowedOrigins } from '@/lib/server/cors';
import {
  setAuthCookies,
  setCsrfCookie,
  createAccessToken,
  createRefreshToken,
  verifyToken,
  COOKIE_NAME,
} from '@/lib/server/auth';
import { prisma } from '@/lib/server/prisma';
import { createNotification } from '@/lib/server/notifications';
import { welcomeNotification } from '@/lib/server/notifications/templates';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';
import { log } from '@/lib/server/observability/log';

const COOKIE_PREFIX = process.env.COOKIE_PREFIX || 'app';
const OAUTH_STATE_COOKIE = `${COOKIE_PREFIX}-oauth-state`;
const OAUTH_PKCE_COOKIE = `${COOKIE_PREFIX}-oauth-pkce`;
const OAUTH_NEXT_COOKIE = `${COOKIE_PREFIX}-oauth-next`;
// Destination déjà validée d'une connexion réussie, gardée 2 minutes : un second
// retour Google (double clic sur le compte) renvoie là au lieu d'une page d'erreur.
const OAUTH_DONE_COOKIE = `${COOKIE_PREFIX}-oauth-done`;
const OAUTH_DONE_MAX_AGE = 120;

function isProd(): boolean {
  return process.env.NODE_ENV === 'production';
}

async function clearEphemeralCookies(): Promise<void> {
  const store = await cookies();
  const expireOpts = {
    httpOnly: true,
    secure: isProd(),
    sameSite: 'lax' as const,
    path: '/api/auth/oauth',
    maxAge: 0,
  };
  store.set(OAUTH_STATE_COOKIE, '', expireOpts);
  store.set(OAUTH_PKCE_COOKIE, '', expireOpts);
  store.set(OAUTH_NEXT_COOKIE, '', expireOpts);
}

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const appUrl = process.env.APP_URL ?? '';
    const redirectOpts = appUrl ? { appUrl } : {};

    const url = req.nextUrl;
    const code = url.searchParams.get('code');
    const state = url.searchParams.get('state');
    const store = await cookies();
    const stateCookie = store.get(OAUTH_STATE_COOKIE)?.value;
    const pkceCookie = store.get(OAUTH_PKCE_COOKIE)?.value;
    const nextCookie = store.get(OAUTH_NEXT_COOKIE)?.value;

    // Connexion partie de Daraji : l'erreur revient sur Daraji ; sinon page d'erreur d'izikit.
    const fail = (errorCode: OAuthErrorCode): NextResponse => {
      const back = clientErrorTarget(
        nextCookie,
        appUrl || req.nextUrl.origin,
        allowedOrigins(),
        errorCode,
      );
      if (back) return NextResponse.redirect(back, 302);
      // Daraji défini (CLIENT_APP_URL) : l'erreur y revient toujours, même quand
      // Daraji et izikit partagent l'adresse (daradjisn.com) ou que la connexion
      // a commencé ailleurs (pas de cookie next). La page /auth/error d'izikit
      // n'est pas servie sur le domaine de Daraji.
      const daraji = clientAppHome(process.env.CLIENT_APP_URL);
      if (daraji) {
        return NextResponse.redirect(
          `${new URL(daraji).origin}/#/compte?authError=${encodeURIComponent(errorCode)}`,
          302,
        );
      }
      return redirectToAuthError(errorCode, redirectOpts);
    };

    const provider = tryCreateGoogleProvider();
    if (!provider) {
      await clearEphemeralCookies();
      return fail('OAUTH_PROVIDER_DISABLED');
    }

    if (!code || !state || !stateCookie || !pkceCookie || state !== stateCookie) {
      await clearEphemeralCookies();
      // Retour en double après une connexion réussie : la session existe déjà,
      // on ne crée rien, on renvoie seulement vers la destination re-validée.
      const doneCookie = store.get(OAUTH_DONE_COOKIE)?.value;
      const accessCookie = store.get(COOKIE_NAME)?.value;
      if (doneCookie && accessCookie && (await verifyToken(accessCookie))) {
        const baseUrl = appUrl || req.nextUrl.origin;
        const again = isAllowedNext(doneCookie, baseUrl, allowedOrigins());
        if (again) return NextResponse.redirect(again, 302);
      }
      return fail('OAUTH_STATE_MISMATCH');
    }

    let tokens: { idToken: () => string };
    try {
      tokens = (await provider.client.validateAuthorizationCode(code, pkceCookie)) as {
        idToken: () => string;
      };
    } catch (err) {
      await clearEphemeralCookies();
      if (err instanceof OAuth2RequestError) {
        log.warn('oauth.callback: code exchange failed', {
          code: err.code,
          description: err.description,
        });
        return fail('OAUTH_CODE_EXCHANGE_FAILED');
      }
      log.error('oauth.callback: unexpected error', { err: String(err) });
      return fail('OAUTH_GENERIC');
    }

    // Pitfall 1: idToken is a METHOD, not a property.
    const idToken = tokens.idToken();
    const claims = decodeIdToken(idToken);

    if (claims.email_verified !== true) {
      await clearEphemeralCookies();
      log.warn('oauth.callback: email_verified=false rejected', { sub: claims.sub });
      return fail('GOOGLE_EMAIL_NOT_VERIFIED');
    }

    // ───── Find-or-create ─────────────────────────────────────────────────
    let userId: string;
    let isNewUser = false;
    const existingByProvider = await prisma.oAuthAccount.findUnique({
      where: {
        provider_providerAccountId: { provider: 'google', providerAccountId: claims.sub },
      },
      select: { userId: true },
    });
    if (existingByProvider) {
      userId = existingByProvider.userId;
    } else {
      const normalizedEmail = claims.email.toLowerCase();
      const existingByEmail = await prisma.user.findUnique({
        where: { email: normalizedEmail },
        select: { id: true },
      });
      if (existingByEmail) {
        // D-01 silent linking — leave User.name/avatarUrl untouched
        // (T-02-OAUTH-NAME-OVERWRITE mitigation).
        await prisma.oAuthAccount.create({
          data: {
            userId: existingByEmail.id,
            provider: 'google',
            providerAccountId: claims.sub,
          },
        });
        userId = existingByEmail.id;
      } else {
        // D-02 create path — User + OAuthAccount in a single $transaction
        const created = await prisma.$transaction(async (tx) => {
          const newUser = await tx.user.create({
            data: {
              email: normalizedEmail,
              emailVerifiedAt: new Date(),
              name: claims.name ?? null,
              avatarUrl: claims.picture ?? null,
              passwordHash: null,
            },
            select: { id: true },
          });
          await tx.oAuthAccount.create({
            data: {
              userId: newUser.id,
              provider: 'google',
              providerAccountId: claims.sub,
            },
          });
          return newUser;
        });
        userId = created.id;
        isNewUser = true;
      }
    }

    // ───── Issue session cookies (mirrors verify-email/route.ts) ──────────
    const u = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, tokenVersion: true },
    });
    if (!u) {
      // Defensive — should never happen since we just created/linked.
      await clearEphemeralCookies();
      log.error('oauth.callback: user disappeared after create', { userId });
      return fail('OAUTH_GENERIC');
    }
    const access = await createAccessToken({
      sub: u.id,
      email: u.email,
      tokenVersion: u.tokenVersion,
    });
    const refresh = await createRefreshToken(u.id, u.tokenVersion);
    await setAuthCookies(access, refresh);
    await setCsrfCookie();

    // D-03: welcome notification on first OAuth account creation.
    // NOTIF-05 invariant — go through createNotification (never prisma.notification.create directly).
    if (isNewUser) {
      await createNotification(prisma, welcomeNotification(u.id, u.email));
    }

    // Consume next cookie (defense-in-depth re-validation: APP_URL origin or a
    // trusted front-end origin from ALLOWED_ORIGINS; the #hash is kept for
    // hash-routed clients such as Daraji). NextResponse.redirect needs an
    // absolute URL, so without APP_URL we fall back to the request origin.
    const baseUrl = appUrl || req.nextUrl.origin;
    const validated = nextCookie ? isAllowedNext(nextCookie, baseUrl, allowedOrigins()) : null;
    // Without a next cookie a sign-in lands on Daraji (CLIENT_APP_URL) when set:
    // students stay on Daraji, admins reach izikit from its own /login page.
    const target =
      validated ?? clientAppHome(process.env.CLIENT_APP_URL) ?? new URL('/', baseUrl).toString();

    await clearEphemeralCookies();
    store.set(OAUTH_DONE_COOKIE, target, {
      httpOnly: true,
      secure: isProd(),
      sameSite: 'lax',
      path: '/api/auth/oauth',
      maxAge: OAUTH_DONE_MAX_AGE,
    });
    log.info('oauth.callback: success', { userId: u.id, isNewUser });
    return NextResponse.redirect(target, 302);
  });
}
