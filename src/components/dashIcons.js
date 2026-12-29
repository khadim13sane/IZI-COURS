/**
 * Icônes duotone du tableau de bord : trait fin net + teinte douce (currentColor à faible opacité).
 * Grille 24x24, trait 1.75, extrémités arrondies. Décoratives : aria-hidden.
 */
const T = 'fill="currentColor" fill-opacity="0.16" stroke="none"';
const ICONS = {
  target: `<circle cx="12" cy="12" r="9" ${T}/><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>`,
  play: `<path d="M8 5.5v13l11-6.5z" ${T}/><path d="M8 5.5v13l11-6.5z"/>`,
  quiz: `<rect x="4" y="3.5" width="16" height="17" rx="3" ${T}/><rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="m8.5 9 1.5 1.5L13 7.5"/><path d="M8.5 15h7"/>`,
  checkCircle: `<circle cx="12" cy="12" r="9" ${T}/><circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8L16.2 9.5"/>`,
  book: `<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" ${T}/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20M4 20.5v-15A2.5 2.5 0 0 1 6.5 3H20v15M20 21H6.5"/><path d="M9 7.5h6"/>`,
  document: `<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" ${T}/><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>`,
  archive: `<rect x="3" y="4" width="18" height="5" rx="1.5" ${T}/><rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9"/><path d="M10 13h4"/>`,
  lightbulb: `<path d="M9 18h6M10 21.5h4" /><path d="M12 2.5a6.5 6.5 0 0 0-3.8 11.8c.6.5.8 1 .8 1.7h6c0-.7.2-1.2.8-1.7A6.5 6.5 0 0 0 12 2.5z" ${T}/><path d="M12 2.5a6.5 6.5 0 0 0-3.8 11.8c.6.5.8 1 .8 1.7h6c0-.7.2-1.2.8-1.7A6.5 6.5 0 0 0 12 2.5z"/>`,
  family: `<path d="M3.5 11 12 4l8.5 7v8a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19z" ${T}/><path d="M3.5 11 12 4l8.5 7v8a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19z"/><path d="M9.5 20.5V14h5v6.5"/>`,
  flame: `<path d="M12 21a6.5 6.5 0 0 0 6.5-6.5c0-3.2-2.2-5-3.5-7.5-.8 1.2-1.4 2-2.6 2.6C12.600 6.600 12 4.500 12 3 8.500 5.500 5.500 9.600 5.500 14.500A6.500 6.500 0 0 0 12 21z" ${T}/><path d="M12 21a6.5 6.5 0 0 0 6.5-6.5c0-3.2-2.2-5-3.5-7.5-.8 1.2-1.4 2-2.6 2.6C12.600 6.600 12 4.500 12 3 8.500 5.500 5.500 9.600 5.500 14.500A6.500 6.500 0 0 0 12 21z"/>`,
  math: `<rect x="3.5" y="3.5" width="17" height="17" rx="4" ${T}/><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 12h8M12 8v8"/>`,
  french: `<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4.5 1.2L4.700 14.700z" ${T}/><path d="M16.500 3.500a2.100 2.100 0 0 1 3 3L8 18l-4.500 1.200L4.700 14.700z"/><path d="m14.500 5.500 3 3M13 20.500h7.500"/>`,
  english: `<path d="M20.5 15.500a2 2 0 0 1-2 2H8l-4.500 3.500V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z" ${T}/><path d="M20.500 15.500a2 2 0 0 1-2 2H8l-4.500 3.500V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z"/><path d="M8 9.500h8M8 13h5"/>`,
  history: `<path d="M3 9.500 12 4l9 5.500z" ${T}/><path d="M3 9.500 12 4l9 5.500zM5 20.500h14M6 9.500v11M10 9.500v11M14 9.500v11M18 9.500v11"/>`,
  geography: `<circle cx="12" cy="12" r="9" ${T}/><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>`,
  physics: `<path d="M9.500 3h5M10.500 3v5.500L5 18.500A2 2 0 0 0 6.700 21.500h10.600a2 2 0 0 0 1.700-3L13.500 8.500V3" />
    <path d="M7.200 15h9.600l2.200 3.800a2 2 0 0 1-1.700 2.700H6.700A2 2 0 0 1 5 18.800z" ${T}/>`,
  svt: `<path d="M5 19C4 11 9 5 20 4c0 11-5 16-13 16z" ${T}/><path d="M5 19C4 11 9 5 20 4c0 11-5 16-13 16zM5 19c2-4 5-7 9-9"/>`,
  philosophy: `<circle cx="12" cy="12" r="9" ${T}/><circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 0 1 4.800.8c0 1.700-2.300 2.200-2.300 3.700"/><path d="M12 17.200h.01"/>`,
  economy: `<rect x="3.500" y="3.500" width="17" height="17" rx="4" ${T}/><rect x="3.500" y="3.500" width="17" height="17" rx="4"/><path d="m7.500 15 3-3.500 2.500 2 3.500-4.500"/>`
};

export function dashIcon(name, size = 20) {
  const body = ICONS[name] || ICONS.book;
  return `<svg class="dash-ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}
