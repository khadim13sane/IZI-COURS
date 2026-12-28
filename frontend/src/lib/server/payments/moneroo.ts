// Client Moneroo du Pass Daraji (page de paiement hébergée : Wave, Orange Money,
// MTN, Moov, carte). Porté depuis api/payment-checkout.js et api/payment-webhook.js
// de Daraji, qui restent la référence pour les champs Moneroo.
import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';

const MONEROO_API = 'https://api.moneroo.io';
const TIMEOUT_MS = 15_000;

export interface MonerooInitInput {
  amountFcfa: number;
  description: string;
  customer: { email: string; firstName: string; lastName: string };
  /** Sans fragment (#) : Moneroo y ajoute ?paymentId=…&paymentStatus=…. */
  returnUrl: string;
  /** Les valeurs DOIVENT être des chaînes (sinon Moneroo répond 422). */
  metadata: Record<string, string>;
}

export interface MonerooPayment {
  status: string;
  amount: number;
  currency: string;
  metadata: Record<string, string>;
}

function secretKey(): string {
  const key = process.env.MONEROO_SECRET_KEY;
  if (!key) throw new Error('MONEROO_SECRET_KEY is not set');
  return key;
}

/** Crée le paiement chez Moneroo ; lève une erreur portant le statut HTTP en cas d'échec. */
export async function initMonerooPayment(
  input: MonerooInitInput,
): Promise<{ paymentId: string; checkoutUrl: string }> {
  const key = secretKey();
  const firstName =
    input.customer.firstName.trim() || input.customer.email.split('@')[0] || 'eleve';
  const resp = await fetch(`${MONEROO_API}/v1/payments/initialize`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    body: JSON.stringify({
      amount: Math.round(input.amountFcfa), // francs entiers pour XOF
      currency: 'XOF',
      description: input.description.slice(0, 200),
      return_url: input.returnUrl,
      // first_name et last_name sont obligatoires (400 silencieux sinon).
      customer: {
        email: input.customer.email,
        first_name: firstName,
        last_name: input.customer.lastName.trim() || '-',
      },
      metadata: input.metadata,
    }),
  });
  const json = (await resp.json().catch(() => ({}))) as {
    message?: string;
    data?: { id?: string; checkout_url?: string };
  };
  // Succès seulement si id ET checkout_url sont présents, même en 200.
  if (!resp.ok || !json.data?.id || !json.data?.checkout_url) {
    throw new Error(
      `Moneroo initialize failed (HTTP ${resp.status}): ${json.message ?? 'invalid response'}`,
    );
  }
  return { paymentId: json.data.id, checkoutUrl: json.data.checkout_url };
}

/** Re-interroge Moneroo sur un paiement ; null si injoignable ou en erreur. */
export async function fetchMonerooPayment(paymentId: string): Promise<MonerooPayment | null> {
  if (!paymentId || !process.env.MONEROO_SECRET_KEY) return null;
  try {
    const resp = await fetch(`${MONEROO_API}/v1/payments/${encodeURIComponent(paymentId)}/verify`, {
      headers: {
        Authorization: `Bearer ${process.env.MONEROO_SECRET_KEY}`,
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!resp.ok) return null;
    const json = (await resp.json()) as { data?: Record<string, unknown> };
    const d = json.data ?? {};
    const currency = d.currency as { code?: string } | string | undefined;
    const metadata: Record<string, string> = {};
    if (d.metadata && typeof d.metadata === 'object') {
      for (const [k, v] of Object.entries(d.metadata as Record<string, unknown>))
        metadata[k] = String(v);
    }
    return {
      status: String(d.status ?? '').toLowerCase(),
      amount: Number(d.amount),
      currency: String(
        (typeof currency === 'object' ? currency?.code : currency) ?? '',
      ).toUpperCase(),
      metadata,
    };
  } catch {
    return null;
  }
}

/**
 * Signature du webhook (en-tête X-Moneroo-Signature) : HMAC-SHA256 hexadécimal
 * des octets bruts du corps, comparé à temps constant. Préfixe `sha256=` toléré.
 */
export function verifyMonerooSignature(
  rawBody: string,
  signature: string | null,
  secret: string,
): boolean {
  if (!secret || !signature) return false;
  const expected = createHmac('sha256', secret).update(rawBody, 'utf8').digest('hex');
  const received = Buffer.from(signature.trim().replace(/^sha256=/i, ''), 'utf8');
  const wanted = Buffer.from(expected, 'utf8');
  if (received.length !== wanted.length) return false;
  return timingSafeEqual(received, wanted);
}
