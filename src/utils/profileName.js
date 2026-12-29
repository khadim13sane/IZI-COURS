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

/**
 * Prénom à afficher. Connecté : prénom du compte (ou début de l'email), jamais le profil de
 * démonstration ; invité : prénom réel du profil local, sinon ''.
 */
export function displayFirstName(cloudUser, profile) {
  if (cloudUser) {
    return String(cloudUser.firstName || '').trim() || String(cloudUser.email || '').split('@')[0] || realFirstName(profile);
  }
  return realFirstName(profile);
}
