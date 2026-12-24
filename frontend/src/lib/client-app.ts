// izikit complements Daraji: students live on Daraji (CLIENT_APP_URL), only
// admins use the izikit pages.

/** Daraji's home URL, or null when CLIENT_APP_URL is unset or malformed. */
export function clientAppHome(clientAppUrl: string | undefined): string | null {
  if (!clientAppUrl) return null;
  try {
    return new URL('/', clientAppUrl).toString();
  } catch {
    return null;
  }
}

/** Where to send a signed-in user, or null to keep them on izikit (admins). */
export function studentRedirectTarget(role: string, clientAppUrl: string | undefined): string | null {
  if (role === 'ADMIN' || role === 'SUPERADMIN') return null;
  return clientAppHome(clientAppUrl);
}
