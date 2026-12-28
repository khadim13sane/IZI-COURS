import { afterEach, describe, expect, it, vi } from 'vitest';
import { isGoogleSignInConfigured } from './google-config';

describe('isGoogleSignInConfigured', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('is true only when id, secret and redirect URI are all set', () => {
    vi.stubEnv('GOOGLE_CLIENT_ID', 'id');
    vi.stubEnv('GOOGLE_CLIENT_SECRET', 'secret');
    vi.stubEnv('GOOGLE_REDIRECT_URI', 'https://example.test/cb');
    expect(isGoogleSignInConfigured()).toBe(true);
  });

  it.each(['GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET', 'GOOGLE_REDIRECT_URI'])(
    'is false when %s is missing, so no broken button is shown',
    (missing) => {
      vi.stubEnv('GOOGLE_CLIENT_ID', 'id');
      vi.stubEnv('GOOGLE_CLIENT_SECRET', 'secret');
      vi.stubEnv('GOOGLE_REDIRECT_URI', 'https://example.test/cb');
      vi.stubEnv(missing, '');
      expect(isGoogleSignInConfigured()).toBe(false);
    },
  );
});
