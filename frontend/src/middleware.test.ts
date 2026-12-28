import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import { middleware, config } from './middleware';

function req(method: string, origin?: string): NextRequest {
  const headers: Record<string, string> = {};
  if (origin) headers.origin = origin;
  return new NextRequest('http://localhost:3000/api/auth/me', { method, headers });
}

describe('middleware: CORS for /api', () => {
  beforeEach(() => {
    process.env.ALLOWED_ORIGINS = 'http://localhost:8090';
  });
  afterEach(() => {
    delete process.env.ALLOWED_ORIGINS;
  });

  it('answers a preflight from an allowed origin with 204 and CORS headers', () => {
    const res = middleware(req('OPTIONS', 'http://localhost:8090'));
    expect(res.status).toBe(204);
    expect(res.headers.get('access-control-allow-origin')).toBe('http://localhost:8090');
    expect(res.headers.get('access-control-allow-credentials')).toBe('true');
  });

  it('adds CORS headers to a normal request from an allowed origin', () => {
    const res = middleware(req('GET', 'http://localhost:8090'));
    expect(res.headers.get('access-control-allow-origin')).toBe('http://localhost:8090');
  });

  it('adds no CORS headers for a foreign origin, even on preflight', () => {
    const res = middleware(req('OPTIONS', 'https://evil.com'));
    expect(res.headers.get('access-control-allow-origin')).toBeNull();
  });

  it('matches /api routes in addition to the protected-page pattern', () => {
    expect(config.matcher).toContain('/api/:path*');
    expect(config.matcher).toContain('/((?!_next/static|_next/image|favicon.ico|api/|.*\\..*).*)');
  });

  it('leaves page requests untouched (no CORS headers, no redirect)', () => {
    const res = middleware(
      new NextRequest('http://localhost:3000/dashboard', {
        headers: { origin: 'http://localhost:8090' },
      }),
    );
    expect(res.headers.get('access-control-allow-origin')).toBeNull();
    expect(res.headers.get('location')).toBeNull();
  });
});
