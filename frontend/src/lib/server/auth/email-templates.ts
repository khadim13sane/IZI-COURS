// Source: RESEARCH.md Pattern 19 — D-15/D-16 email template factories.
// English by default (per D-15) — fork-edit to localize.
// Plain HTML (per D-16) — no MJML / React Email; per-project may swap.
//
// Phase 5's email-queue cron consumes outbox `email.*` events and calls these
// factories to produce the EmailJob row. Phase 1 just defines the factories
// and emits the outbox events.
//
// WR-03 — Defense-in-depth: ALL interpolated values in HTML strings MUST
// flow through `htmlEscape()`. The verification code is currently constrained
// to `[A-Z2-9]{8}` upstream (VERIFICATION_CODE_REGEX), so XSS is impossible
// today. But the function signature accepts `string` and future templates
// (e.g. password-changed notifications including the user's display name)
// will reuse this pattern — escape at the source so a careless add can't
// inject HTML. Plain-text body has no HTML interpretation, so no escape
// needed there.
//
// O1 audit fix — `expiresAt` is now threaded from the outbox payload so the
// rendered TTL matches `AUTH_VERIFICATION_TTL_MIN` (was hardcoded "15 minutes"
// which lied when operators tuned the env var).
import 'server-only';

export interface EmailTemplate {
  subject: string;
  html: string;
  text: string;
}

export interface VerificationEmailArgs {
  code: string;
  email: string;
  /** Optional ISO-8601 expiry; falls back to "soon" wording when omitted. */
  expiresAt?: string;
}

export interface ResetPasswordEmailArgs {
  code: string;
  email: string;
  /** Optional ISO-8601 expiry; falls back to "soon" wording when omitted. */
  expiresAt?: string;
}

/**
 * Minimal HTML escape for template interpolation. Covers the OWASP-recommended
 * five-character set (`& < > " '`). Apply to EVERY user-controlled (or
 * potentially user-controlled) value before interpolating into an HTML
 * template string.
 */
function htmlEscape(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Render the TTL window as "in N minutes" / "in N hours" — rounds to the
 * unit the user would actually read. Falls back to a vague "soon" when no
 * timestamp is provided or the parse fails (defensive: a malformed payload
 * should never break email rendering).
 *
 * Bias rounding toward the FLOOR so we never overstate the TTL: telling a
 * user "in 15 minutes" when 14m59s remain (and the code is about to expire)
 * leads to a frustrating retry loop. Floor it to "in 14 minutes" — they may
 * be earlier than promised, never later.
 */
function ttlWording(expiresAtIso: string | undefined): string {
  if (!expiresAtIso) return 'bientôt';
  const expiresMs = Date.parse(expiresAtIso);
  if (Number.isNaN(expiresMs)) return 'bientôt';
  const remainingMs = expiresMs - Date.now();
  if (remainingMs <= 0) return 'bientôt'; // expired by the time we render; pre-cron drift
  const minutes = Math.floor(remainingMs / 60_000);
  if (minutes < 1) return 'dans moins d’une minute';
  if (minutes < 60) return `dans ${minutes} minute${minutes === 1 ? '' : 's'}`;
  const hours = Math.floor(minutes / 60);
  return `dans ${hours} heure${hours === 1 ? '' : 's'}`;
}

// Daraji (DaradjiSN) est le projet ; izikit lui sert de serveur : les emails
// parlent à l'élève en français, au nom de DaradjiSN.
export interface AccountExistsEmailArgs {
  email: string;
}

const BRAND = 'DaradjiSN';

function codeEmail(code: string, intro: string, ttl: string): { html: string; text: string } {
  const safe = htmlEscape(code);
  const outro = `Ce code expire ${ttl}. Si tu n’es pas à l’origine de cette demande, ne tiens pas compte de cet email.`;
  return {
    html: `<p>Bonjour,</p><p>${intro} : <strong style="font-size:1.25em;letter-spacing:0.15em;">${safe}</strong></p><p>Saisis-le dans l’application ${BRAND}.</p><p>${outro}</p><p>L’équipe ${BRAND}</p>`,
    text: `Bonjour,\n\n${intro} : ${code}\n\nSaisis-le dans l’application ${BRAND}.\n\n${outro}\n\nL’équipe ${BRAND}`,
  };
}

export function verificationEmail(args: VerificationEmailArgs): EmailTemplate {
  return {
    subject: `Ton code de vérification ${BRAND}`,
    ...codeEmail(args.code, `Ton code de vérification ${BRAND} est`, ttlWording(args.expiresAt)),
  };
}

export function resetPasswordEmail(args: ResetPasswordEmailArgs): EmailTemplate {
  return {
    subject: `Réinitialise ton mot de passe ${BRAND}`,
    ...codeEmail(
      args.code,
      `Ton code pour choisir un nouveau mot de passe ${BRAND} est`,
      ttlWording(args.expiresAt),
    ),
  };
}

/**
 * Envoyé quand quelqu'un s'inscrit avec une adresse déjà vérifiée. La réponse
 * HTTP reste identique (pas d'énumération) : seul le propriétaire de l'adresse
 * apprend qu'il a déjà un compte.
 */
export function accountExistsEmail(_args: AccountExistsEmailArgs): EmailTemplate {
  const lines = [
    `Quelqu’un (sans doute toi) vient d’essayer de créer un compte ${BRAND} avec cette adresse email, mais tu as déjà un compte.`,
    `Pour y accéder, ouvre ${BRAND}, puis choisis « Se connecter ».`,
    `Si tu ne te souviens plus de ton mot de passe, choisis « Mot de passe oublié ? » : tu recevras un code pour en choisir un nouveau.`,
    `Si tu n’es pas à l’origine de cette demande, ne tiens pas compte de cet email : ton compte n’a pas été modifié.`,
  ];
  return {
    subject: `Tu as déjà un compte ${BRAND}`,
    html: `<p>Bonjour,</p>${lines.map((l) => `<p>${htmlEscape(l)}</p>`).join('')}<p>L’équipe ${BRAND}</p>`,
    text: `Bonjour,\n\n${lines.join('\n\n')}\n\nL’équipe ${BRAND}`,
  };
}

export interface PassExpiringEmailArgs {
  firstName: string | null;
  /** Fin du Pass (ISO). */
  expiresAt: string;
  /** 7d : premier rappel, 7 jours avant ; 1d : dernier rappel, la veille. */
  stage: '7d' | '1d';
  /** Page des tarifs de Daraji, ou null si CLIENT_APP_URL n'est pas défini. */
  renewUrl: string | null;
}

function dakarDate(iso: string, opts: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Dakar', ...opts }).format(
    new Date(iso),
  );
}

/** Rappel avant la fin du Pass : date de fin, et renouvellement anticipé sans perte de jours. */
export function passExpiringEmail(args: PassExpiringEmailArgs): EmailTemplate {
  const day = dakarDate(args.expiresAt, { day: 'numeric', month: 'long' });
  const full = dakarDate(args.expiresAt, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  const subject =
    args.stage === '1d'
      ? `Dernier rappel : ton Pass Daradji se termine le ${day}`
      : `Ton Pass Daradji se termine le ${day}`;
  const hello = args.firstName ? `Bonjour ${args.firstName},` : 'Bonjour,';
  const lines = [
    `Ton Pass Daradji reste actif jusqu’au ${full} (heure de Dakar). Ensuite, l’Assistant IA et les corrigés des TD et des annales seront de nouveau verrouillés.`,
    `Tu peux le renouveler dès maintenant : le nouveau Pass commencera à la fin de celui-ci, tu ne perds aucun jour.`,
  ];
  const how = args.renewUrl
    ? `Renouveler mon Pass : ${args.renewUrl}`
    : `Pour le renouveler, ouvre ${BRAND} puis choisis « Activer mon Pass ».`;
  const howHtml = args.renewUrl
    ? `<p><a href="${htmlEscape(args.renewUrl)}">Renouveler mon Pass</a></p><p>${htmlEscape(args.renewUrl)}</p>`
    : `<p>${htmlEscape(how)}</p>`;
  return {
    subject,
    html: `<p>${htmlEscape(hello)}</p>${lines.map((l) => `<p>${htmlEscape(l)}</p>`).join('')}${howHtml}<p>L’équipe ${BRAND}</p>`,
    text: `${hello}\n\n${lines.join('\n\n')}\n\n${how}\n\nL’équipe ${BRAND}`,
  };
}
