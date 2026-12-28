// Client Moneroo du Pass Daraji : initialisation, vérification, signature webhook.
import { createHmac } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchMonerooPayment, initMonerooPayment, verifyMonerooSignature } from './moneroo';

const SECRET = 'whsec_test_123';
const BODY = JSON.stringify({ event: 'payment.success', data: { id: 'py_1' } });
const sign = (body: string) => createHmac('sha256', SECRET).update(body).digest('hex');

const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
  vi.stubEnv('MONEROO_SECRET_KEY', 'sk_test_abc');
  fetchMock.mockReset();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

function jsonResponse(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

const INPUT = {
  amountFcfa: 2000,
  description: 'Pass mensuel',
  customer: { email: 'eleve@example.sn', firstName: 'Awa', lastName: 'Ndiaye' },
  returnUrl: 'http://localhost:8090/?paiement=moneroo',
  metadata: { subscription_id: 'sub_1', plan: 'MONTHLY' },
};

describe('verifyMonerooSignature', () => {
  it('accepts a valid hex signature', () => {
    expect(verifyMonerooSignature(BODY, sign(BODY), SECRET)).toBe(true);
  });

  it('tolerates the sha256= prefix', () => {
    expect(verifyMonerooSignature(BODY, `sha256=${sign(BODY)}`, SECRET)).toBe(true);
  });

  it('rejects a signature changed by one character', () => {
    const sig = sign(BODY);
    const tampered = (sig[0] === 'a' ? 'b' : 'a') + sig.slice(1);
    expect(verifyMonerooSignature(BODY, tampered, SECRET)).toBe(false);
  });

  it('rejects a body changed after signing', () => {
    expect(verifyMonerooSignature(BODY.replace('py_1', 'py_2'), sign(BODY), SECRET)).toBe(false);
  });

  it('rejects a null signature or an empty secret', () => {
    expect(verifyMonerooSignature(BODY, null, SECRET)).toBe(false);
    expect(verifyMonerooSignature(BODY, sign(BODY), '')).toBe(false);
  });
});

describe('initMonerooPayment', () => {
  it('posts XOF with the bearer key and returns paymentId and checkoutUrl', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse(201, { data: { id: 'py_1', checkout_url: 'https://checkout.moneroo.io/py_1' } }),
    );
    const res = await initMonerooPayment(INPUT);
    expect(res).toEqual({ paymentId: 'py_1', checkoutUrl: 'https://checkout.moneroo.io/py_1' });
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe('https://api.moneroo.io/v1/payments/initialize');
    expect(init.method).toBe('POST');
    expect(init.headers.Authorization).toBe('Bearer sk_test_abc');
    const body = JSON.parse(init.body);
    expect(body).toMatchObject({
      amount: 2000,
      currency: 'XOF',
      description: 'Pass mensuel',
      return_url: INPUT.returnUrl,
      customer: { email: 'eleve@example.sn', first_name: 'Awa', last_name: 'Ndiaye' },
      metadata: { subscription_id: 'sub_1', plan: 'MONTHLY' },
    });
  });

  it('sends an integer amount and "-" for a missing last name', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse(201, { data: { id: 'py_1', checkout_url: 'https://x' } }),
    );
    await initMonerooPayment({
      ...INPUT,
      amountFcfa: 2000.6,
      customer: { ...INPUT.customer, lastName: '' },
    });
    const body = JSON.parse(fetchMock.mock.calls[0]![1].body);
    expect(body.amount).toBe(2001);
    expect(body.customer.last_name).toBe('-');
  });

  it('throws with the HTTP status when Moneroo answers an error', async () => {
    fetchMock.mockResolvedValue(jsonResponse(422, { message: 'Invalid currency' }));
    await expect(initMonerooPayment(INPUT)).rejects.toThrow(/422/);
  });

  it('throws when a 200 answer lacks checkout_url', async () => {
    fetchMock.mockResolvedValue(jsonResponse(200, { data: { id: 'py_1' } }));
    await expect(initMonerooPayment(INPUT)).rejects.toThrow(/200/);
  });

  it('throws when MONEROO_SECRET_KEY is missing', async () => {
    vi.stubEnv('MONEROO_SECRET_KEY', '');
    await expect(initMonerooPayment(INPUT)).rejects.toThrow(/MONEROO_SECRET_KEY/);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe('fetchMonerooPayment', () => {
  it('reads status, amount, currency and metadata from the verify endpoint', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse(200, {
        data: {
          status: 'SUCCESS',
          amount: 2000,
          currency: { code: 'xof' },
          metadata: { subscription_id: 'sub_1' },
        },
      }),
    );
    expect(await fetchMonerooPayment('py_1')).toEqual({
      status: 'success',
      amount: 2000,
      currency: 'XOF',
      metadata: { subscription_id: 'sub_1' },
    });
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe('https://api.moneroo.io/v1/payments/py_1/verify');
    expect(init.headers.Authorization).toBe('Bearer sk_test_abc');
  });

  it('returns null on an HTTP error or a network failure', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(404, {}));
    expect(await fetchMonerooPayment('py_x')).toBeNull();
    fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));
    expect(await fetchMonerooPayment('py_x')).toBeNull();
  });
});
