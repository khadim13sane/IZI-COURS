/**
 * Piège de focus pour les fenêtres modales : Tab et Maj+Tab restent dans le conteneur.
 * Renvoie l'indice à focaliser, ou null quand le navigateur peut avancer seul.
 * -1 : aucun élément focalisable, le conteneur garde le focus.
 */
export function nextTrapIndex(count, current, shiftKey) {
  if (count <= 0) return -1;
  if (current < 0) return shiftKey ? count - 1 : 0;
  if (!shiftKey && current === count - 1) return 0;
  if (shiftKey && current === 0) return count - 1;
  return null;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

/** À appeler dans un écouteur keydown du conteneur modal. */
export function trapTabKey(container, event) {
  if (event.key !== 'Tab') return;
  const items = [...container.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null || el === document.activeElement);
  const next = nextTrapIndex(items.length, items.indexOf(document.activeElement), event.shiftKey);
  if (next === null) return;
  event.preventDefault();
  if (next >= 0) items[next].focus();
  else container.focus();
}
