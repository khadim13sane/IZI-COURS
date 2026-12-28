import { describe, it, expect } from 'vitest';
import {
  verificationEmail,
  resetPasswordEmail,
  accountExistsEmail,
  passExpiringEmail,
} from './email-templates';

describe('verificationEmail', () => {
  it('returns { subject, html, text } all non-empty', () => {
    const t = verificationEmail({ code: 'ABCD2345', email: 'a@b.com' });
    expect(t.subject).toBeTruthy();
    expect(t.html).toBeTruthy();
    expect(t.text).toBeTruthy();
  });

  it('embeds the code in both html and text', () => {
    const t = verificationEmail({ code: 'ABCD2345', email: 'a@b.com' });
    expect(t.html).toContain('ABCD2345');
    expect(t.text).toContain('ABCD2345');
  });

  it('subject matches expected', () => {
    const t = verificationEmail({ code: 'XYZ12345', email: 'x@y.com' });
    expect(t.subject).toBe('Ton code de vérification DaradjiSN');
  });

  it('renders "in N minutes" when expiresAt is provided (O1 audit fix)', () => {
    const expiresAt = new Date(Date.now() + 15 * 60_000).toISOString();
    const t = verificationEmail({ code: 'ABCD2345', email: 'a@b.com', expiresAt });
    // floor-biased: with 15 min remaining the actual rendered value can be
    // 14 or 15 — either is acceptable.
    expect(t.text).toMatch(/dans 1[45] minutes/);
    expect(t.html).toMatch(/dans 1[45] minutes/);
  });

  it('renders "in N hours" for multi-hour TTLs', () => {
    // +1 min buffer so the floor-biased rounding can't drop minutes to 119
    // (which would render "in 1 hour" instead of "in 2 hours" — a latent
    // flake fixed by audit pass 2).
    const expiresAt = new Date(Date.now() + 2 * 60 * 60_000 + 60_000).toISOString();
    const t = verificationEmail({ code: 'ABCD2345', email: 'a@b.com', expiresAt });
    expect(t.text).toContain('dans 2 heures');
  });

  it('falls back to "soon" when expiresAt is omitted', () => {
    const t = verificationEmail({ code: 'ABCD2345', email: 'a@b.com' });
    expect(t.text).toContain('expire bientôt');
  });

  it('falls back to "soon" when expiresAt is malformed', () => {
    const t = verificationEmail({
      code: 'ABCD2345',
      email: 'a@b.com',
      expiresAt: 'not-an-iso-date',
    });
    expect(t.text).toContain('expire bientôt');
  });

  it('falls back to "soon" when expiresAt is already in the past', () => {
    const expiresAt = new Date(Date.now() - 1000).toISOString();
    const t = verificationEmail({ code: 'ABCD2345', email: 'a@b.com', expiresAt });
    expect(t.text).toContain('expire bientôt');
  });
});

describe('French DaradjiSN wording', () => {
  it('names DaradjiSN and contains no English in both emails', () => {
    for (const t of [
      verificationEmail({ code: 'ABCD2345', email: 'a@b.com' }),
      resetPasswordEmail({ code: 'WXYZ9876', email: 'a@b.com' }),
    ]) {
      expect(t.text).toContain('DaradjiSN');
      expect(t.html).toContain('DaradjiSN');
      expect(`${t.text} ${t.html}`).not.toMatch(/\b(expires|Hi|ignore this|your)\b/i);
    }
  });
});

describe('resetPasswordEmail', () => {
  it('returns { subject, html, text } all non-empty', () => {
    const t = resetPasswordEmail({ code: 'WXYZ9876', email: 'a@b.com' });
    expect(t.subject).toBeTruthy();
    expect(t.html).toBeTruthy();
    expect(t.text).toBeTruthy();
  });

  it('embeds the code in both html and text', () => {
    const t = resetPasswordEmail({ code: 'WXYZ9876', email: 'a@b.com' });
    expect(t.html).toContain('WXYZ9876');
    expect(t.text).toContain('WXYZ9876');
  });

  it('subject matches expected', () => {
    const t = resetPasswordEmail({ code: 'ABCD2345', email: 'a@b.com' });
    expect(t.subject).toBe('Réinitialise ton mot de passe DaradjiSN');
  });

  it('renders "in N minutes" when expiresAt is provided (O1 audit fix)', () => {
    const expiresAt = new Date(Date.now() + 15 * 60_000).toISOString();
    const t = resetPasswordEmail({ code: 'WXYZ9876', email: 'a@b.com', expiresAt });
    expect(t.text).toMatch(/dans 1[45] minutes/);
  });
});

describe('accountExistsEmail', () => {
  it('tells the owner an account already exists and how to get back in', () => {
    const t = accountExistsEmail({ email: 'a@b.com' });
    expect(t.subject).toBe('Tu as déjà un compte DaradjiSN');
    for (const body of [t.html, t.text]) {
      expect(body).toContain('Se connecter');
      expect(body).toContain('Mot de passe oublié');
    }
  });
});

describe('passExpiringEmail', () => {
  const expiresAt = '2027-01-27T10:00:00.000Z';
  const renewUrl = 'https://daradjisn.com/#/tarifs';

  it('7 days before: gives the end date (Dakar time), the renew link and says no day is lost', () => {
    const t = passExpiringEmail({ firstName: 'Awa', expiresAt, stage: '7d', renewUrl });
    expect(t.subject).toBe('Ton Pass Daradji se termine le 27 janvier');
    for (const body of [t.html, t.text]) {
      expect(body).toContain('Bonjour Awa');
      expect(body).toContain('27 janvier 2027 à 10:00');
      expect(body).toContain(renewUrl);
      expect(body).toContain('aucun jour');
    }
  });

  it('the day before: last reminder subject', () => {
    const t = passExpiringEmail({ firstName: null, expiresAt, stage: '1d', renewUrl });
    expect(t.subject).toBe('Dernier rappel : ton Pass Daradji se termine le 27 janvier');
    expect(t.text).toContain('Bonjour,');
  });

  it('escapes the first name in html', () => {
    const t = passExpiringEmail({ firstName: '<b>x</b>', expiresAt, stage: '7d', renewUrl });
    expect(t.html).not.toContain('<b>x</b>');
  });

  it('without a renew URL, tells the student to open DaradjiSN', () => {
    const t = passExpiringEmail({ firstName: 'Awa', expiresAt, stage: '7d', renewUrl: null });
    expect(t.text).toContain('ouvre DaradjiSN');
    expect(t.html).not.toContain('href');
  });
});
