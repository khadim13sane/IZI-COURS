import { describe, expect, it } from 'vitest';
import { CreateAnnouncement, UpdateAnnouncement, isSafeLink, visibleTo } from './announcements';

describe('isSafeLink', () => {
  it('accepte un lien interne et https', () => {
    expect(isSafeLink('#/pass')).toBe(true);
    expect(isSafeLink('https://daradjisn.com/x')).toBe(true);
  });
  it('refuse javascript:, http:, data: et le texte libre', () => {
    for (const bad of [
      'javascript:alert(1)',
      'http://x.sn',
      'data:text/html,x',
      'pass',
      '//evil.com',
    ])
      expect(isSafeLink(bad)).toBe(false);
  });
});

describe('CreateAnnouncement', () => {
  it('accepte le minimum (titre, message)', () => {
    expect(
      CreateAnnouncement.safeParse({ title: 'Bienvenue', message: 'Bonne rentrée' }).success,
    ).toBe(true);
  });
  it('refuse un titre vide, un champ inconnu, un lien dangereux et une fin avant le début', () => {
    expect(CreateAnnouncement.safeParse({ title: '', message: 'x' }).success).toBe(false);
    expect(CreateAnnouncement.safeParse({ title: 'a', message: 'b', role: 'x' }).success).toBe(
      false,
    );
    expect(
      CreateAnnouncement.safeParse({ title: 'a', message: 'b', linkUrl: 'javascript:1' }).success,
    ).toBe(false);
    expect(
      CreateAnnouncement.safeParse({
        title: 'a',
        message: 'b',
        startsAt: '2026-12-30T00:00:00Z',
        endsAt: '2026-12-29T00:00:00Z',
      }).success,
    ).toBe(false);
  });
});

describe('UpdateAnnouncement', () => {
  it('exige au moins un champ et accepte de vider le lien', () => {
    expect(UpdateAnnouncement.safeParse({}).success).toBe(false);
    expect(UpdateAnnouncement.safeParse({ linkUrl: null, endsAt: null }).success).toBe(true);
  });
});

describe('visibleTo', () => {
  it('filtre selon le Pass', () => {
    expect(visibleTo('ALL', false)).toBe(true);
    expect(visibleTo('PASS', true)).toBe(true);
    expect(visibleTo('PASS', false)).toBe(false);
    expect(visibleTo('NOPASS', false)).toBe(true);
    expect(visibleTo('NOPASS', true)).toBe(false);
  });
});
