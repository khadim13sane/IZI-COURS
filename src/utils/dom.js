/**
 * Helpers DOM, formatage et partage de page pour Daraji.
 */

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function nl2br(value) {
  return escapeHtml(value).replace(/\n/g, '<br>');
}

const ALLOWED_IMAGE_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_IMAGE_FILE_BYTES = 5 * 1024 * 1024; // 5 Mo

export function validateImageFile(file) {
  if (!file) return { ok: false, error: 'Aucun fichier sélectionné.' };
  if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
    return { ok: false, error: 'Format non autorisé. Utilise une image JPEG, PNG ou WebP.' };
  }
  if (Number(file.size) > MAX_IMAGE_FILE_BYTES) {
    return { ok: false, error: 'Image trop lourde (maximum 5 Mo).' };
  }
  return { ok: true, error: '' };
}

export function sanitizeImageDataUrl(url) {
  const raw = String(url || '');
  if (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(raw)) {
    return raw;
  }
  return '';
}

export async function shareCurrentPage({ title, text, url, onSuccess }) {
  const shareUrl = url || window.location.href;
  const shareTitle = title || 'DaradjiSN — Ressource scolaire';
  const shareText = text || 'Découvre cette ressource de révision sur DaradjiSN :';

  if (navigator.share) {
    try {
      await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
      onSuccess?.('Ressource partagée.');
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(shareUrl);
      onSuccess?.('Lien de la page copié dans le presse-papiers !');
      return;
    }
  } catch {
    // Fallback below
  }

  const input = document.createElement('input');
  input.value = shareUrl;
  document.body.appendChild(input);
  input.select();
  document.execCommand('copy');
  input.remove();
  onSuccess?.('Lien copié : prêt à être envoyé à un camarade !');
}
