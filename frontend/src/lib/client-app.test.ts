import { describe, it, expect } from 'vitest';
import { studentRedirectTarget } from './client-app';

describe('studentRedirectTarget', () => {
  it('sends a student (USER) to the Daraji home', () => {
    expect(studentRedirectTarget('USER', 'http://localhost:8090')).toBe('http://localhost:8090/');
  });

  it('keeps admins on izikit', () => {
    expect(studentRedirectTarget('ADMIN', 'http://localhost:8090')).toBeNull();
    expect(studentRedirectTarget('SUPERADMIN', 'http://localhost:8090')).toBeNull();
  });

  it('does nothing when CLIENT_APP_URL is empty or missing', () => {
    expect(studentRedirectTarget('USER', '')).toBeNull();
    expect(studentRedirectTarget('USER', undefined)).toBeNull();
  });

  it('ignores a malformed URL instead of throwing', () => {
    expect(studentRedirectTarget('USER', 'pas une url')).toBeNull();
  });
});
