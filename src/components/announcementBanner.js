// Bandeau d'annonces de l'accueil : créées par un administrateur, servies par izikit selon le
// public (tous / avec Pass / sans Pass). L'élève peut fermer une annonce ; elle ne revient pas.
import { fetchAnnouncements } from '../lib/cloud.js';
import { escapeHtml } from '../utils/dom.js';

const DISMISSED_KEY = 'daraji:annonces-fermees';

function readDismissed() {
  try {
    const raw = JSON.parse(localStorage.getItem(DISMISSED_KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function dismiss(id) {
  try {
    localStorage.setItem(DISMISSED_KEY, JSON.stringify([...new Set([...readDismissed(), id])].slice(-50)));
  } catch {
    // stockage indisponible : l'annonce reviendra au prochain affichage
  }
}

/** Même règle que le serveur : lien interne (#/…) ou https. */
export function isSafeAnnouncementLink(value) {
  if (typeof value !== 'string') return false;
  if (value.startsWith('#/')) return true;
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

export function renderAnnouncementSlot() {
  return '<div id="home-announcements" class="container" aria-live="polite"></div>';
}

export function announcementCardHtml(item) {
  const link = isSafeAnnouncementLink(item.linkUrl)
    ? `<a class="btn btn-outline btn-sm" href="${escapeHtml(item.linkUrl)}"${item.linkUrl.startsWith('#/') ? '' : ' rel="noopener" target="_blank"'}>En savoir plus</a>`
    : '';
  return `<div class="card" data-announcement="${escapeHtml(item.id)}" style="display:flex;gap:0.75rem;align-items:flex-start;justify-content:space-between;padding:0.85rem 1rem;margin:0.75rem 0;">
    <div style="min-width:0;">
      <strong>${escapeHtml(item.title)}</strong>
      <p style="margin:0.2rem 0 0.4rem;">${escapeHtml(item.message)}</p>
      ${link}
    </div>
    <button type="button" class="btn btn-outline btn-sm" data-announcement-close="${escapeHtml(item.id)}" aria-label="Fermer l’annonce" style="min-width:44px;min-height:44px;">×</button>
  </div>`;
}

export async function bindAnnouncements(container) {
  const slot = container.querySelector('#home-announcements');
  if (!slot) return;
  const items = await fetchAnnouncements();
  if (!slot.isConnected) return;
  const dismissed = readDismissed();
  const shown = items.filter((i) => !dismissed.includes(i.id));
  slot.innerHTML = shown.map(announcementCardHtml).join('');
  slot.addEventListener('click', (e) => {
    const btn = e.target instanceof Element ? e.target.closest('[data-announcement-close]') : null;
    if (!btn) return;
    dismiss(btn.dataset.announcementClose);
    btn.closest('[data-announcement]')?.remove();
  });
}
