/**
 * Whether "Continuer avec Google" can work: the same three variables
 * `tryCreateGoogleProvider()` needs. Auth pages read this on the server so
 * they never show a button that would lead to a 404.
 */
export function isGoogleSignInConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID &&
    process.env.GOOGLE_CLIENT_SECRET &&
    process.env.GOOGLE_REDIRECT_URI,
  );
}
