/**
 * Le store démarre avec un profil de démonstration (« Awa Ndiaye ») : il ne doit jamais
 * s'afficher comme s'il s'agissait d'un vrai élève. Ces aides renvoient '' dans ce cas.
 */
export const DEMO_FIRST_NAME = 'Awa';

export function realFirstName(profile) {
  const name = String(profile?.firstName || '').trim();
  return name && name !== DEMO_FIRST_NAME ? name : '';
}

export function realFullName(profile) {
  const first = realFirstName(profile);
  if (!first) return '';
  return [first, String(profile?.lastName || '').trim()].filter(Boolean).join(' ');
}
