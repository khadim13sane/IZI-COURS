// izikit complements Daraji: students and admins alike live on Daraji
// (CLIENT_APP_URL). The izikit pages stay reachable only when CLIENT_APP_URL is
// empty, i.e. while developing izikit alone.

/** Daraji's home URL, or null when CLIENT_APP_URL is unset or malformed. */
export function clientAppHome(clientAppUrl: string | undefined): string | null {
  if (!clientAppUrl) return null;
  try {
    return new URL('/', clientAppUrl).toString();
  } catch {
    return null;
  }
}

/** Where to send a signed-in user, whatever their role, or null to stay on izikit. */
export function clientRedirectTarget(clientAppUrl: string | undefined): string | null {
  return clientAppHome(clientAppUrl);
}
