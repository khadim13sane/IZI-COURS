import { describe, expect, it } from 'vitest';
import { authReturnTarget } from './auth-return';

const env = {
  appUrl: 'https://daradjisn.com',
  clientAppUrl: 'https://daradjisn.com',
  origins: ['https://daradjisn.com', 'http://localhost:8090'],
};

describe('authReturnTarget', () => {
  it('sends someone who opened /login directly back to the Daraji home', () => {
    expect(authReturnTarget(undefined, env)).toBe('https://daradjisn.com/');
    expect(authReturnTarget('', env)).toBe('https://daradjisn.com/');
  });

  it('returns to the exact Daraji page the sign-in started from, hash included', () => {
    expect(authReturnTarget('https://daradjisn.com/#/tarifs', env)).toBe(
      'https://daradjisn.com/#/tarifs',
    );
    expect(
      authReturnTarget('http://localhost:8090/#/compte', {
        ...env,
        appUrl: 'http://localhost:3000',
      }),
    ).toBe('http://localhost:8090/#/compte');
  });

  it('accepts a same-origin path', () => {
    expect(authReturnTarget('/#/compte', env)).toBe('https://daradjisn.com/#/compte');
  });

  it('never redirects to a foreign site (open redirect)', () => {
    for (const evil of ['https://evil.example/', '//evil.example/x', 'javascript:alert(1)']) {
      expect(authReturnTarget(evil, env)).toBe('https://daradjisn.com/');
    }
  });

  it('falls back to the izikit dashboard when izikit runs alone', () => {
    expect(
      authReturnTarget(undefined, {
        appUrl: 'http://localhost:3000',
        clientAppUrl: '',
        origins: [],
      }),
    ).toBe('/dashboard');
  });
});
