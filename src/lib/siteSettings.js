// Réglages publics du site (maintenance, email de support, liens légaux), lus sur izikit.
// Rien n'est inventé : tant que le serveur n'a pas répondu, ou si rien n'est renseigné, tout reste vide.
import { fetchSiteSettings } from './cloud.js';

let settings = { maintenance: false, supportEmail: null, cguUrl: null, privacyUrl: null };

export function getSiteSettings() {
  return settings;
}

/** Charge les réglages ; renvoie true s'ils ont changé (pour redessiner la page). */
export async function loadSiteSettings() {
  const next = await fetchSiteSettings().catch(() => null);
  if (!next) return false;
  const merged = {
    maintenance: next.maintenance === true,
    supportEmail: typeof next.supportEmail === 'string' ? next.supportEmail : null,
    cguUrl: typeof next.cguUrl === 'string' ? next.cguUrl : null,
    privacyUrl: typeof next.privacyUrl === 'string' ? next.privacyUrl : null
  };
  const changed = JSON.stringify(merged) !== JSON.stringify(settings);
  settings = merged;
  return changed;
}
