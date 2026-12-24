import { afterEach, describe, expect, it, vi } from 'vitest';
import { allowedOrigins, corsHeaders } from './cors';

describe('allowedOrigins', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('parses a comma-separated list, trimming spaces and trailing slashes', () => {
    vi.stubEnv('ALLOWED_ORIGINS', ' http://localhost:8090/ , http://localhost:8080,, ');
    expect(allowedOrigins()).toEqual(['http://localhost:8090', 'http://localhost:8080']);
  });

  it('returns an empty list when unset', () => {
    vi.stubEnv('ALLOWED_ORIGINS', '');
    expect(allowedOrigins()).toEqual([]);
  });
});

describe('corsHeaders', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('returns credentialed CORS headers for an allowed origin', () => {
    vi.stubEnv('ALLOWED_ORIGINS', 'http://localhost:8090');
    expect(corsHeaders('http://localhost:8090')).toEqual({
      'Access-Control-Allow-Origin': 'http://localhost:8090',
      'Access-Control-Allow-Credentials': 'true',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-csrf-token',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      Vary: 'Origin',
    });
  });

  it('returns no headers for a foreign origin', () => {
    vi.stubEnv('ALLOWED_ORIGINS', 'http://localhost:8090');
    expect(corsHeaders('https://evil.com')).toEqual({});
  });

  it('returns no headers when the request has no Origin', () => {
    vi.stubEnv('ALLOWED_ORIGINS', 'http://localhost:8090');
    expect(corsHeaders(null)).toEqual({});
  });

  it('never allows the wildcard origin even if configured', () => {
    vi.stubEnv('ALLOWED_ORIGINS', '*');
    expect(corsHeaders('https://evil.com')).toEqual({});
  });
});
