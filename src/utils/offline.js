/**
 * Gestion du Service Worker et de l'état de connexion pour Daraji.
 */

export function registerOfflineWorker(onStatusChange) {
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // L'enregistrement est ignoré si le contexte local ne l'autorise pas.
    });
  }

  const notify = () => onStatusChange?.(navigator.onLine);
  window.addEventListener('online', notify);
  window.addEventListener('offline', notify);
  notify();
}
