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

export async function shareCurrentPage({ title, text, url, onSuccess }) {
  const shareUrl = url || window.location.href;
  const shareTitle = title || 'Daraji — Ressource scolaire';
  const shareText = text || 'Découvre cette ressource de révision sur Daraji :';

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
