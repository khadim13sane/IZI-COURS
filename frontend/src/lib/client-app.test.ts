import { describe, it, expect } from 'vitest';
import { clientRedirectTarget, loginRedirectTarget } from './client-app';

describe('clientRedirectTarget', () => {
  it('sends every signed-in user, admins included, to the Daraji home', () => {
    expect(clientRedirectTarget('http://localhost:8090')).toBe('http://localhost:8090/');
    expect(clientRedirectTarget('https://daradjisn.com/#/compte')).toBe('https://daradjisn.com/');
  });

  it('keeps the izikit pages when CLIENT_APP_URL is empty or missing (izikit developed alone)', () => {
    expect(clientRedirectTarget('')).toBeNull();
    expect(clientRedirectTarget(undefined)).toBeNull();
  });

  it('ignores a malformed URL instead of throwing', () => {
    expect(clientRedirectTarget('pas une url')).toBeNull();
  });
});

describe('loginRedirectTarget', () => {
  it('sends /login with no next to Daraji', () => {
    expect(loginRedirectTarget(undefined, 'http://localhost:8090')).toBe('http://localhost:8090/');
    expect(loginRedirectTarget('', 'http://localhost:8090')).toBe('http://localhost:8090/');
  });

  it('keeps the form when a next is given', () => {
    expect(loginRedirectTarget('/dashboard', 'http://localhost:8090')).toBeNull();
  });

  it('keeps the form when CLIENT_APP_URL is empty', () => {
    expect(loginRedirectTarget(undefined, '')).toBeNull();
  });
});
