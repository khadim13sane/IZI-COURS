// Client Moneriz (https://api.moneriz.com) : session de paiement hébergée
// (Wave, Orange Money, carte) et vérification des webhooks signés.
// La clé secrète (MONERIZ_SECRET_KEY) ne quitte jamais le serveur ; son préfixe
// fixe le mode : izp_test_sk_… (test) ou izp_live_sk_… (production).
import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';

const API = 'https://api.moneriz.com';
const SIGNATURE_TOLERANCE_MS = 5 * 60 * 1000;

export type MonerizMode = 'test' | 'live';

/** Corps figé de POST /v1/checkout-sessions, enregistré avant le premier appel. */
export interface MonerizCheckoutRequest {
  amount: number;
  currency: 'XOF';
  title: string;
  country: 'SN';
  reference: string;
  customer?: { name?: string; email?: string };
  metadata: { orderId: string; plan: string; userId: string };
  integrationMode: 'redirect';
  successUrl: string;
  cancelUrl: string;
  expiresInMinutes: number;
}

export type MonerizCheckoutOutcome =
  | { kind: 'created'; session: { id: string; checkoutUrl: string } }
  // Refus certain : aucune session créée, une nouvelle demande prendra une nouvelle clé.
  | { kind: 'refused'; httpStatus: number; code: string }
  // Issue inconnue : reprendre plus tard avec la même clé et le même corps.
  | { kind: 'unknown'; code: string };

export interface MonerizEvent {
  id: string;
  type: string;
  createdAt: string;
  data: Record<string, unknown>;
}

export function monerizMode(secret: string | undefined): MonerizMode | null {
  if (secret?.startsWith('izp_test_')) return 'test';
  if (secret?.startsWith('izp_live_')) return 'live';
  return null;
}

/**
 * En-tête X-Moneriz-Signature : `t=<unix ms>,v1=<hex>`. HMAC-SHA256 sur
 * `${t}.${rawBody}`, comparé en temps constant, horodatage à cinq minutes près.
 */
export function verifyMonerizSignature(
  rawBody: string,
  secret: string,
  header: string,
  now = Date.now(),
): boolean {
  if (!secret) return false;
  let t: string | undefined;
  let v1: string | undefined;
  for (const part of header.split(',')) {
    const separator = part.indexOf('=');
    if (separator === -1) continue;
    const name = part.slice(0, separator).trim();
    const value = part.slice(separator + 1).trim();
    if (name === 't') {
      if (t !== undefined) return false;
      t = value;
    }
    if (name === 'v1') {
      if (v1 !== undefined) return false;
      v1 = value;
    }
  }
  if (!t || !/^\d+$/.test(t) || !v1 || !/^[0-9a-f]{64}$/.test(v1)) return false;
  const timestamp = Number(t);
  if (!Number.isSafeInteger(timestamp) || Math.abs(now - timestamp) > SIGNATURE_TOLERANCE_MS)
    return false;
  const expected = createHmac('sha256', secret).update(`${t}.${rawBody}`).digest('hex');
  return timingSafeEqual(Buffer.from(v1, 'utf8'), Buffer.from(expected, 'utf8'));
}

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** Enveloppe { id: evt_…, type, createdAt, data } ; null si elle est mal formée. */
export function parseMonerizEvent(value: unknown): MonerizEvent | null {
  if (!isObject(value)) return null;
  const { id, type, createdAt, data } = value;
  if (typeof id !== 'string' || !id.startsWith('evt_') || id.length > 256) return null;
  if (typeof type !== 'string' || !type || typeof createdAt !== 'string' || !isObject(data))
    return null;
  return { id, type, createdAt, data };
}

function matchesRequest(
  result: unknown,
  request: MonerizCheckoutRequest,
  mode: MonerizMode | null,
): result is { id: string; checkoutUrl: string } {
  if (!isObject(result)) return false;
  const metadata = isObject(result.metadata) ? result.metadata : {};
  return (
    typeof result.id === 'string' &&
    result.id.startsWith('cs_') &&
    result.mode === mode &&
    result.amount === request.amount &&
    result.currency === request.currency &&
    result.reference === request.reference &&
    metadata.orderId === request.metadata.orderId &&
    result.integrationMode === 'redirect' &&
    typeof result.checkoutUrl === 'string' &&
    result.checkoutUrl.startsWith('https://')
  );
}

/** Crée la session (aucun débit à ce stade). Ne lève jamais. */
export async function createMonerizCheckoutSession(
  request: MonerizCheckoutRequest,
  idempotencyKey: string,
  secret: string,
): Promise<MonerizCheckoutOutcome> {
  const unknown = (code = 'CHECKOUT_RESULT_UNKNOWN'): MonerizCheckoutOutcome => ({
    kind: 'unknown',
    code,
  });
  try {
    const res = await fetch(`${API}/v1/checkout-sessions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secret}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify(request),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    const result: unknown = await res.json();
    if (!res.ok) {
      const err = isObject(result) && isObject(result.error) ? result.error : {};
      const code = typeof err.code === 'string' ? err.code : 'MONERIZ_UNAVAILABLE';
      // 5xx, quota, opération en cours ou référence déjà prise : le résultat reste à rapprocher.
      if (res.status >= 500 || res.status === 429 || res.status === 409) return unknown(code);
      return { kind: 'refused', httpStatus: res.status, code };
    }
    if (!matchesRequest(result, request, monerizMode(secret))) return unknown();
    return { kind: 'created', session: { id: result.id, checkoutUrl: result.checkoutUrl } };
  } catch {
    return unknown();
  }
}

/** État d'une session lu chez Moneriz (GET /v1/checkout-sessions/:id), sans les coordonnées du payeur. */
export interface MonerizSessionState {
  id: string;
  status: string;
  mode: unknown;
  amount: unknown;
  currency: unknown;
  reference: unknown;
  orderId: unknown;
  paymentId: string | null;
  paymentStatus: string | null;
}

/** Lit l'état d'une session côté serveur, avec la clé secrète. null si illisible. Ne lève jamais. */
export async function fetchMonerizCheckoutSession(
  id: string,
  secret: string,
  timeoutMs = 8000,
): Promise<MonerizSessionState | null> {
  try {
    const res = await fetch(`${API}/v1/checkout-sessions/${encodeURIComponent(id)}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${secret}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) return null;
    const result: unknown = await res.json();
    if (!isObject(result) || result.id !== id || typeof result.status !== 'string') return null;
    const metadata = isObject(result.metadata) ? result.metadata : {};
    return {
      id,
      status: result.status,
      mode: result.mode,
      amount: result.amount,
      currency: result.currency,
      reference: result.reference,
      orderId: metadata.orderId,
      paymentId: typeof result.paymentId === 'string' ? result.paymentId : null,
      paymentStatus: typeof result.paymentStatus === 'string' ? result.paymentStatus : null,
    };
  } catch {
    return null;
  }
}
