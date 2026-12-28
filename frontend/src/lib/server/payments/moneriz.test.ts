// Client Moneriz : mode de la clé, signature des webhooks, enveloppe d'événement
// et création de session de paiement (POST /v1/checkout-sessions).
import { createHmac } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  createMonerizCheckoutSession,
  fetchMonerizCheckoutSession,
  monerizMode,
  parseMonerizEvent,
  verifyMonerizSignature,
  type MonerizCheckoutRequest,
} from './moneriz';

const SECRET = 'whsec_moneriz_test';

function sign(body: string, t: number | string = Date.now(), secret = SECRET) {
  return `t=${t},v1=${createHmac('sha256', secret).update(`${t}.${body}`).digest('hex')}`;
}

describe('monerizMode', () => {
  it('reads test and live from the key prefix', () => {
    expect(monerizMode('izp_test_sk_abc')).toBe('test');
    expect(monerizMode('izp_live_sk_abc')).toBe('live');
  });

  it('returns null for a missing or unknown key', () => {
    expect(monerizMode(undefined)).toBeNull();
    expect(monerizMode('')).toBeNull();
    expect(monerizMode('sk_test_moneroo')).toBeNull();
  });
});

describe('verifyMonerizSignature', () => {
  const body = '{"id":"evt_1"}';

  it('accepts a fresh signature computed on t.rawBody', () => {
    expect(verifyMonerizSignature(body, SECRET, sign(body))).toBe(true);
  });

  it('rejects another secret, another body or a malformed header', () => {
    expect(verifyMonerizSignature(body, SECRET, sign(body, Date.now(), 'autre'))).toBe(false);
    expect(verifyMonerizSignature('{"id":"evt_2"}', SECRET, sign(body))).toBe(false);
    expect(verifyMonerizSignature(body, SECRET, '')).toBe(false);
    expect(verifyMonerizSignature(body, SECRET, 'v1=abc')).toBe(false);
  });

  it('rejects a duplicated t or v1 part', () => {
    const header = sign(body);
    expect(verifyMonerizSignature(body, SECRET, `${header},t=${Date.now()}`)).toBe(false);
  });

  it('rejects a timestamp more than five minutes old (replay)', () => {
    const old = Date.now() - 6 * 60 * 1000;
    expect(verifyMonerizSignature(body, SECRET, sign(body, old))).toBe(false);
  });

  it('rejects everything when the secret is empty', () => {
    expect(verifyMonerizSignature(body, '', sign(body, Date.now(), ''))).toBe(false);
  });
});

describe('parseMonerizEvent', () => {
  const valid = {
    id: 'evt_1',
    type: 'payment.succeeded',
    createdAt: '2026-12-24T10:00:00.000Z',
    data: { payment: { id: 'pay_1' } },
  };

  it('returns the event for a valid envelope', () => {
    expect(parseMonerizEvent(valid)).toEqual(valid);
  });

  it('returns null for a wrong id, missing type or missing data', () => {
    expect(parseMonerizEvent({ ...valid, id: 'pay_1' })).toBeNull();
    expect(parseMonerizEvent({ ...valid, type: undefined })).toBeNull();
    expect(parseMonerizEvent({ ...valid, data: null })).toBeNull();
    expect(parseMonerizEvent(null)).toBeNull();
    expect(parseMonerizEvent([])).toBeNull();
  });
});

describe('createMonerizCheckoutSession', () => {
  const request: MonerizCheckoutRequest = {
    amount: 2000,
    currency: 'XOF',
    title: 'Pass mensuel DaradjiSN',
    country: 'SN',
    reference: 'sub_1',
    customer: { email: 'eleve@example.sn' },
    metadata: { orderId: 'sub_1', plan: 'MONTHLY', userId: 'u1' },
    integrationMode: 'redirect',
    successUrl: 'http://localhost:8090/?paiement=moneriz',
    cancelUrl: 'http://localhost:8090/?paiement=moneriz&annule=1',
    expiresInMinutes: 30,
  };
  const created = {
    id: 'cs_1',
    object: 'checkout_session',
    mode: 'test',
    status: 'open',
    amount: 2000,
    currency: 'XOF',
    reference: 'sub_1',
    metadata: { orderId: 'sub_1', plan: 'MONTHLY', userId: 'u1' },
    integrationMode: 'redirect',
    checkoutUrl: 'https://moneriz.com/payer/tok',
    embedUrl: null,
  };
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });
  afterEach(() => vi.unstubAllGlobals());

  const reply = (status: number, body: unknown) =>
    fetchMock.mockResolvedValue(new Response(JSON.stringify(body), { status }));

  it('posts the frozen body with the bearer key and the idempotency key', async () => {
    reply(201, created);
    const out = await createMonerizCheckoutSession(
      request,
      'daraji-test-checkout-sub_1',
      'izp_test_sk_x',
    );
    expect(out).toEqual({
      kind: 'created',
      session: { id: 'cs_1', checkoutUrl: 'https://moneriz.com/payer/tok' },
    });
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe('https://api.moneriz.com/v1/checkout-sessions');
    expect(init.method).toBe('POST');
    expect(init.headers.Authorization).toBe('Bearer izp_test_sk_x');
    expect(init.headers['Idempotency-Key']).toBe('daraji-test-checkout-sub_1');
    expect(JSON.parse(init.body)).toEqual(request);
  });

  it('treats a response that does not match the request as unknown', async () => {
    reply(201, { ...created, amount: 100 });
    expect(
      await createMonerizCheckoutSession(request, 'daraji-test-checkout-sub_1', 'izp_test_sk_x'),
    ).toEqual({
      kind: 'unknown',
      code: 'CHECKOUT_RESULT_UNKNOWN',
    });
    reply(201, { ...created, mode: 'live' });
    expect(
      (await createMonerizCheckoutSession(request, 'daraji-test-checkout-sub_1', 'izp_test_sk_x'))
        .kind,
    ).toBe('unknown');
  });

  it('treats a network error or unreadable JSON as unknown', async () => {
    fetchMock.mockRejectedValue(new Error('timeout'));
    expect(
      (await createMonerizCheckoutSession(request, 'k'.repeat(16), 'izp_test_sk_x')).kind,
    ).toBe('unknown');
    fetchMock.mockResolvedValue(new Response('<html>', { status: 201 }));
    expect(
      (await createMonerizCheckoutSession(request, 'k'.repeat(16), 'izp_test_sk_x')).kind,
    ).toBe('unknown');
  });

  it('treats 5xx, 429 and IDEMPOTENCY_KEY_IN_PROGRESS as unknown, keeping the code', async () => {
    reply(502, { error: { code: 'PROVIDER_ERROR' } });
    expect(await createMonerizCheckoutSession(request, 'k'.repeat(16), 'izp_test_sk_x')).toEqual({
      kind: 'unknown',
      code: 'PROVIDER_ERROR',
    });
    reply(429, { error: { code: 'RATE_LIMITED' } });
    expect(
      (await createMonerizCheckoutSession(request, 'k'.repeat(16), 'izp_test_sk_x')).kind,
    ).toBe('unknown');
    reply(409, { error: { code: 'IDEMPOTENCY_KEY_IN_PROGRESS' } });
    expect(
      (await createMonerizCheckoutSession(request, 'k'.repeat(16), 'izp_test_sk_x')).kind,
    ).toBe('unknown');
  });

  it('treats a validation or key refusal as a certain refusal', async () => {
    reply(400, { error: { code: 'VALIDATION_ERROR', param: 'title' } });
    expect(await createMonerizCheckoutSession(request, 'k'.repeat(16), 'izp_test_sk_x')).toEqual({
      kind: 'refused',
      httpStatus: 400,
      code: 'VALIDATION_ERROR',
    });
    reply(403, { error: { code: 'KYB_REQUIRED' } });
    expect(await createMonerizCheckoutSession(request, 'k'.repeat(16), 'izp_test_sk_x')).toEqual({
      kind: 'refused',
      httpStatus: 403,
      code: 'KYB_REQUIRED',
    });
  });
});

describe('fetchMonerizCheckoutSession', () => {
  const fetchMock = vi.fn();
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });
  afterEach(() => vi.unstubAllGlobals());

  const paid = {
    id: 'cs_1',
    object: 'checkout_session',
    mode: 'test',
    status: 'complete',
    amount: 2000,
    currency: 'XOF',
    reference: 'sub_1',
    metadata: { orderId: 'sub_1', plan: 'MONTHLY' },
    customer: { email: 'eleve@example.sn' },
    paymentId: 'pay_1',
    paymentStatus: 'paid',
  };

  it('reads the session with the bearer key and returns its payment state', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(paid), { status: 200 }));
    const state = await fetchMonerizCheckoutSession('cs_1', 'izp_test_sk_abc');
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe('https://api.moneriz.com/v1/checkout-sessions/cs_1');
    expect((init as RequestInit).headers).toMatchObject({
      Authorization: 'Bearer izp_test_sk_abc',
    });
    expect(state).toEqual({
      id: 'cs_1',
      status: 'complete',
      mode: 'test',
      amount: 2000,
      currency: 'XOF',
      reference: 'sub_1',
      orderId: 'sub_1',
      paymentId: 'pay_1',
      paymentStatus: 'paid',
    });
  });

  it('returns null for a 404, another session, a network error or unreadable JSON', async () => {
    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ error: { code: 'NOT_FOUND' } }), { status: 404 }),
    );
    expect(await fetchMonerizCheckoutSession('cs_1', 'k')).toBeNull();
    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ ...paid, id: 'cs_other' }), { status: 200 }),
    );
    expect(await fetchMonerizCheckoutSession('cs_1', 'k')).toBeNull();
    fetchMock.mockRejectedValueOnce(new Error('timeout'));
    expect(await fetchMonerizCheckoutSession('cs_1', 'k')).toBeNull();
    fetchMock.mockResolvedValueOnce(new Response('<html>', { status: 200 }));
    expect(await fetchMonerizCheckoutSession('cs_1', 'k')).toBeNull();
  });
});
